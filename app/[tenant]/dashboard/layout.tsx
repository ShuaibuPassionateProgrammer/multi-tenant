import React from 'react';
import { DashboardSidebar } from './DashboardSidebar';

export default async function DashboardLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ tenant: string }>;
}) {
    const { tenant } = await params;

    return (
        <div className="flex min-h-screen bg-white dark:bg-zinc-950 font-sans">
            <DashboardSidebar tenant={tenant} />

            {/* Main Content */}
            <div className="flex-1 lg:pl-64 flex flex-col min-w-0 bg-white dark:bg-zinc-950">
                <header className="h-14 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center justify-between px-6 lg:px-8 sticky top-0 z-10">
                    <div className="flex items-center gap-2 ml-14 lg:ml-0">
                        <span className="text-zinc-400 text-sm">/</span>
                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-200">Dashboard</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                            A
                        </div>
                    </div>
                </header>

                <main className="p-6 lg:p-8 max-w-7xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
