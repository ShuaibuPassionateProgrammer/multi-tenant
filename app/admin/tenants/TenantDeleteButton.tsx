'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { deleteTenant } from '@/lib/actions';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface TenantDeleteButtonProps {
    tenantId: string;
    tenantName: string;
}

export default function TenantDeleteButton({ tenantId, tenantName }: TenantDeleteButtonProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleDelete() {
        setLoading(true);
        await deleteTenant(tenantId);
        router.refresh();
        setLoading(false);
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                    <Trash2 className="h-3 w-3" />
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle className="text-xl font-black">Delete Tenant</AlertDialogTitle>
                    <AlertDialogDescription className="text-sm">
                        Are you sure you want to delete <span className="font-bold text-zinc-900 dark:text-zinc-50">{tenantName}</span>?
                        This will permanently delete all associated users, content, and data. This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        disabled={loading}
                        className="bg-red-600 hover:bg-red-700 rounded-xl"
                    >
                        {loading ? 'Deleting...' : 'Delete Tenant'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
