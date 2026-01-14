import React from 'react';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import Tenant from '@/models/Tenant';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserPlus, MoreVertical } from 'lucide-react';

interface TenantUsersPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function TenantUsersPage({ params }: TenantUsersPageProps) {
    const { tenant: subdomain } = await params;
    await dbConnect();

    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return <div>Tenant not found</div>;

    const users = await User.find({ tenantId: tenantData._id }).sort({ createdAt: -1 });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Team Members</h1>
                    <p className="text-muted-foreground mt-1">Manage collaborators and their roles within your organization.</p>
                </div>
                <Button className="font-semibold shadow-premium gap-2">
                    <UserPlus className="h-4 w-4" /> Invite Member
                </Button>
            </div>

            <div className="border rounded-xl bg-white dark:bg-zinc-900 shadow-premium overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Member</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Joined</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.length > 0 ? (
                            users.map((user) => (
                                <TableRow key={user._id.toString()}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                                                {user.name[0]}
                                            </div>
                                            <div>
                                                <div className="font-medium">{user.name}</div>
                                                <div className="text-xs text-muted-foreground">{user.email}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="secondary" className="capitalize">
                                            {user.role}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={
                                            user.status === 'active' ? 'bg-green-100 text-green-800 border-none' : 'bg-zinc-100 text-zinc-800 border-none'
                                        }>
                                            {user.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground italic">
                                    No team members found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
