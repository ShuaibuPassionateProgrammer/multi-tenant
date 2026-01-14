import React from 'react';
import dbConnect from '@/lib/mongoose';
import Category from '@/models/Category';
import Tenant from '@/models/Tenant';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface CategoriesPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function CategoriesPage({ params }: CategoriesPageProps) {
    const { tenant: subdomain } = await params;
    await dbConnect();

    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return <div>Tenant not found</div>;

    const categories = await Category.find({ tenantId: tenantData._id }).sort({ createdAt: -1 });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
                    <p className="text-muted-foreground mt-1">Organize your content into logical buckets.</p>
                </div>
                <Button className="font-semibold shadow-premium">
                    <Plus className="h-4 w-4 mr-2" /> New Category
                </Button>
            </div>

            <div className="border rounded-xl bg-white dark:bg-zinc-900 shadow-premium overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Slug</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {categories.length > 0 ? (
                            categories.map((cat) => (
                                <TableRow key={cat._id.toString()}>
                                    <TableCell className="font-medium">{cat.name}</TableCell>
                                    <TableCell className="font-mono text-xs">{cat.slug}</TableCell>
                                    <TableCell className="text-muted-foreground">{new Date(cat.createdAt).toLocaleDateString()}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Edit</Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground italic">
                                    No categories found. Start organizing!
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
