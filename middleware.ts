import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const secretKey = process.env.AUTH_SECRET || 'fallback-secret-key-12345678-enterprise';
const key = new TextEncoder().encode(secretKey);

export async function decrypt(input: string): Promise<any> {
    try {
        const { payload } = await jwtVerify(input, key, {
            algorithms: ['HS256'],
        });
        return payload;
    } catch (e) {
        return null;
    }
}

export default async function middleware(req: NextRequest) {
    const url = req.nextUrl;
    const hostname = req.headers.get('host') || '';
    const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';
    const subdomain = hostname.replace(`.${rootDomain}`, '');

    const sessionCookie = req.cookies.get('session')?.value;
    const session = sessionCookie ? await decrypt(sessionCookie) : null;

    // Allow public access to login and register pages
    const isPublicRoute = url.pathname === '/login' ||
        url.pathname === '/register' ||
        url.pathname.endsWith('/login') ||
        url.pathname.endsWith('/register');

    // 1. Redirect authenticated users away from login page
    if ((url.pathname === '/login' || url.pathname.endsWith('/login')) && session) {
        if (session.role === 'super_admin') {
            return NextResponse.redirect(new URL('/admin', req.url));
        } else if (session.subdomain) {
            const targetUrl = new URL(`/${session.subdomain}/dashboard`, req.url);
            return NextResponse.redirect(targetUrl);
        }
    }

    // 2. Super Admin Protection
    if (url.pathname.startsWith('/admin')) {
        if (!session || session.role !== 'super_admin') {
            return NextResponse.redirect(new URL('/login', req.url));
        }
    }

    // 3. Tenant Dashboard Protection
    if (url.pathname.includes('/dashboard')) {
        if (!session) {
            return NextResponse.redirect(new URL('/login', req.url));
        }

        // Ensure user belongs to the current subdomain being accessed
        if (session.role !== 'super_admin' && session.subdomain !== subdomain) {
            return NextResponse.redirect(new URL('/login', req.url));
        }
    }

    // 4. Subdomain Routing Logic
    if (hostname !== rootDomain && !url.pathname.startsWith('/api')) {
        return NextResponse.rewrite(new URL(`/${subdomain}${url.pathname}`, req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all paths except:
         * 1. /api routes
         * 2. /_next (Next.js internals)
         * 3. /_static (inside /public)
         * 4. all root files inside /public (e.g. /favicon.ico)
         */
        '/((?!api/|_next/|_static/|_vercel|[\\w-]+\\.\\w+).*)',
    ],
};
