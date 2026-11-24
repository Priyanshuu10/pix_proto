import mongoose from 'mongoose';

const { Schema } = mongoose;

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      trim: true,
      minlength: 2,
      maxlength: 60,
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
    },
    // Categories are scoped by type so the same collection can later back
    // CMS/content categories etc. without a schema migration. Product
    // Management only ever queries type: 'product'.
    type: {
      type: String,
      enum: ['product'],
      default: 'product',
    },
    description: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    image: {
      url: { type: String, default: null },
      publicId: { type: String, default: null },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

categorySchema.pre('validate', function generateSlug(next) {
  if (!this.slug && this.name) {
    this.slug = slugify(this.name);
  } else if (this.slug) {
    this.slug = slugify(this.slug);
  }
  next();
});

categorySchema.index({ type: 1, isActive: 1, sortOrder: 1 });

const Category = mongoose.model('Category', categorySchema);

export default Category;
