'use client';

import React, { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { createPost } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface NewPostPageProps {
    params: Promise<{ tenant: string }>;
}

export default function NewPostPage({ params }: NewPostPageProps) {
    const { tenant } = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const result = await createPost(tenant, formData); // We'll handle looking up tenant by subdomain or ID in action

        if (result.success) {
            router.push(`/dashboard/posts`);
            router.refresh();
        } else {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            <div>
                <h3 className="text-3xl font-bold tracking-tight">New Post</h3>
                <p className="text-muted-foreground pt-1">Create a new blog post for your audience.</p>
            </div>

            <Card className="shadow-lg">
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-6 pt-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Post Title</Label>
                            <Input id="title" name="title" placeholder="Enter a catchy title" required className="h-11" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="content">Content (HTML supported)</Label>
                            <textarea
                                id="content"
                                name="content"
                                rows={12}
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Write your story here..."
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <select
                                id="status"
                                name="status"
                                className="w-full h-11 rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>
                        {error && (
                            <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive font-medium">
                                {error}
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="flex justify-between border-t py-6">
                        <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                        <Button type="submit" className="h-11 px-8 font-semibold" disabled={loading}>
                            {loading ? 'Saving...' : 'Create Post'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
