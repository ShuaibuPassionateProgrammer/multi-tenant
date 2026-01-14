import { getSession } from './session';
import { redirect } from 'next/navigation';

export async function requireAuth(allowedRoles?: string[]) {
    const session = await getSession();

    if (!session) {
        redirect('/login');
    }

    if (allowedRoles && !allowedRoles.includes(session.role)) {
        redirect('/unauthorized');
    }

    return session;
}

export async function requireSuperAdmin() {
    return await requireAuth(['super_admin']);
}

export async function requireTenantAccess(requiredSubdomain: string) {
    const session = await getSession();

    if (!session) {
        redirect('/login');
    }

    if (session.role !== 'super_admin' && session.subdomain !== requiredSubdomain) {
        redirect('/unauthorized');
    }

    return session;
}

export function getRedirectUrl(role: string, subdomain?: string): string {
    if (role === 'super_admin') {
        return '/admin';
    }

    if (subdomain) {
        return `/${subdomain}/dashboard`;
    }

    return '/';
}
