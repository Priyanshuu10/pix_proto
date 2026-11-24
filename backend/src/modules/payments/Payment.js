import mongoose from 'mongoose';

const { Schema } = mongoose;

const paymentSchema = new Schema(
  {
    transactionId: { type: String, required: true, unique: true, trim: true },
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', default: null },
    customerId: { type: Schema.Types.ObjectId, ref: 'Customer', default: null },
    amount: { type: Number, required: true, min: 0, default: 0 },
    currency: { type: String, default: 'INR' },
    method: { type: String, enum: ['cod', 'card', 'upi', 'netbanking', 'wallet'], default: 'cod' },
    status: { type: String, enum: ['pending', 'paid', 'failed', 'refunded', 'partial_refund'], default: 'pending' },
    gateway: { type: String, trim: true, default: 'manual' },
    refundedAmount: { type: Number, min: 0, default: 0 },
    note: { type: String, trim: true, default: '' },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

paymentSchema.index({ status: 1, createdAt: -1 });
paymentSchema.index({ transactionId: 'text', gateway: 'text' });

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
