import mongoose from 'mongoose';

const { Schema } = mongoose;

const addressSchema = new Schema(
  {
    fullName: { type: String, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    addressLine1: { type: String, trim: true, default: '' },
    addressLine2: { type: String, trim: true, default: '' },
    city: { type: String, trim: true, default: '' },
    state: { type: String, trim: true, default: '' },
    postalCode: { type: String, trim: true, default: '' },
    country: { type: String, trim: true, default: 'India' },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const activitySchema = new Schema(
  {
    type: { type: String, trim: true, default: 'activity' },
    message: { type: String, trim: true, default: '' },
  },
  { timestamps: true }
);

const noteSchema = new Schema(
  {
    text: { type: String, trim: true, required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'Admin', default: null },
  },
  { timestamps: true }
);

const customerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['active', 'blocked'], default: 'active' },
    totalOrders: { type: Number, min: 0, default: 0 },
    totalSpent: { type: Number, min: 0, default: 0 },
    lastOrderAt: { type: Date, default: null },
    addresses: { type: [addressSchema], default: [] },
    activity: { type: [activitySchema], default: [] },
    notes: { type: [noteSchema], default: [] },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

customerSchema.index({ name: 'text', email: 'text', phone: 'text' });
customerSchema.index({ status: 1, createdAt: -1 });

const Customer = mongoose.model('Customer', customerSchema);

export default Customer;
