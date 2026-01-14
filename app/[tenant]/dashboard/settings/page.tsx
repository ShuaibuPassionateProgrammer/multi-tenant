'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Palette, Globe, Shield, MessageSquare } from 'lucide-react';

export default function TenantSettingsPage() {
    const [loading, setLoading] = useState(false);

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground mt-2">Configure your tenant branding, SEO, and system preferences.</p>
            </div>

            <Tabs defaultValue="branding" className="w-full">
                <TabsList className="grid w-full grid-cols-4 bg-muted/50 p-1">
                    <TabsTrigger value="branding" className="gap-2"><Palette className="h-4 w-4" /> Branding</TabsTrigger>
                    <TabsTrigger value="seo" className="gap-2"><Globe className="h-4 w-4" /> SEO</TabsTrigger>
                    <TabsTrigger value="security" className="gap-2"><Shield className="h-4 w-4" /> Security</TabsTrigger>
                    <TabsTrigger value="localization" className="gap-2"><MessageSquare className="h-4 w-4" /> Localization</TabsTrigger>
                </TabsList>

                <TabsContent value="branding" className="mt-6">
                    <Card className="border-none shadow-premium">
                        <CardHeader>
                            <CardTitle>Branding & Identity</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-2">
                                <Label htmlFor="logo">Logo URL</Label>
                                <div className="flex gap-4 items-center">
                                    <Input id="logo" placeholder="https://example.com/logo.png" />
                                    <Button variant="outline">Preview</Button>
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="primaryColor">Primary Theme Color</Label>
                                <div className="flex gap-4 items-center">
                                    <Input id="primaryColor" type="color" className="w-24 h-10 p-1" defaultValue="#4f46e5" />
                                    <span className="text-sm font-mono text-zinc-500">#4f46e5</span>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-muted/10 border-t py-4">
                            <Button disabled={loading}>Save Branding</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>

                <TabsContent value="seo" className="mt-6">
                    <Card className="border-none shadow-premium">
                        <CardHeader>
                            <CardTitle>Search Engine Optimization</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-2">
                                <Label htmlFor="metaTitle">Default Meta Title</Label>
                                <Input id="metaTitle" placeholder="The best platform for..." />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="metaDesc">Meta Description</Label>
                                <textarea
                                    id="metaDesc"
                                    className="w-full min-h-[100px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    placeholder="Describe your site for search engines..."
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="bg-muted/10 border-t py-4">
                            <Button disabled={loading}>Update SEO Config</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
                {/* Security and Localization tabs content would follow similar patterns */}
            </Tabs>
        </div>
    );
}
