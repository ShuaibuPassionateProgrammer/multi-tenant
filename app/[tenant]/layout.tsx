import React from 'react';

export default function TenantLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <header className="border-b bg-card px-6 py-4">
                <div className="container mx-auto flex items-center justify-between">
                    <h1 className="text-xl font-bold tracking-tight">Tenant CMS</h1>
                    <nav>
                        <ul className="flex space-x-4">
                            <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
            <main className="container mx-auto py-8 px-4">
                {children}
            </main>
            <footer className="border-t py-6 mt-12 bg-muted/30">
                <div className="container mx-auto text-center text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} Tenant CMS. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
