'use server';

import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import User from '@/models/User';
import Post from '@/models/Post';
import Page from '@/models/Page';
import Category from '@/models/Category';
import Tag from '@/models/Tag';
import Media from '@/models/Media';
import SystemSettings from '@/models/SystemSettings';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { encrypt, getSession } from './session';
import { assertAuthorized, assertTenant } from './auth';

// --- AUTH ACTIONS ---

export async function login(formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const subdomain = formData.get('subdomain') as string;

    await dbConnect();

    try {
        const user = await User.findOne({ email }).populate('tenantId');
        if (!user) throw new Error('Invalid credentials');

        const isValid = await bcrypt.compare(password, user.password!);
        if (!isValid) throw new Error('Invalid credentials');

        // Tenant validation for non-super_admin users
        if (user.role !== 'super_admin') {
            if (!user.tenantId) {
                throw new Error('User account is not associated with any tenant');
            }

            const userTenantSubdomain = (user.tenantId as any).subdomain;

            // If subdomain is provided in login, verify it matches user's tenant
            if (subdomain && subdomain !== userTenantSubdomain) {
                throw new Error('You do not belong to this tenant');
            }
        }

        const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
        const session = await encrypt({
            userId: user._id.toString(),
            role: user.role,
            tenantId: user.tenantId?._id.toString(),
            subdomain: (user.tenantId as any)?.subdomain,
            expires
        });

        (await cookies()).set('session', session, { expires, httpOnly: true, secure: true });

        // Generate proper redirect URL based on role
        let redirectUrl = '/';

        if (user.role === 'super_admin') {
            redirectUrl = '/admin';
        } else if (user.tenantId) {
            const tenantSubdomain = (user.tenantId as any).subdomain;
            redirectUrl = `/${tenantSubdomain}/dashboard`;
        }

        return {
            success: true,
            role: user.role,
            redirectUrl,
            subdomain: (user.tenantId as any)?.subdomain
        };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function logout() {
    (await cookies()).set('session', '', { expires: new Date(0) });
}

export async function getCurrentUser() {
    const session = await getSession();
    if (!session) return null;

    await dbConnect();
    return await User.findById(session.userId).populate('tenantId');
}

// --- TENANT ACTIONS ---

export async function createTenant(formData: FormData) {
    const name = formData.get('name') as string;
    const subdomain = formData.get('subdomain') as string;
    const description = formData.get('description') as string;
    const ownerEmail = formData.get('email') as string;
    const ownerPassword = formData.get('password') as string;

    await dbConnect();

    try {
        const tenant = await Tenant.create({
            name,
            subdomain: subdomain.toLowerCase(),
            description,
            status: 'active',
            plan: 'basic',
        });

        const hashedPassword = await bcrypt.hash(ownerPassword, 10);
        await User.create({
            name: 'Owner',
            email: ownerEmail,
            password: hashedPassword,
            tenantId: tenant._id,
            role: 'owner',
            status: 'active',
        });

        revalidatePath('/admin/tenants');
        return { success: true, tenantId: tenant._id.toString() };
    } catch (error: any) {
        console.error('Create Tenant Error:', error);
        return { success: false, error: error.message };
    }
}

export async function updateTenantStatus(tenantId: string, status: 'active' | 'suspended') {
    await assertAuthorized(['super_admin']);
    await dbConnect();
    try {
        await Tenant.findByIdAndUpdate(tenantId, { status });
        revalidatePath('/admin/tenants');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function updateTenant(tenantId: string, formData: FormData) {
    await assertAuthorized(['super_admin']);
    await dbConnect();

    const name = formData.get('name') as string;
    const subdomain = formData.get('subdomain') as string;
    const plan = formData.get('plan') as 'basic' | 'pro' | 'enterprise';
    const status = formData.get('status') as 'active' | 'suspended' | 'pending';

    try {
        await Tenant.findByIdAndUpdate(tenantId, {
            name,
            subdomain: subdomain.toLowerCase(),
            plan,
            status
        });
        revalidatePath('/admin/tenants');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function deleteTenant(tenantId: string) {
    await assertAuthorized(['super_admin']);
    await dbConnect();
    try {
        await User.deleteMany({ tenantId });
        await Post.deleteMany({ tenantId });
        await Page.deleteMany({ tenantId });
        await Category.deleteMany({ tenantId });
        await Tag.deleteMany({ tenantId });
        await Media.deleteMany({ tenantId });
        await Tenant.findByIdAndDelete(tenantId);
        revalidatePath('/admin/tenants');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- CMS CONTENT ACTIONS ---

export async function createPost(tenantSubdomain: string, formData: FormData) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner', 'editor']);
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const status = formData.get('status') as 'draft' | 'published';
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    await dbConnect();
    try {
        const tenant = await Tenant.findOne({ subdomain: tenantSubdomain });
        if (!tenant) throw new Error('Tenant not found');

        const author = await User.findOne({ tenantId: tenant._id, role: { $in: ['owner', 'editor'] } });
        if (!author) throw new Error('No valid author found for this tenant');

        const post = await Post.create({
            title,
            content,
            slug,
            tenantId: tenant._id,
            status,
            authorId: author._id,
        });

        revalidatePath(`/${tenantSubdomain}`);
        revalidatePath(`/${tenantSubdomain}/dashboard/posts`);
        return { success: true, postId: post._id.toString() };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function createPage(tenantSubdomain: string, formData: FormData) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner', 'editor']);
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const status = formData.get('status') as 'draft' | 'published';
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    await dbConnect();
    try {
        const tenant = await Tenant.findOne({ subdomain: tenantSubdomain });
        if (!tenant) throw new Error('Tenant not found');

        const page = await Page.create({
            title,
            content,
            slug,
            tenantId: tenant._id,
            status,
        });

        revalidatePath(`/${tenantSubdomain}/dashboard/pages`);
        return { success: true, pageId: page._id.toString() };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function createCategory(tenantSubdomain: string, name: string) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner', 'editor']);
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    await dbConnect();
    try {
        const tenant = await Tenant.findOne({ subdomain: tenantSubdomain });
        if (!tenant) throw new Error('Tenant not found');

        await Category.create({ name, slug, tenantId: tenant._id });
        revalidatePath(`/${tenantSubdomain}/dashboard/categories`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- USER ACTIONS ---

export async function inviteUser(tenantSubdomain: string, email: string, role: 'owner' | 'editor' | 'user') {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner']);
    await dbConnect();
    try {
        const tenant = await Tenant.findOne({ subdomain: tenantSubdomain });
        if (!tenant) throw new Error('Tenant not found');

        await User.create({
            name: 'Invited User',
            email,
            password: 'password123',
            tenantId: tenant._id,
            role,
            status: 'active',
        });

        revalidatePath(`/${tenantSubdomain}/dashboard/users`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function createAdminUser(formData: FormData) {
    await assertAuthorized(['super_admin']);
    await dbConnect();

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const role = formData.get('role') as 'super_admin' | 'owner' | 'editor' | 'user';
    const tenantId = formData.get('tenantId') as string;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({
            name,
            email,
            password: hashedPassword,
            tenantId: (tenantId && tenantId !== 'none') ? tenantId : undefined,
            role,
            status: 'active',
        });

        revalidatePath('/admin/users');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function updateAdminUser(userId: string, formData: FormData) {
    await assertAuthorized(['super_admin']);
    await dbConnect();

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const role = formData.get('role') as 'super_admin' | 'owner' | 'editor' | 'user';
    const status = formData.get('status') as 'active' | 'inactive';

    try {
        await User.findByIdAndUpdate(userId, {
            name,
            email,
            role,
            status
        });
        revalidatePath('/admin/users');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function deleteAdminUser(userId: string) {
    await assertAuthorized(['super_admin']);
    await dbConnect();
    try {
        await User.findByIdAndDelete(userId);
        revalidatePath('/admin/users');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- SETTINGS ACTIONS ---

export async function updateBranding(tenantSubdomain: string, logoUrl: string, primaryColor: string) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner']);
    await dbConnect();
    try {
        await Tenant.findOneAndUpdate(
            { subdomain: tenantSubdomain },
            { 'metadata.branding': { logoUrl, primaryColor } }
        );
        revalidatePath(`/${tenantSubdomain}/dashboard/settings`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function updateSEO(tenantSubdomain: string, metaTitle: string, metaDescription: string) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner']);
    await dbConnect();
    try {
        await Tenant.findOneAndUpdate(
            { subdomain: tenantSubdomain },
            { 'metadata.seo': { metaTitle, metaDescription } }
        );
        revalidatePath(`/${tenantSubdomain}/dashboard/settings`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- TAGS & MEDIA ACTIONS ---

export async function createTag(tenantSubdomain: string, name: string) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner', 'editor']);
    const slug = name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    await dbConnect();
    try {
        const tenant = await Tenant.findOne({ subdomain: tenantSubdomain });
        if (!tenant) throw new Error('Tenant not found');

        await Tag.create({ name, slug, tenantId: tenant._id });
        revalidatePath(`/${tenantSubdomain}/dashboard/tags`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function createMedia(tenantSubdomain: string, filename: string, url: string, type: string, size: number) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner', 'editor']);
    await dbConnect();
    try {
        const tenant = await Tenant.findOne({ subdomain: tenantSubdomain });
        if (!tenant) throw new Error('Tenant not found');

        await Media.create({
            filename,
            url,
            type,
            size,
            tenantId: tenant._id,
        });
        revalidatePath(`/${tenantSubdomain}/dashboard/media`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function deleteMedia(tenantSubdomain: string, mediaId: string) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner', 'editor']);
    await dbConnect();
    try {
        await Media.findByIdAndDelete(mediaId);
        revalidatePath(`/${tenantSubdomain}/dashboard/media`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- DELETE ACTIONS ---

export async function deleteContent(tenantSubdomain: string, type: 'post' | 'page', id: string) {
    await assertTenant(tenantSubdomain);
    await assertAuthorized(['owner', 'editor']);
    await dbConnect();
    try {
        if (type === 'post') await Post.findByIdAndDelete(id);
        else await Page.findByIdAndDelete(id);

        revalidatePath(`/${tenantSubdomain}/dashboard/${type}s`);
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// --- SYSTEM ACTIONS ---

export async function getSystemSettings() {
    await assertAuthorized(['super_admin']);
    await dbConnect();
    let settings = await SystemSettings.findOne();
    if (!settings) {
        settings = await SystemSettings.create({});
    }
    return JSON.parse(JSON.stringify(settings));
}

export async function updateSystemSettings(formData: FormData) {
    await assertAuthorized(['super_admin']);
    await dbConnect();

    const platformName = formData.get('platformName') as string;
    const supportEmail = formData.get('supportEmail') as string;
    const maintenanceMode = formData.get('maintenanceMode') === 'on';
    const metaTitle = formData.get('metaTitle') as string;
    const metaDescription = formData.get('metaDescription') as string;

    try {
        await SystemSettings.findOneAndUpdate({}, {
            platformName,
            supportEmail,
            maintenanceMode,
            globalSeo: {
                metaTitle,
                metaDescription
            }
        }, { upsert: true });

        revalidatePath('/admin/settings');
        return { success: true };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
