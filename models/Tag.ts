import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITag extends Document {
    name: string;
    slug: string;
    tenantId: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const TagSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        slug: { type: String, required: true, index: true },
        tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
    },
    { timestamps: true }
);

TagSchema.index({ slug: 1, tenantId: 1 }, { unique: true });

const Tag: Model<ITag> = mongoose.models.Tag || mongoose.model<ITag>('Tag', TagSchema);

export default Tag;
