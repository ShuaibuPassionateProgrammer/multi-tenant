import React from 'react';
import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import Post from '@/models/Post';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, Layers, Zap } from 'lucide-react';

interface TenantHomePageProps {
    params: Promise<{ tenant: string }>;
}

export default async function TenantHomePage({ params }: TenantHomePageProps) {
    const { tenant: subdomain } = await params;
    await dbConnect();

    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return notFound();

    const latestPosts = await Post.find({ tenantId: tenantData._id, status: 'published' })
        .sort({ createdAt: -1 })
        .limit(6);

    const primaryColor = tenantData.metadata?.branding?.primaryColor || '#4f46e5';
    const logoUrl = tenantData.metadata?.branding?.logoUrl;

    return (
        <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans">
            {/* Dynamic Header */}
            <header className="border-b sticky top-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3">
                        {logoUrl ? (
                            <img src={logoUrl} alt={tenantData.name} className="h-8 w-auto" />
                        ) : (
                            <div
                                className="h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                                style={{ backgroundColor: primaryColor }}
                            >
                                {tenantData.name[0]}
                            </div>
                        )}
                        <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{tenantData.name}</span>
                    </Link>
                    <nav className="hidden md:flex items-center gap-6">
                        <Link href="/dashboard" className="text-sm font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 italic">Admin Dashboard</Link>
                        <Link href="/login">
                            <Button size="sm" className="font-bold rounded-lg text-white" style={{ backgroundColor: primaryColor }}>Client Log In</Button>
                        </Link>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="py-24 px-6 border-b bg-zinc-50/30 dark:bg-zinc-900/10">
                <div className="max-w-7xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
                        Welcome to <br />
                        <span style={{ color: primaryColor }}>{tenantData.name}</span>
                    </h1>
                    <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
                        {tenantData.description || 'Welcome to our platform. Explore our latest content and updates below.'}
                    </p>
                    <div className="flex justify-center gap-4">
                        <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-2xl shadow-xl text-white" style={{ backgroundColor: primaryColor }}>
                            Explore Services
                        </Button>
                        <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold rounded-2xl">
                            Learn More
                        </Button>
                    </div>
                </div>
            </section>

            {/* Featured Content Area */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Latest from {tenantData.name}</h2>
                        <p className="text-zinc-500 mt-2 font-medium">Insights, news, and technical updates.</p>
                    </div>
                    <Link href="#" className="flex items-center gap-2 text-sm font-bold hover:underline" style={{ color: primaryColor }}>
                        View all posts <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {latestPosts.length > 0 ? (
                        latestPosts.map((post) => (
                            <Link
                                key={post._id.toString()}
                                href={`/${subdomain}/${post.slug}`}
                                className="group p-6 border rounded-2xl hover:shadow-premium transition-all bg-white dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800"
                            >
                                <div
                                    className="w-full aspect-video rounded-xl bg-zinc-50 dark:bg-zinc-800 mb-6 flex items-center justify-center overflow-hidden"
                                >
                                    <Globe className="h-10 w-10 text-zinc-200 group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{post.title}</h3>
                                <div className="text-zinc-500 dark:text-zinc-400 text-sm line-clamp-2 leading-relaxed font-medium">
                                    {post.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
                                </div>
                                <div className="mt-6 pt-6 border-t flex items-center justify-between">
                                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                                        {new Date(post.createdAt).toLocaleDateString()}
                                    </span>
                                    <span className="text-xs font-bold group-hover:translate-x-1 transition-transform" style={{ color: primaryColor }}>Read More &rarr;</span>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="col-span-full py-32 text-center bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800">
                            <Layers className="h-12 w-12 text-zinc-200 mx-auto mb-4" />
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 font-sans">No content published yet</h3>
                            <p className="text-zinc-500 mt-1 italic font-medium">Check back later for exciting updates from our team.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 border-t bg-zinc-50/50 dark:bg-zinc-950 font-sans">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="flex items-center gap-3">
                        <div
                            className="h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg"
                            style={{ backgroundColor: primaryColor }}
                        >
                            {tenantData.name[0]}
                        </div>
                        <span className="font-bold tracking-tight text-lg">&copy; {new Date().getFullYear()} {tenantData.name}</span>
                    </div>
                    <div className="flex gap-10 text-sm font-bold text-zinc-500">
                        <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Terms</Link>
                        <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Support</Link>
                    </div>
                    <div className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                        Powered by <div className="h-4 w-4 bg-indigo-600 rounded flex items-center justify-center text-white font-black text-[8px]">M</div> <span className="text-indigo-600">MultiCMS Enterprise</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
