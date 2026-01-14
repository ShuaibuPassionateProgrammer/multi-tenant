'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateSystemSettings } from '@/lib/actions';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings, Globe, Mail, AlertTriangle } from 'lucide-react';

interface SystemSettingsClientProps {
    settings: {
        platformName: string;
        supportEmail: string;
        maintenanceMode: boolean;
        globalSeo: {
            metaTitle: string;
            metaDescription: string;
        };
    };
}

export default function SystemSettingsClient({ settings }: SystemSettingsClientProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        const formData = new FormData(e.currentTarget);
        const result = await updateSystemSettings(formData);

        if (result.success) {
            setSuccess(true);
            router.refresh();
            setTimeout(() => setSuccess(false), 3000);
        } else {
            setError(result.error);
        }
        setLoading(false);
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-black tracking-tight">System Settings</h1>
                <p className="text-zinc-500 mt-1 font-medium">Configure global platform settings and preferences</p>
            </div>

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
                    <TabsTrigger value="general" className="rounded-lg font-bold data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-900">
                        <Settings className="h-4 w-4 mr-2" /> General
                    </TabsTrigger>
                    <TabsTrigger value="seo" className="rounded-lg font-bold data-[state=active]:bg-white dark:data-[state=active]:bg-zinc-900">
                        <Globe className="h-4 w-4 mr-2" /> SEO
                    </TabsTrigger>
                </TabsList>

                <form onSubmit={handleSubmit}>
                    <TabsContent value="general" className="mt-6 space-y-6">
                        <Card className="border-none shadow-premium bg-white dark:bg-zinc-900 rounded-2xl">
                            <CardHeader className="border-b border-zinc-100 dark:border-zinc-800">
                                <CardTitle className="text-xl font-black">Platform Configuration</CardTitle>
                                <CardDescription className="font-medium">Manage core platform settings</CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="platformName" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                        Platform Name
                                    </Label>
                                    <Input
                                        id="platformName"
                                        name="platformName"
                                        defaultValue={settings.platformName}
                                        className="h-12 rounded-xl border-zinc-200 dark:border-zinc-800 font-medium"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="supportEmail" className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                                        <Mail className="h-3 w-3" /> Support Email
                                    </Label>
                                    <Input
                                        id="supportEmail"
                                        name="supportEmail"
                                        type="email"
                                        defaultValue={settings.supportEmail}
                                        className="h-12 rounded-xl border-zinc-200 dark:border-zinc-800 font-medium"
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20">
                                    <div className="flex items-center gap-3">
                                        <AlertTriangle className="h-5 w-5 text-amber-600" />
                                        <div>
                                            <p className="font-bold text-sm text-zinc-900 dark:text-zinc-50">Maintenance Mode</p>
                                            <p className="text-xs text-zinc-500 font-medium">Restrict platform access to admins only</p>
                                        </div>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="maintenanceMode"
                                            defaultChecked={settings.maintenanceMode}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
                                    </label>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="seo" className="mt-6 space-y-6">
                        <Card className="border-none shadow-premium bg-white dark:bg-zinc-900 rounded-2xl">
                            <CardHeader className="border-b border-zinc-100 dark:border-zinc-800">
                                <CardTitle className="text-xl font-black">Global SEO Settings</CardTitle>
                                <CardDescription className="font-medium">Configure default meta tags for the platform</CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="metaTitle" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                        Meta Title
                                    </Label>
                                    <Input
                                        id="metaTitle"
                                        name="metaTitle"
                                        defaultValue={settings.globalSeo.metaTitle}
                                        className="h-12 rounded-xl border-zinc-200 dark:border-zinc-800 font-medium"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="metaDescription" className="text-xs font-black uppercase tracking-widest text-zinc-400">
                                        Meta Description
                                    </Label>
                                    <textarea
                                        id="metaDescription"
                                        name="metaDescription"
                                        defaultValue={settings.globalSeo.metaDescription}
                                        rows={3}
                                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 font-medium resize-none focus:ring-2 focus:ring-indigo-600 transition-all"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {error && (
                        <div className="rounded-xl bg-red-50 dark:bg-red-900/10 p-4 border border-red-100 dark:border-red-900/20 text-sm text-red-600 dark:text-red-400 font-bold">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/10 p-4 border border-emerald-100 dark:border-emerald-900/20 text-sm text-emerald-600 dark:text-emerald-400 font-bold">
                            Settings updated successfully!
                        </div>
                    )}

                    <div className="flex justify-end gap-3 pt-4">
                        <Button
                            type="submit"
                            className="font-bold bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 rounded-xl px-8 h-12"
                            disabled={loading}
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </Tabs>
        </div>
    );
}
