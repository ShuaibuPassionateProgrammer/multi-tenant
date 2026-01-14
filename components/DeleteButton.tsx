'use client';

import React, { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { deleteContent, deleteMedia } from '@/lib/actions';

interface DeleteButtonProps {
    tenantSubdomain: string;
    type: 'post' | 'page' | 'media';
    id: string;
}

export default function DeleteButton({ tenantSubdomain, type, id }: DeleteButtonProps) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete this ${type}?`)) {
            startTransition(async () => {
                if (type === 'media') {
                    await deleteMedia(tenantSubdomain, id);
                } else {
                    await deleteContent(tenantSubdomain, type, id);
                }
            });
        }
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            disabled={isPending}
            className="text-muted-foreground hover:text-red-600 transition-colors"
        >
            <Trash2 className="h-4 w-4" />
        </Button>
    );
}
