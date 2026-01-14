'use client';

import { logout } from '@/lib/actions';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
    const router = useRouter();

    async function handleLogout() {
        await logout();
        router.push('/login');
        router.refresh();
    }

    return (
        <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
        >
            <LogOut className="h-4 w-4" /> Logout
        </button>
    );
}
