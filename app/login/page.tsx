'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { login } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { ShieldAlert, Rocket, ArrowRight } from 'lucide-react';
import Link from 'next/link';

function LoginContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Determine if we're logging into a specific tenant or the main platform
    const callbackUrl = searchParams.get('callbackUrl');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);

        // Detect subdomain context for tenant-specific login
        const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
        const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';
        const currentSubdomain = hostname.replace(`.${rootDomain}`, '');

        // Only append subdomain if we're actually on a subdomain (not root domain)
        if (currentSubdomain && hostname !== rootDomain && hostname !== 'localhost') {
            formData.append('subdomain', currentSubdomain);
        }

        const result = await login(formData);

        if (result.success) {
            // Use server-provided redirect URL for accurate role-based navigation
            if (result.redirectUrl) {
                // For tenant users, ensure we're on the correct subdomain
                if (result.subdomain && result.role !== 'super_admin') {
                    const targetUrl = `http://${result.subdomain}.${rootDomain}${result.redirectUrl.replace(`/${result.subdomain}`, '')}`;
                    window.location.href = targetUrl;
                } else {
                    router.push(result.redirectUrl);
                    router.refresh();
                }
            } else {
                // Fallback to role-based redirect
                if (result.role === 'super_admin') {
                    router.push('/admin');
                } else {
                    router.push('/dashboard');
                }
                router.refresh();
            }
        } else {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <Card className="w-full max-w-md border-none shadow-premium bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">
            <CardHeader className="space-y-4 pt-10 pb-8 text-center border-b border-zinc-50 dark:border-zinc-800">
                <Link href="/" className="inline-flex items-center gap-2 mx-auto group">
                    <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white tracking-widest text-xl transition-transform group-hover:scale-110">M</div>
                    <span className="text-2xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">MultiCMS</span>
                </Link>
                <div className="space-y-1">
                    <CardTitle className="text-2xl font-black tracking-tight">Welcome Back</CardTitle>
                    <CardDescription className="text-zinc-500 font-medium italic">Enter your credentials to access your workspace</CardDescription>
                </div>
            </CardHeader>

            <CardContent className="pt-10 pb-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-zinc-400">Email Address</Label>
                            <Input id="email" name="email" type="email" placeholder="name@company.com" required className="h-12 rounded-xl border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-indigo-600 transition-all font-medium" />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-zinc-400">Password</Label>
                                <Link href="#" className="text-xs font-bold text-indigo-600 hover:underline px-1">Forgot Password?</Link>
                            </div>
                            <Input id="password" name="password" type="password" required className="h-12 rounded-xl border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-indigo-600 transition-all font-medium" />
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-xl bg-red-50 dark:bg-red-900/10 p-4 border border-red-100 dark:border-red-900/20 text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-3">
                            <ShieldAlert className="h-4 w-4 shrink-0" /> {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full h-14 text-lg font-black bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 rounded-2xl group active:scale-95 transition-all" disabled={loading}>
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Authenticating...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                Sign In <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </span>
                        )}
                    </Button>
                </form>
            </CardContent>

            <CardFooter className="pb-10 pt-6 flex flex-col gap-6 items-center text-center bg-zinc-50/50 dark:bg-zinc-800/30 border-t border-zinc-100 dark:border-zinc-800">
                <div className="space-y-2">
                    <p className="text-sm text-zinc-500 font-medium">New to the platform?</p>
                    <Link href="/create-tenant">
                        <Button variant="outline" className="font-bold rounded-xl border-zinc-200 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800 shadow-sm px-8">
                            Create a New Tenant Instance
                        </Button>
                    </Link>
                </div>
                <div className="w-2/3 h-px bg-zinc-200 dark:bg-zinc-700" />
                <p className="text-[10px] items-center gap-2 font-black text-zinc-400 uppercase tracking-widest flex">
                    <Rocket className="h-3 w-3 text-indigo-600" /> Enterprise-Grade Security Guaranteed
                </p>
            </CardFooter>
        </Card>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-50 dark:bg-zinc-950 font-sans">
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
            </div>
            <Suspense fallback={<div>Loading...</div>}>
                <LoginContent />
            </Suspense>
        </div>
    );
}
