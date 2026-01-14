'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTenant } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Globe, Rocket, CheckCircle2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateTenantPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const result = await createTenant(formData);

        if (result.success) {
            const subdomain = formData.get('subdomain') as string;
            const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';
            router.push(`http://${subdomain}.${rootDomain}`);
        } else {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen grid lg:grid-cols-2 font-sans bg-white dark:bg-zinc-950">
            {/* Visual Side */}
            <div className="hidden lg:flex flex-col justify-between p-12 bg-indigo-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-800 opacity-90" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?ixlib=rb-4.0.3&auto=format&fit=crop&q=80&w=2000')] bg-cover mix-blend-overlay opacity-20" />

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2 text-white group">
                        <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center font-bold tracking-widest text-xl backdrop-blur-md group-hover:scale-110 transition-transform">M</div>
                        <span className="text-2xl font-black tracking-tighter">MultiCMS</span>
                    </Link>
                </div>

                <div className="relative z-10 space-y-8 max-w-lg">
                    <Badge className="bg-white/10 text-white border-white/20 px-4 py-1.5 uppercase tracking-widest font-bold">Registration</Badge>
                    <h1 className="text-5xl font-black text-white leading-tight tracking-tight">
                        Launch your SaaS <br />
                        <span className="text-white/70">in minutes, not months.</span>
                    </h1>
                    <ul className="space-y-6">
                        <FeatureItem text="Automatic Subdomain & Routing" />
                        <FeatureItem text="Isolated Database Provisioning" />
                        <FeatureItem text="White-label Branding Engine" />
                        <FeatureItem text="Enterprise Security Defaults" />
                    </ul>
                </div>

                <div className="relative z-10 flex items-center gap-4 text-white/60 text-sm font-medium">
                    <p>&copy; {new Date().getFullYear()} MultiCMS Platform</p>
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                    <p>Global Infrastructure</p>
                </div>
            </div>

            {/* Form Side */}
            <div className="flex flex-col justify-center items-center p-8 sm:p-12 xl:p-24 relative">
                <div className="absolute top-8 left-8 lg:hidden">
                    <Link href="/" className="flex items-center gap-2 text-zinc-900 dark:text-white font-bold">
                        <ArrowLeft className="h-4 w-4" /> Back to Home
                    </Link>
                </div>

                <div className="w-full max-w-md space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <div className="space-y-3">
                        <h2 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">Create New Instance</h2>
                        <p className="text-zinc-500 font-medium">Configure your dedicated multi-tenant environment.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-zinc-400">Organization Name</Label>
                                <Input id="name" name="name" placeholder="Acme Global Inc." required className="h-12 text-base font-medium rounded-xl focus:ring-2 focus:ring-indigo-600 transition-all border-zinc-200 dark:border-zinc-800" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="subdomain" className="text-xs font-black uppercase tracking-widest text-zinc-400">Subdomain</Label>
                                <div className="relative group">
                                    <Input id="subdomain" name="subdomain" placeholder="acme" required className="h-12 pr-40 text-base font-medium rounded-xl focus:ring-2 focus:ring-indigo-600 transition-all border-zinc-200 dark:border-zinc-800" />
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg text-xs font-bold text-zinc-400 border border-zinc-200 dark:border-zinc-800 pointer-events-none group-focus-within:text-indigo-600 transition-colors">
                                        .{process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000'}
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-zinc-400">Administrator Email</Label>
                                <Input id="email" name="email" type="email" placeholder="admin@acme.com" required className="h-12 text-base font-medium rounded-xl focus:ring-2 focus:ring-indigo-600 transition-all border-zinc-200 dark:border-zinc-800" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-zinc-400">Master Password</Label>
                                <Input id="password" name="password" type="password" required className="h-12 text-base font-medium rounded-xl focus:ring-2 focus:ring-indigo-600 transition-all border-zinc-200 dark:border-zinc-800" />
                            </div>
                        </div>

                        {error && (
                            <div className="rounded-xl bg-red-50 dark:bg-red-900/10 p-4 border border-red-100 dark:border-red-900/20 text-sm text-red-600 dark:text-red-400 font-bold flex items-center gap-3">
                                <ShieldCheck className="h-4 w-4" /> {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full h-14 text-lg font-black bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 rounded-2xl group transition-all active:scale-95" disabled={loading}>
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Provisioning...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    Launch Instance <Rocket className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                </span>
                            )}
                        </Button>
                    </form>

                    <div className="space-y-4">
                        <p className="text-center text-xs text-zinc-400 font-medium">
                            By launching an instance, you agree to our <Link href="#" className="text-indigo-600 hover:underline">Terms of Service</Link> and <Link href="#" className="text-indigo-600 hover:underline">User Agreement</Link>.
                        </p>
                        <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 text-center">
                            <p className="text-sm text-zinc-500 font-medium">
                                Already have a tenant?{" "}
                                <Link href="/login" className="text-indigo-600 font-bold hover:underline">
                                    Sign In here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FeatureItem({ text }: { text: string }) {
    return (
        <li className="flex items-center gap-3 text-white/90 font-bold text-lg">
            <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                <CheckCircle2 className="h-4 w-4 fill-white text-indigo-600" />
            </div>
            {text}
        </li>
    );
}
