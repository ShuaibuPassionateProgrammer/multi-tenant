import React from 'react';
import dbConnect from '@/lib/mongoose';
import Tenant from '@/models/Tenant';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import TenantStatusToggle from './TenantStatusToggle';
import TenantDialog from './TenantDialog';
import TenantDeleteButton from './TenantDeleteButton';

export default async function AdminTenantsPage() {
    await dbConnect();
    const tenants = await Tenant.find().sort({ createdAt: -1 });

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Tenants</h1>
                    <p className="text-zinc-500 mt-1">Manage global instances and their configurations.</p>
                </div>
                <TenantDialog mode="create" />
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-premium border border-zinc-100 dark:border-zinc-800 overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-zinc-50/50 dark:bg-zinc-800/50">
                            <TableHead className="font-semibold text-zinc-900 dark:text-zinc-100">Name</TableHead>
                            <TableHead className="font-semibold text-zinc-900 dark:text-zinc-100">Subdomain</TableHead>
                            <TableHead className="font-semibold text-zinc-900 dark:text-zinc-100">Status</TableHead>
                            <TableHead className="font-semibold text-zinc-900 dark:text-zinc-100">Plan</TableHead>
                            <TableHead className="font-semibold text-zinc-900 dark:text-zinc-100">Created</TableHead>
                            <TableHead className="text-right font-semibold text-zinc-900 dark:text-zinc-100">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tenants.map((tenant) => (
                            <TableRow key={tenant._id.toString()} className="hover:bg-zinc-50/30 transition-colors">
                                <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">{tenant.name}</TableCell>
                                <TableCell className="text-zinc-500 font-mono text-xs">{tenant.subdomain}</TableCell>
                                <TableCell>
                                    <Badge className={
                                        tenant.status === 'active' ? 'bg-emerald-100 text-emerald-800 border-none' :
                                            tenant.status === 'suspended' ? 'bg-red-100 text-red-800 border-none' :
                                                'bg-zinc-100 text-zinc-800 border-none'
                                    }>
                                        {tenant.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="capitalize border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300">
                                        {tenant.plan}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-zinc-500 text-sm">
                                    {new Date(tenant.createdAt).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <TenantStatusToggle
                                            tenantId={tenant._id.toString()}
                                            currentStatus={tenant.status as 'active' | 'suspended'}
                                        />
                                        <TenantDialog
                                            mode="edit"
                                            tenant={{
                                                _id: tenant._id.toString(),
                                                name: tenant.name,
                                                subdomain: tenant.subdomain,
                                                plan: tenant.plan,
                                                status: tenant.status
                                            }}
                                        />
                                        <TenantDeleteButton
                                            tenantId={tenant._id.toString()}
                                            tenantName={tenant.name}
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
