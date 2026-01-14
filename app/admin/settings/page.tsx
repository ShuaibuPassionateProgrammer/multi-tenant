import React from 'react';
import { getSystemSettings } from '@/lib/actions';
import SystemSettingsClient from './SystemSettingsClient';

export default async function AdminSettingsPage() {
    const settings = await getSystemSettings();

    return <SystemSettingsClient settings={settings} />;
}
