'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createAdminUser, updateAdminUser } from '@/lib/actions';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UserPlus, Pencil } from 'lucide-react';

interface UserDialogProps {
    mode: 'create' | 'edit';
    user?: {
        _id: string;
        name: string;
        email: string;
        role: string;
        status: string;
    };
    tenants: Array<{ _id: string; name: string; subdomain: string }>;
}

export default function UserDialog({ mode, user, tenants }: UserDialogProps) {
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
            ? await createAdminUser(formData)
            : await updateAdminUser(user!._id, formData);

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
                        <UserPlus className="h-4 w-4" /> Add System User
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
                        {mode === 'create' ? 'Create New User' : 'Edit User'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6 pt-4">
                    <div className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                Full Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={user?.name}
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                Email Address
                            </Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                defaultValue={user?.email}
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>

                        {mode === 'create' && (
                            <div className="grid gap-2">
                                <Label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                    Password
                                </Label>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    className="h-12 rounded-xl"
                                />
                            </div>
                        )}

                        <div className="grid gap-2">
                            <Label htmlFor="role" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                Role
                            </Label>
                            <Select name="role" defaultValue={user?.role || 'user'}>
                                <SelectTrigger className="h-12 rounded-xl">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="super_admin">Super Admin</SelectItem>
                                    <SelectItem value="owner">Owner</SelectItem>
                                    <SelectItem value="editor">Editor</SelectItem>
                                    <SelectItem value="user">User</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {mode === 'create' && (
                            <div className="grid gap-2">
                                <Label htmlFor="tenantId" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                    Tenant (Optional)
                                </Label>
                                <Select name="tenantId">
                                    <SelectTrigger className="h-12 rounded-xl">
                                        <SelectValue placeholder="Global User" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">Global User</SelectItem>
                                        {tenants.map((tenant) => (
                                            <SelectItem key={tenant._id} value={tenant._id}>
                                                {tenant.name} ({tenant.subdomain})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        {mode === 'edit' && (
                            <div className="grid gap-2">
                                <Label htmlFor="status" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                    Status
                                </Label>
                                <Select name="status" defaultValue={user?.status}>
                                    <SelectTrigger className="h-12 rounded-xl">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="active">Active</SelectItem>
                                        <SelectItem value="inactive">Inactive</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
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
                            {loading ? 'Saving...' : mode === 'create' ? 'Create User' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
