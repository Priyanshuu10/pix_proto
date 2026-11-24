import mongoose from 'mongoose';

const { Schema } = mongoose;

const pageSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    description: { type: String, trim: true, default: '' },
    content: { type: String, trim: true, default: '' },
    pageType: { type: String, enum: ['page', 'block', 'banner', 'section'], default: 'page' },
    status: { type: String, enum: ['published', 'draft', 'archived'], default: 'draft' },
    isHomePage: { type: Boolean, default: false },
    metaTitle: { type: String, trim: true, default: '' },
    metaDescription: { type: String, trim: true, default: '' },
    seoKeywords: { type: [String], default: [] },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

pageSchema.index({ slug: 1 }, { unique: true });
pageSchema.index({ status: 1, pageType: 1, createdAt: -1 });

const Page = mongoose.model('Page', pageSchema);

export default Page;
