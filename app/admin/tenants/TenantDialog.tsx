'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTenant, updateTenant } from '@/lib/actions';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Pencil } from 'lucide-react';

interface TenantDialogProps {
    mode: 'create' | 'edit';
    tenant?: {
        _id: string;
        name: string;
        subdomain: string;
        plan: string;
        status: string;
    };
}

export default function TenantDialog({ mode, tenant }: TenantDialogProps) {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const result = mode === 'create'
            ? await createTenant(formData)
            : await updateTenant(tenant!._id, formData);

        if (result.success) {
            setOpen(false);
            router.refresh();
        } else {
            setError(result.error);
        }
        setLoading(false);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {mode === 'create' ? (
                    <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2 font-semibold shadow-md">
                        <Plus className="h-4 w-4" /> New Tenant
                    </Button>
                ) : (
                    <Button variant="ghost" size="sm">
                        <Pencil className="h-3 w-3" />
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-black">
                        {mode === 'create' ? 'Create New Tenant' : 'Edit Tenant'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6 pt-4">
                    <div className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                Organization Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={tenant?.name}
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="subdomain" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                Subdomain
                            </Label>
                            <Input
                                id="subdomain"
                                name="subdomain"
                                defaultValue={tenant?.subdomain}
                                required
                                disabled={mode === 'edit'}
                                className="h-12 rounded-xl font-mono"
                            />
                        </div>

                        {mode === 'create' && (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                        Owner Email
                                    </Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        className="h-12 rounded-xl"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                        Owner Password
                                    </Label>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        className="h-12 rounded-xl"
                                    />
                                </div>
                            </>
                        )}

                        {mode === 'edit' && (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="plan" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                        Plan
                                    </Label>
                                    <Select name="plan" defaultValue={tenant?.plan}>
                                        <SelectTrigger className="h-12 rounded-xl">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="basic">Basic</SelectItem>
                                            <SelectItem value="pro">Pro</SelectItem>
                                            <SelectItem value="enterprise">Enterprise</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="status" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                        Status
                                    </Label>
                                    <Select name="status" defaultValue={tenant?.status}>
                                        <SelectTrigger className="h-12 rounded-xl">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="active">Active</SelectItem>
                                            <SelectItem value="suspended">Suspended</SelectItem>
                                            <SelectItem value="pending">Pending</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </>
                        )}
                    </div>

                    {error && (
                        <div className="rounded-xl bg-red-50 dark:bg-red-900/10 p-4 border border-red-100 dark:border-red-900/20 text-sm text-red-600 dark:text-red-400 font-bold">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end gap-3">
                        <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl">
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 rounded-xl">
                            {loading ? 'Saving...' : mode === 'create' ? 'Create Tenant' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
