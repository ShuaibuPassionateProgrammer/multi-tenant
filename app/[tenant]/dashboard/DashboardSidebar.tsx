'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, FileText, Layers, Tag as TagIcon, Image as ImageIcon, Users, Settings, Globe, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface NavLinkProps {
    href: string;
    icon: React.ReactNode;
    label: string;
    tenant: string;
}

function NavLink({ href, icon, label, tenant }: NavLinkProps) {
    const pathname = usePathname();
    const fullPath = `/${tenant}${href}`;
    const isActive = pathname === fullPath;

    return (
        <Link
            href={fullPath}
            className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                isActive
                    ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100"
            )}
        >
            <span className={cn("shrink-0", isActive ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-400 group-hover:text-zinc-600")}>
                {icon}
            </span>
            <span>{label}</span>
        </Link>
    );
}

export function DashboardSidebar({ tenant }: { tenant: string }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navigation = {
        main: [
            { href: '/dashboard', icon: <LayoutDashboard className="h-4 w-4" />, label: 'Overview' },
        ],
        content: [
            { href: '/dashboard/posts', icon: <FileText className="h-4 w-4" />, label: 'Posts' },
            { href: '/dashboard/pages', icon: <Globe className="h-4 w-4" />, label: 'Static Pages' },
        ],
        organization: [
            { href: '/dashboard/categories', icon: <Layers className="h-4 w-4" />, label: 'Categories' },
            { href: '/dashboard/tags', icon: <TagIcon className="h-4 w-4" />, label: 'Tags' },
            { href: '/dashboard/media', icon: <ImageIcon className="h-4 w-4" />, label: 'Media Library' },
        ],
        system: [
            { href: '/dashboard/users', icon: <Users className="h-4 w-4" />, label: 'Team Members' },
            { href: '/dashboard/settings', icon: <Settings className="h-4 w-4" />, label: 'Settings' },
        ],
    };

    const SidebarContent = () => (
        <>
            <div className="p-4 h-14 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
                <div className="h-6 w-6 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                    T
                </div>
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">{tenant}</span>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
                <div className="space-y-0.5">
                    {navigation.main.map((item) => (
                        <NavLink key={item.href} {...item} tenant={tenant} />
                    ))}
                </div>

                <div className="space-y-0.5">
                    <div className="px-3 pb-2 text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                        Content
                    </div>
                    {navigation.content.map((item) => (
                        <NavLink key={item.href} {...item} tenant={tenant} />
                    ))}
                </div>

                <div className="space-y-0.5">
                    <div className="px-3 pb-2 text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                        Organization
                    </div>
                    {navigation.organization.map((item) => (
                        <NavLink key={item.href} {...item} tenant={tenant} />
                    ))}
                </div>

                <div className="space-y-0.5">
                    <div className="px-3 pb-2 text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                        System
                    </div>
                    {navigation.system.map((item) => (
                        <NavLink key={item.href} {...item} tenant={tenant} />
                    ))}
                </div>
            </nav>

            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                <Link
                    href={`/${tenant}`}
                    target="_blank"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                    <Globe className="h-4 w-4" />
                    <span>View Website</span>
                </Link>
            </div>
        </>
    );

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden fixed top-2 left-2 z-50 h-10 w-10 flex items-center justify-center"
            >
                {mobileMenuOpen ? <X className="h-5 w-5 text-zinc-500" /> : <Menu className="h-5 w-5 text-zinc-500" />}
            </button>

            {/* Mobile Overlay */}
            {mobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-zinc-900/50 z-30 backprop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex w-64 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex-col fixed inset-y-0 z-20">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar */}
            <aside
                className={cn(
                    "lg:hidden w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col fixed inset-y-0 z-40 transition-transform duration-300 shadow-2xl",
                    mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <SidebarContent />
            </aside>
        </>
    );
}
