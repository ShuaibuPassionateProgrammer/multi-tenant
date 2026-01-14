import React from 'react';
import dbConnect from '@/lib/mongoose';
import Media from '@/models/Media';
import Tenant from '@/models/Tenant';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileIcon, ImageIcon, VideoIcon } from 'lucide-react';
import DeleteButton from '@/components/DeleteButton';

interface MediaPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function MediaPage({ params }: MediaPageProps) {
    const { tenant: subdomain } = await params;
    await dbConnect();

    const tenantData = await Tenant.findOne({ subdomain });
    if (!tenantData) return <div>Tenant not found</div>;

    const files = await Media.find({ tenantId: tenantData._id }).sort({ createdAt: -1 });

    const getFileIcon = (type: string) => {
        if (type.startsWith('image/')) return <ImageIcon className="h-10 w-10 text-indigo-500" />;
        if (type.startsWith('video/')) return <VideoIcon className="h-10 w-10 text-purple-500" />;
        return <FileIcon className="h-10 w-10 text-zinc-400" />;
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Media Library</h1>
                    <p className="text-zinc-500 mt-1 font-medium">Manage your assets, images, and documents.</p>
                </div>
                <Button className="font-bold shadow-indigo-500/20 shadow-lg gap-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl h-11">
                    <Upload className="h-4 w-4" /> Upload Files
                </Button>
            </div>

            <div className="grid gap-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {files.length > 0 ? (
                    files.map((file) => (
                        <Card key={file._id.toString()} className="group overflow-hidden border-none shadow-premium hover:scale-[1.02] transition-all duration-300 bg-white dark:bg-zinc-900">
                            <div className="aspect-square bg-zinc-50 dark:bg-zinc-800/50 flex items-center justify-center relative">
                                {file.type.startsWith('image/') ? (
                                    <img src={file.url} alt={file.filename} className="object-cover w-full h-full" />
                                ) : (
                                    getFileIcon(file.type)
                                )}
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                    <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm rounded-lg shadow-xl">
                                        <DeleteButton tenantSubdomain={subdomain} type="media" id={file._id.toString()} />
                                    </div>
                                </div>
                            </div>
                            <CardContent className="p-4 space-y-2">
                                <p className="text-sm font-bold truncate text-zinc-900 dark:text-zinc-50" title={file.filename}>{file.filename}</p>
                                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-zinc-400">
                                    <span className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-md">{file.type.split('/')[1]}</span>
                                    <span>{(file.size / 1024).toFixed(1)} KB</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full py-32 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl bg-zinc-50/50 dark:bg-zinc-900/20">
                        <div className="h-16 w-16 bg-white dark:bg-zinc-800 rounded-2xl shadow-md flex items-center justify-center mx-auto mb-6 text-zinc-300">
                            <Upload className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">No media assets found</h3>
                        <p className="text-zinc-500 mt-2 font-medium">Drag and drop files here to upload your first asset</p>
                        <Button variant="outline" className="mt-8 border-2 font-bold rounded-xl px-8 h-12">Start Uploading</Button>
                    </div>
                )}
            </div>
        </div>
    );
}
