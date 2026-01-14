import React from 'react';
import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import User from '@/models/User';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Globe, Users, Activity, CreditCard } from 'lucide-react';

export default async function AdminDashboard() {
    await dbConnect();

    const totalTenants = await Tenant.countDocuments();
    const activeTenants = await Tenant.countDocuments({ status: 'active' });
    const totalUsers = await User.countDocuments();
    const proTenants = await Tenant.countDocuments({ plan: 'pro' });

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Global Overview</h1>
                <p className="text-zinc-500 mt-2">Manage the entire ecosystem and monitor platform health.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="border-none shadow-premium bg-white dark:bg-zinc-900">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 text-zinc-500">
                        <CardTitle className="text-sm font-medium">Total Tenants</CardTitle>
                        <Globe className="h-4 w-4" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{totalTenants}</div>
                        <p className="text-xs text-zinc-400 mt-1">{activeTenants} active currently</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-premium bg-white dark:bg-zinc-900">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 text-zinc-500">
                        <CardTitle className="text-sm font-medium">Global Users</CardTitle>
                        <Users className="h-4 w-4" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{totalUsers}</div>
                        <p className="text-xs text-zinc-400 mt-1">Across all tenants</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-premium bg-white dark:bg-zinc-900">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 text-zinc-500">
                        <CardTitle className="text-sm font-medium">System Health</CardTitle>
                        <Activity className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-500">99.9%</div>
                        <p className="text-xs text-zinc-400 mt-1">Status: Operational</p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-premium bg-white dark:bg-zinc-900">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 text-zinc-500">
                        <CardTitle className="text-sm font-medium">Pro Subscriptions</CardTitle>
                        <CreditCard className="h-4 w-4" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{proTenants}</div>
                        <p className="text-xs text-zinc-400 mt-1">Generating revenue</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="border-none shadow-premium bg-white dark:bg-zinc-900">
                    <CardHeader className="border-b border-zinc-100 dark:border-zinc-800">
                        <CardTitle className="text-lg font-black">Recent Tenants</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        {await (async () => {
                            const recentTenants = await Tenant.find().sort({ createdAt: -1 }).limit(5);
                            return recentTenants.length > 0 ? (
                                <div className="space-y-4">
                                    {recentTenants.map((tenant) => (
                                        <div key={tenant._id.toString()} className="flex items-center justify-between p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                                            <div>
                                                <div className="font-bold text-sm text-zinc-900 dark:text-zinc-50">{tenant.name}</div>
                                                <div className="text-xs text-zinc-500 font-mono">{tenant.subdomain}</div>
                                            </div>
                                            <div className="text-xs text-zinc-400">
                                                {new Date(tenant.createdAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-sm text-zinc-400 italic">No tenants created yet.</div>
                            );
                        })()}
                    </CardContent>
                </Card>
                <Card className="border-none shadow-premium bg-white dark:bg-zinc-900">
                    <CardHeader className="border-b border-zinc-100 dark:border-zinc-800">
                        <CardTitle className="text-lg font-black">System Activity</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        {await (async () => {
                            const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).populate('tenantId', 'name');
                            return recentUsers.length > 0 ? (
                                <div className="space-y-3">
                                    {recentUsers.map((user) => (
                                        <div key={user._id.toString()} className="flex items-start gap-3 text-xs">
                                            <div className="h-2 w-2 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                                            <div className="flex-1">
                                                <span className="font-bold text-zinc-900 dark:text-zinc-50">{user.name}</span>
                                                <span className="text-zinc-500"> joined </span>
                                                <span className="font-medium text-zinc-700 dark:text-zinc-300">
                                                    {user.tenantId ? (user.tenantId as any).name : 'Platform'}
                                                </span>
                                                <div className="text-zinc-400 mt-0.5">
                                                    {new Date(user.createdAt).toLocaleString()}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-sm text-zinc-400 italic">No recent activity.</div>
                            );
                        })()}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
