import mongoose from 'mongoose';

const { Schema } = mongoose;

const couponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    type: { type: String, enum: ['percentage', 'flat_amount', 'free_shipping', 'buy_x_get_y'], default: 'percentage' },
    value: { type: Number, required: true, min: 0, default: 0 },
    maxDiscount: { type: Number, min: 0, default: 0 },
    minOrder: { type: Number, min: 0, default: 0 },
    minItems: { type: Number, min: 0, default: 0 },
    categories: { type: [Schema.Types.ObjectId], ref: 'Category', default: [] },
    excludeSale: { type: Boolean, default: false },
    firstTimeOnly: { type: Boolean, default: false },
    totalLimit: { type: Number, min: 0, default: 0 },
    customerLimit: { type: Number, min: 0, default: 0 },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    isActive: { type: Boolean, default: true },
    status: { type: String, enum: ['active', 'disabled', 'draft'], default: 'draft' },
    buyX: { type: Number, min: 0, default: 0 },
    getY: { type: Number, min: 0, default: 0 },
    usageCount: { type: Number, min: 0, default: 0 },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

couponSchema.index({ status: 1, createdAt: -1 });

const Coupon = mongoose.model('Coupon', couponSchema);

export default Coupon;
