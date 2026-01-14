import React from 'react';
import Link from 'next/link';
import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import Post from '@/models/Post';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle } from 'lucide-react';
import DeleteButton from '@/components/DeleteButton';

interface PostsPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function PostsPage({ params }: PostsPageProps) {
    const { tenant: subdomain } = await params;

    await dbConnect();
    const tenantData = await Tenant.findOne({ subdomain });

    if (!tenantData) return <div>Tenant not found</div>;

    const posts = await Post.find({ tenantId: tenantData._id }).sort({ createdAt: -1 });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-3xl font-bold tracking-tight">Posts</h3>
                    <p className="text-muted-foreground pt-1">Manage your content here.</p>
                </div>
                <Link href={`/dashboard/posts/new`}>
                    <Button className="font-semibold">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Post
                    </Button>
                </Link>
            </div>

            <div className="border rounded-xl bg-white dark:bg-zinc-900 shadow-premium overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-zinc-50/50 dark:bg-zinc-800/50">
                            <TableHead className="font-semibold">Title</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="font-semibold">Created At</TableHead>
                            <TableHead className="text-right font-semibold">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {posts.length > 0 ? (
                            posts.map((post) => (
                                <TableRow key={post._id.toString()}>
                                    <TableCell className="font-medium">{post.title}</TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${post.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                            }`}>
                                            {post.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground text-sm">{new Date(post.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right flex justify-end gap-1">
                                        <Button variant="ghost" size="icon" className="rounded-full">
                                            <span className="sr-only">Edit</span>
                                            <PlusCircle className="h-4 w-4 rotate-45" /> {/* Placeholder for edit icon */}
                                        </Button>
                                        <DeleteButton tenantSubdomain={subdomain} type="post" id={post._id.toString()} />
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground italic">
                                    No posts yet. Start by creating one!
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
