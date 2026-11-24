import mongoose from 'mongoose';

const { Schema } = mongoose;

const instagramAccountSchema = new Schema(
  {
    instagramId: { type: String, required: true, unique: true, trim: true },
    username: { type: String, required: true, trim: true },
    displayName: { type: String, trim: true, default: '' },
    accessToken: { type: String, required: true },
    refreshToken: { type: String, default: '' },
    tokenExpiresAt: { type: Date, default: null },
    profilePicture: { type: String, trim: true, default: '' },
    connectedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['connected', 'disconnected'], default: 'connected' },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

instagramAccountSchema.index({ status: 1, createdAt: -1 });

const InstagramAccount = mongoose.model('InstagramAccount', instagramAccountSchema);

export default InstagramAccount;
