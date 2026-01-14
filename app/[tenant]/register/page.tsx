'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createTenant } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TenantRegisterPage() {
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

        // Set the subdomain from the URL
        formData.set('subdomain', subdomain);

        // Use organization name as tenant name
        const orgName = formData.get('name') as string;
        formData.set('name', orgName);

        const result = await createTenant(formData);

        if (result.success) {
            router.push(`/${subdomain}/login?registered=true`);
        } else {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-950">
            <Card className="w-full max-w-md shadow-premium animate-in zoom-in duration-300 border-none">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-black">Create Your Account</CardTitle>
                    <CardDescription className="font-medium">
                        Register to start managing your content and profile.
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
                            <Label htmlFor="name" className="font-bold">Organization Name</Label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Acme Corporation"
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="font-bold">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="admin@example.com"
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" className="font-bold">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                required
                                minLength={6}
                                className="h-12 rounded-xl"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description" className="font-bold">Description (Optional)</Label>
                            <Input
                                id="description"
                                name="description"
                                type="text"
                                placeholder="Brief description of your organization"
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
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>
                        <div className="text-center text-sm text-zinc-500 font-medium">
                            Already have an account? <Link href={`/${params.tenant}/login`} className="text-indigo-600 hover:underline font-bold">Sign in</Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
