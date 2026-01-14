import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITenant extends Document {
    name: string;
    subdomain: string;
    customDomain?: string;
    description?: string;
    status: 'active' | 'suspended' | 'pending';
    plan: 'basic' | 'pro' | 'enterprise';
    metadata: {
        branding: {
            logoUrl?: string;
            primaryColor?: string;
        };
        seo: {
            metaTitle?: string;
            metaDescription?: string;
        };
        localization: {
            defaultLanguage: string;
        };
    };
    createdAt: Date;
    updatedAt: Date;
}

const TenantSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        subdomain: { type: String, required: true, unique: true, index: true },
        customDomain: { type: String, unique: true, sparse: true, index: true },
        description: { type: String },
        status: { type: String, enum: ['active', 'suspended', 'pending'], default: 'active' },
        plan: { type: String, enum: ['basic', 'pro', 'enterprise'], default: 'basic' },
        metadata: {
            branding: {
                logoUrl: { type: String },
                primaryColor: { type: String, default: '#000000' },
            },
            seo: {
                metaTitle: { type: String },
                metaDescription: { type: String },
            },
            localization: {
                defaultLanguage: { type: String, default: 'en' },
            },
        },
    },
    { timestamps: true }
);

const Tenant: Model<ITenant> = mongoose.models.Tenant || mongoose.model<ITenant>('Tenant', TenantSchema);

export default Tenant;
