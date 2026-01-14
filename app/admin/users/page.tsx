import React from 'react';
import dbConnect from '@/lib/mongoose';
import User from '@/models/User';
import Tenant from '@/models/Tenant';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, ShieldCheck } from 'lucide-react';
import UserDialog from './UserDialog';
import UserDeleteButton from './UserDeleteButton';

export default async function AdminUsersPage() {
    await dbConnect();
    const users = await User.find().populate('tenantId', 'name subdomain').sort({ createdAt: -1 });
    const tenants = await Tenant.find().select('_id name subdomain').sort({ name: 1 });

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Global Users</h1>
                    <p className="text-zinc-500 mt-1">Oversee all platform users and their system-wide roles.</p>
                </div>
                <UserDialog mode="create" tenants={JSON.parse(JSON.stringify(tenants))} />
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-premium border border-zinc-100 dark:border-zinc-800 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-zinc-50/50 dark:bg-zinc-800/50">
                            <TableHead className="font-semibold">User</TableHead>
                            <TableHead className="font-semibold">Tenant</TableHead>
                            <TableHead className="font-semibold">Role</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="font-semibold">Last Login</TableHead>
                            <TableHead className="text-right font-semibold">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user._id.toString()} className="hover:bg-zinc-50/30 transition-colors">
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-500">
                                            {user.name[0]}
                                        </div>
                                        <div>
                                            <div className="font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                                                {user.name} {user.role === 'super_admin' && <ShieldCheck className="h-3 w-3 text-indigo-500" />}
                                            </div>
                                            <div className="text-xs text-zinc-500">{user.email}</div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {user.tenantId ? (
                                        <div className="text-sm">
                                            <div className="font-medium">{(user.tenantId as any).name}</div>
                                            <div className="text-[10px] text-zinc-500 font-mono">{(user.tenantId as any).subdomain}</div>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-zinc-400 font-medium px-2 py-0.5 bg-zinc-100 rounded-md">Global</span>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="capitalize">
                                        {user.role.replace('_', ' ')}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge className={
                                        user.status === 'active' ? 'bg-emerald-100 text-emerald-800 border-none' : 'bg-red-100 text-red-800 border-none'
                                    }>
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-zinc-500 text-sm">
                                    {user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'Never'}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <UserDialog
                                            mode="edit"
                                            user={{
                                                _id: user._id.toString(),
                                                name: user.name,
                                                email: user.email,
                                                role: user.role,
                                                status: user.status
                                            }}
                                            tenants={JSON.parse(JSON.stringify(tenants))}
                                        />
                                        <UserDeleteButton
                                            userId={user._id.toString()}
                                            userName={user.name}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
