import React from 'react';
import dbConnect from '@/lib/mongoose';
import Tag from '@/models/Tag';
import Tenant from '@/models/Tenant';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Plus, Tag as TagIcon } from 'lucide-react';

interface TagsPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function TagsPage({ params }: TagsPageProps) {
    const { tenant: subdomain } = await params;
    await dbConnect();

    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return <div>Tenant not found</div>;

    const tags = await Tag.find({ tenantId: tenantData._id }).sort({ name: 1 });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Tags</h1>
                    <p className="text-muted-foreground mt-1">Manage content tags for better discovery.</p>
                </div>
                <Button className="font-semibold shadow-premium gap-2">
                    <Plus className="h-4 w-4" /> New Tag
                </Button>
            </div>

            <div className="border rounded-xl bg-white dark:bg-zinc-900 shadow-premium overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Tag Name</TableHead>
                            <TableHead>Slug</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tags.length > 0 ? (
                            tags.map((tag) => (
                                <TableRow key={tag._id.toString()}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <TagIcon className="h-3 w-3 text-muted-foreground" /> {tag.name}
                                    </TableCell>
                                    <TableCell className="font-mono text-xs">{tag.slug}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Edit</Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center text-muted-foreground italic">
                                    No tags created yet.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
