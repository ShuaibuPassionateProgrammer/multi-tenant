import React from 'react';
import dbConnect from '@/lib/mongoose';
import Page from '@/models/Page';
import Tenant from '@/models/Tenant';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, File } from 'lucide-react';
import DeleteButton from '@/components/DeleteButton';

interface PagesManagementProps {
    params: Promise<{ tenant: string }>;
}

export default async function PagesManagement({ params }: PagesManagementProps) {
    const { tenant: subdomain } = await params;
    await dbConnect();

    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return <div>Tenant not found</div>;

    const pagesList = await Page.find({ tenantId: tenantData._id }).sort({ createdAt: -1 });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Static Pages</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">Manage static content like Privacy Policy, Terms, etc.</p>
                </div>
                <Button className="font-bold shadow-premium rounded-xl bg-indigo-600 hover:bg-indigo-700">
                    <Plus className="h-4 w-4 mr-2" /> New Page
                </Button>
            </div>

            <div className="border rounded-2xl bg-white dark:bg-zinc-900 shadow-premium overflow-hidden border-zinc-100 dark:border-zinc-800">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-zinc-50/50 dark:bg-zinc-800/50 border-b border-zinc-100 dark:border-zinc-800">
                            <TableHead className="font-bold text-zinc-900 dark:text-zinc-100">Title</TableHead>
                            <TableHead className="font-bold text-zinc-900 dark:text-zinc-100">Slug</TableHead>
                            <TableHead className="font-bold text-zinc-900 dark:text-zinc-100">Status</TableHead>
                            <TableHead className="font-bold text-zinc-900 dark:text-zinc-100">Created</TableHead>
                            <TableHead className="text-right font-bold text-zinc-900 dark:text-zinc-100">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pagesList.length > 0 ? (
                            pagesList.map((page) => (
                                <TableRow key={page._id.toString()} className="hover:bg-zinc-50/30 transition-colors border-b border-zinc-100 dark:border-zinc-800">
                                    <TableCell className="font-bold flex items-center gap-3 py-4">
                                        <div className="h-8 w-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500">
                                            <File className="h-4 w-4" />
                                        </div>
                                        {page.title}
                                    </TableCell>
                                    <TableCell className="font-mono text-[10px] font-bold text-zinc-400">{page.slug}</TableCell>
                                    <TableCell>
                                        <Badge className={`rounded-lg px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest border-none ${page.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-zinc-100 text-zinc-800'
                                            }`}>
                                            {page.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-zinc-500 text-sm font-medium">{new Date(page.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right flex justify-end gap-1 py-4">
                                        <Button variant="ghost" size="icon" className="rounded-full">
                                            <Plus className="h-4 w-4 rotate-45" />
                                        </Button>
                                        <DeleteButton tenantSubdomain={subdomain} type="page" id={page._id.toString()} />
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-32 text-center text-zinc-400 font-medium italic">
                                    No static pages created yet.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
