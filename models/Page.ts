import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPage extends Document {
    title: string;
    content: string;
    slug: string;
    tenantId: mongoose.Types.ObjectId;
    status: 'draft' | 'published';
    createdAt: Date;
    updatedAt: Date;
}

const PageSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        slug: { type: String, required: true, index: true },
        tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
        status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    },
    { timestamps: true }
);

PageSchema.index({ slug: 1, tenantId: 1 }, { unique: true });

const Page: Model<IPage> = mongoose.models.Page || mongoose.model<IPage>('Page', PageSchema);

export default Page;
