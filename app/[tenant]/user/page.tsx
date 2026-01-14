import React from 'react';
import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import User from '@/models/User';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Settings, User as UserIcon, Bell, Heart } from 'lucide-react';

interface UserDashboardProps {
    params: Promise<{ tenant: string }>;
}

export default async function UserDashboard({ params }: UserDashboardProps) {
    const { tenant: subdomain } = await params;
    await dbConnect();

    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return <div>Tenant not found</div>;

    // Mocking user for now (in production this would come from session)
    const userData = {
        name: "Regular User",
        email: "user@example.com",
        role: "user"
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
                    <p className="text-muted-foreground mt-1">Manage your interactions with {tenantData.name}.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="shadow-premium border-none">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Profile</CardTitle>
                        <UserIcon className="h-4 w-4 text-zinc-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="font-semibold">{userData.name}</div>
                        <p className="text-xs text-muted-foreground truncate">{userData.email}</p>
                    </CardContent>
                </Card>

                <Card className="shadow-premium border-none">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Saved Items</CardTitle>
                        <Heart className="h-4 w-4 text-zinc-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">Articles you liked</p>
                    </CardContent>
                </Card>

                <Card className="shadow-premium border-none">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Notifications</CardTitle>
                        <Bell className="h-4 w-4 text-zinc-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">3</div>
                        <p className="text-xs text-muted-foreground">New updates for you</p>
                    </CardContent>
                </Card>

                <Card className="shadow-premium border-none">
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Settings</CardTitle>
                        <Settings className="h-4 w-4 text-zinc-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-sm font-medium">Account Security</div>
                        <p className="text-xs text-muted-foreground">Manage your privacy</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="shadow-premium border-none">
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-sm text-muted-foreground italic text-center py-8 border-2 border-dashed rounded-lg">
                        No recent activity recorded.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
