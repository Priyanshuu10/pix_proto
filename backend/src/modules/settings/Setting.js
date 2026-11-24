import mongoose from 'mongoose';

const { Schema } = mongoose;

const settingSchema = new Schema(
  {
    key: { type: String, required: true, trim: true, unique: true },
    value: { type: Schema.Types.Mixed, required: true },
    description: { type: String, trim: true, default: '' },
    group: { type: String, trim: true, default: 'general' },
    isSensitive: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

settingSchema.index({ group: 1, createdAt: -1 });

const Setting = mongoose.model('Setting', settingSchema);

export default Setting;
