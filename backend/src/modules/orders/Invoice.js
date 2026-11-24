import mongoose from 'mongoose';

const { Schema } = mongoose;

const invoiceSchema = new Schema(
  {
    order: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    invoiceNumber: { type: String, required: true, unique: true, trim: true },
    format: { type: String, enum: ['pdf', 'json'], default: 'json' },
    status: { type: String, enum: ['generated', 'pending'], default: 'generated' },
    payload: { type: Object, default: {} },
  },
  { timestamps: true }
);

const Invoice = mongoose.model('Invoice', invoiceSchema);

export default Invoice;
