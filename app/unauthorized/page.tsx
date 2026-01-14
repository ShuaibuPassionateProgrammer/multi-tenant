import React from 'react';
import Link from 'next/link';

export default function UnauthorizedPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-6">
            <div className="max-w-md w-full text-center space-y-8">
                <div className="space-y-4">
                    <div className="h-20 w-20 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto">
                        <svg className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                        Access Denied
                    </h1>
                    <p className="text-zinc-500 font-medium">
                        You don't have permission to access this resource. Please contact your administrator if you believe this is an error.
                    </p>
                </div>
                <div className="flex flex-col gap-3">
                    <Link href="/login">
                        <button className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors">
                            Return to Login
                        </button>
                    </Link>
                    <Link href="/">
                        <button className="w-full h-12 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 font-bold rounded-xl transition-colors">
                            Go to Home
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
