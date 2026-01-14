import { getSession } from './session';

export type Role = 'super_admin' | 'owner' | 'editor' | 'user';

export const PERMISSIONS = {
    super_admin: ['all'],
    owner: ['manage_tenant', 'manage_users', 'manage_content', 'view_analytics'],
    editor: ['manage_content', 'view_analytics'],
    user: ['view_content', 'manage_profile'],
};

export async function authorize(requiredRoles: Role[]) {
    const session = await getSession();
    if (!session) return { authorized: false, session: null };

    const isAuthorized = requiredRoles.includes(session.role);
    return { authorized: isAuthorized, session };
}

export async function hasPermission(permission: string) {
    const session = await getSession();
    if (!session) return false;

    if (session.role === 'super_admin') return true;

    const userPermissions = PERMISSIONS[session.role as Role] || [];
    return userPermissions.includes(permission);
}

// Enterprise-grade assertion for Server Actions
export async function assertAuthorized(requiredRoles: Role[]) {
    const { authorized } = await authorize(requiredRoles);
    if (!authorized) {
        throw new Error('Unauthorized: Insufficient permissions');
    }
}

export async function assertTenant(subdomain: string) {
    const session = await getSession();
    if (!session) throw new Error('Unauthorized: No session');

    if (session.role === 'super_admin') return; // Super admins can bypass

    if (session.subdomain !== subdomain) {
        throw new Error('Unauthorized: Cross-tenant access denied');
    }
}
