import mongoose from 'mongoose';

const { Schema } = mongoose;

const shippingMethodSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    carrier: { type: String, required: true, trim: true },
    service: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    type: {
      type: String,
      enum: ['flat_rate', 'weight_based', 'price_based', 'free_shipping', 'local_pickup'],
      default: 'flat_rate',
    },
    rateType: {
      type: String,
      enum: ['fixed', 'per_item', 'per_weight', 'percentage'],
      default: 'fixed',
    },
    rate: { type: Number, default: 0, min: 0 },
    minWeightGrams: { type: Number, default: 0, min: 0 },
    maxWeightGrams: { type: Number, default: 0, min: 0 },
    minOrderValue: { type: Number, default: 0, min: 0 },
    maxOrderValue: { type: Number, default: 0, min: 0 },
    zone: { type: String, trim: true, default: '' },
    isActive: { type: Boolean, default: true },
    status: { type: String, enum: ['active', 'disabled', 'draft'], default: 'draft' },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

shippingMethodSchema.index({ name: 1 }, { unique: true });
shippingMethodSchema.index({ status: 1, createdAt: -1 });

const ShippingMethod = mongoose.model('ShippingMethod', shippingMethodSchema);

export default ShippingMethod;
