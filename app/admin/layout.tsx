import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, Users, Globe, Settings, ShieldCheck } from 'lucide-react';
import LogoutButton from './LogoutButton';

export default function SuperAdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Sidebar */}
            <aside className="w-64 border-r bg-white dark:bg-zinc-900 hidden md:flex flex-col fixed inset-y-0">
                <div className="p-6 flex items-center gap-3 border-b">
                    <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                        <ShieldCheck className="text-white h-5 w-5" />
                    </div>
                    <span className="font-bold text-xl tracking-tight">SuperAdmin</span>
                </div>
                <nav className="flex-1 p-4 space-y-1">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50">
                        <LayoutDashboard className="h-4 w-4" /> Dashboard
                    </Link>
                    <Link href="/admin/tenants" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <Globe className="h-4 w-4" /> Tenants
                    </Link>
                    <Link href="/admin/users" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <Users className="h-4 w-4" /> Users
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <Settings className="h-4 w-4" /> System
                    </Link>
                </nav>
                <div className="p-4 border-t">
                    <LogoutButton />
                </div>
            </aside>

            <div className="flex-1 md:pl-64 flex flex-col">
                <header className="h-16 border-b bg-white dark:bg-zinc-900 flex items-center justify-between px-8 sticky top-0 z-10">
                    <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Global System Control</h2>
                    <div className="flex items-center gap-4">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs font-medium text-zinc-600">All systems operational</span>
                    </div>
                </header>
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
