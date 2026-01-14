'use client';

import { updateTenantStatus } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface TenantStatusToggleProps {
    tenantId: string;
    currentStatus: 'active' | 'suspended';
}

export default function TenantStatusToggle({ tenantId, currentStatus }: TenantStatusToggleProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    async function handleToggle() {
        setLoading(true);
        const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
        await updateTenantStatus(tenantId, newStatus);
        router.refresh();
        setLoading(false);
    }

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={handleToggle}
            disabled={loading}
            className="text-xs font-bold"
        >
            {loading ? 'Updating...' : currentStatus === 'active' ? 'Suspend' : 'Activate'}
        </Button>
    );
}
