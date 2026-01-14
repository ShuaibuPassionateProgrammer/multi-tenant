import React from 'react';
import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import Post from '@/models/Post';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { FileText, Eye, Settings } from 'lucide-react';

interface DashboardPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function DashboardPage({ params }: DashboardPageProps) {
    const { tenant: subdomain } = await params;

    await dbConnect();
    const tenantData = await Tenant.findOne({ subdomain });

    if (!tenantData) return <div>Tenant not found</div>;

    const postCount = await Post.countDocuments({ tenantId: tenantData._id });
    const publishedCount = await Post.countDocuments({ tenantId: tenantData._id, status: 'published' });
    const recentPosts = await Post.find({ tenantId: tenantData._id })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('authorId', 'name');

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Overview</h1>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        Welcome back, <span className="font-semibold text-zinc-900 dark:text-zinc-50">{tenantData.name}</span>.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 text-xs font-semibold rounded-full border border-green-100 dark:border-green-900/30">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                        System Operational
                    </span>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="shadow-sm border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-500">Total Posts</CardTitle>
                        <FileText className="h-4 w-4 text-zinc-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{postCount}</div>
                        <p className="text-xs text-zinc-500 mt-1">
                            {publishedCount} published
                        </p>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-500">Visibility</CardTitle>
                        <Eye className="h-4 w-4 text-zinc-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Public</div>
                        <p className="text-xs text-zinc-500 mt-1 truncate">
                            {subdomain}.{process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000'}
                        </p>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-500">Configuration</CardTitle>
                        <Settings className="h-4 w-4 text-zinc-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Basic</div>
                        <p className="text-xs text-zinc-500 mt-1">
                            Custom domains soon
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-7">
                <Card className="lg:col-span-5 shadow-sm border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <CardHeader>
                        <CardTitle className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentPosts.length === 0 ? (
                                <p className="text-sm text-zinc-500 py-4">No recent activity found.</p>
                            ) : (
                                recentPosts.map((post) => (
                                    <div key={post._id.toString()} className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 last:border-0 pb-4 last:pb-0">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-none">{post.title}</p>
                                            <p className="text-xs text-zinc-500">
                                                {new Date(post.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ring-1 ring-inset ${post.status === 'published'
                                                ? 'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/20 dark:text-green-400 dark:ring-green-900/30'
                                                : 'bg-yellow-50 text-yellow-800 ring-yellow-600/20 dark:bg-yellow-900/20 dark:text-yellow-500 dark:ring-yellow-900/30'
                                                }`}>
                                                {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2 shadow-sm border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <CardHeader>
                        <CardTitle className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-2">
                        <button className="flex items-center justify-center w-full px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                            Create New Post
                        </button>
                        <button className="flex items-center justify-center w-full px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-medium rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors">
                            Manage Media
                        </button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
