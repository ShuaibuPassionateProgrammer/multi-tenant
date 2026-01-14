import React from 'react';
import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import Post from '@/models/Post';
import Page from '@/models/Page';
import { notFound } from 'next/navigation';

interface ContentPageProps {
    params: Promise<{ tenant: string; slug: string }>;
}

export default async function ContentPage({ params }: ContentPageProps) {
    const { tenant: subdomain, slug } = await params;

    await dbConnect();
    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return notFound();

    // Try to find a post first
    let content = await Post.findOne({ tenantId: tenantData._id, slug, status: 'published' });

    // If not found, try to find a static page
    if (!content) {
        content = await Page.findOne({ tenantId: tenantData._id, slug, status: 'published' });
    }

    if (!content) return notFound();

    return (
        <article className="max-w-3xl mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-8 space-y-4">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
                    {content.title}
                </h1>
                <div className="flex items-center text-sm text-zinc-500 gap-4 pb-8 border-b">
                    <span>{new Date(content.createdAt).toLocaleDateString()}</span>
                    <span className="h-1 w-1 rounded-full bg-zinc-300" />
                    <span className="uppercase tracking-widest text-[10px] font-bold text-indigo-600">
                        {('authorId' in content) ? 'Blog Post' : 'Static Page'}
                    </span>
                </div>
            </header>

            <div
                className="prose prose-zinc dark:prose-invert max-w-none text-lg leading-relaxed text-zinc-700 dark:text-zinc-300"
                dangerouslySetInnerHTML={{ __html: (content as any).content }}
            />

            <div className="mt-16 pt-8 border-t flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-500">T</div>
                    <div>
                        <div className="text-sm font-bold">{tenantData.name}</div>
                        <div className="text-xs text-zinc-500">{tenantData.subdomain}.{process.env.NEXT_PUBLIC_ROOT_DOMAIN}</div>
                    </div>
                </div>
                <a href="/" className="text-sm font-semibold text-indigo-600 hover:underline">← Back to Overview</a>
            </div>
        </article>
    );
}
