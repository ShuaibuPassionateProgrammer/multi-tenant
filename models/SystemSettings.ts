import mongoose, { Schema, Document } from 'mongoose';

export interface ISystemSettings extends Document {
    platformName: string;
    supportEmail: string;
    maintenanceMode: boolean;
    globalSeo: {
        metaTitle: string;
        metaDescription: string;
    };
    updatedAt: Date;
}

const SystemSettingsSchema = new Schema<ISystemSettings>(
    {
        platformName: { type: String, default: 'MultiCMS' },
        supportEmail: { type: String, default: 'support@multicms.com' },
        maintenanceMode: { type: Boolean, default: false },
        globalSeo: {
            metaTitle: { type: String, default: 'MultiCMS - Enterprise Multi-Tenant CMS' },
            metaDescription: { type: String, default: 'The unified platform for managing all your tenant content.' },
        },
    },
    { timestamps: true }
);

export default mongoose.models.SystemSettings || mongoose.model<ISystemSettings>('SystemSettings', SystemSettingsSchema);
