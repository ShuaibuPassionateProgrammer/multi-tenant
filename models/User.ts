import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    tenantId?: mongoose.Types.ObjectId; // Optional for Super Admins
    role: 'super_admin' | 'owner' | 'editor' | 'user';
    status: 'active' | 'inactive';
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, index: true },
        password: { type: String, required: true },
        tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', index: true },
        role: { type: String, enum: ['super_admin', 'owner', 'editor', 'user'], default: 'user' },
        status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    },
    { timestamps: true }
);

// Global unique email for super admins, scoped unique for others
UserSchema.index({ email: 1, tenantId: 1 }, { unique: true });

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
