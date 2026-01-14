'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { login } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TenantLoginPage() {
    const router = useRouter();
    const params = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const subdomain = params.tenant as string;
        formData.append('subdomain', subdomain);

        const result = await login(formData);

        if (result.success) {
            router.push(`/${subdomain}/dashboard`);
            router.refresh();
        } else {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-950">
            <Card className="w-full max-w-md shadow-premium animate-in zoom-in duration-300 border-none">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-black">Welcome Back</CardTitle>
                    <CardDescription className="font-medium">
                        Login to your account to manage your profile and content.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        {error && (
                            <div className="rounded-xl bg-red-50 dark:bg-red-900/10 p-4 border border-red-100 dark:border-red-900/20 text-sm text-red-600 dark:text-red-400 font-bold">
                                {error}
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="email" className="font-bold">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="john@example.com"
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password" className="font-bold">Password</Label>
                                <Link href="#" className="text-xs text-indigo-600 hover:underline font-medium">Forgot password?</Link>
                            </div>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button
                            type="submit"
                            className="w-full h-12 text-base font-bold bg-indigo-600 hover:bg-indigo-700 rounded-xl"
                            disabled={loading}
                        >
                            {loading ? 'Signing In...' : 'Sign In'}
                        </Button>
                        <div className="text-center text-sm text-zinc-500 font-medium">
                            Don't have an account? <Link href={`/${params.tenant}/register`} className="text-indigo-600 hover:underline font-bold">Create one</Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
