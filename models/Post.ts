import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPost extends Document {
    title: string;
    content: string;
    slug: string;
    tenantId: mongoose.Types.ObjectId;
    status: 'draft' | 'published';
    authorId: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const PostSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        slug: { type: String, required: true, index: true },
        tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
        status: { type: String, enum: ['draft', 'published'], default: 'draft' },
        authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true }
);

// Slug should be unique per tenant
PostSchema.index({ slug: 1, tenantId: 1 }, { unique: true });

const Post: Model<IPost> = mongoose.models.Post || mongoose.model<IPost>('Post', PostSchema);

export default Post;
