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

const colorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: {
      type: String,
      required: true,
      trim: true,
      match: [/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/, 'Color hex must be a valid hex code'],
    },
  },
  { _id: false }
);

const imageSchema = new Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: 2,
      maxlength: 150,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
      maxlength: 5000,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    subCategory: {
      type: String,
      trim: true,
      maxlength: 80,
      default: '',
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) => [...new Set((tags || []).map((t) => t.trim()).filter(Boolean))],
    },
    // Lifecycle status the admin controls directly. "Out of stock" is a
    // *derived* read-only state (see stockState below), not a status the
    // admin sets — running out of stock shouldn't silently unpublish
    // a product the admin marked active.
    status: {
      type: String,
      enum: ['draft', 'active', 'archived'],
      default: 'draft',
    },

    pricing: {
      originalPrice: {
        type: Number,
        required: [true, 'Original price is required'],
        min: [0, 'Original price cannot be negative'],
      },
      discountedPrice: {
        type: Number,
        min: [0, 'Discounted price cannot be negative'],
        validate: {
          validator: function validateDiscount(value) {
            if (value === undefined || value === null) return true;
            return value <= this.pricing.originalPrice;
          },
          message: 'Discounted price cannot exceed original price',
        },
      },
      taxRate: {
        type: Number,
        enum: [0, 5, 12, 18, 28],
        default: 18,
      },
      gstIncluded: {
        type: Boolean,
        default: true,
      },
    },

    inventory: {
      sku: {
        type: String,
        required: [true, 'SKU is required'],
        trim: true,
        uppercase: true,
        unique: true,
      },
      stock: {
        type: Number,
        required: true,
        min: [0, 'Stock cannot be negative'],
        default: 0,
      },
      lowStockThreshold: {
        type: Number,
        min: [0, 'Low stock threshold cannot be negative'],
        default: 10,
      },
    },
    // Derived from inventory.stock vs inventory.lowStockThreshold on every
    // save. Stored (not virtual-only) so it can be indexed and filtered
    // via ?stockState= without an in-memory computation over every row.
    stockState: {
      type: String,
      enum: ['in_stock', 'low_stock', 'out_of_stock'],
      default: 'in_stock',
    },

    variants: {
      sizes: {
        type: [String],
        default: [],
      },
      colors: {
        type: [colorSchema],
        default: [],
      },
    },

    shipping: {
      weightGrams: { type: Number, min: 0, default: null },
      lengthCm: { type: Number, min: 0, default: null },
      widthCm: { type: Number, min: 0, default: null },
      heightCm: { type: Number, min: 0, default: null },
      isFragile: { type: Boolean, default: false },
    },

    seo: {
      metaTitle: { type: String, trim: true, maxlength: 70, default: '' },
      metaDescription: { type: String, trim: true, maxlength: 160, default: '' },
      slug: { type: String, trim: true, lowercase: true, unique: true, sparse: true },
    },

    images: {
      type: [imageSchema],
      default: [],
      validate: {
        validator: (imgs) => imgs.length <= 6,
        message: 'A product cannot have more than 6 images',
      },
    },

    // Soft delete: DELETE /products/:id removes the product from every
    // customer-facing and default admin listing without destroying sales
    // history that Orders (Phase 5) will reference by product id.
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

productSchema.pre('validate', function generateSlug(next) {
  if (!this.seo) this.seo = {};
  if (!this.seo.slug && this.name) {
    this.seo.slug = slugify(this.name);
  } else if (this.seo.slug) {
    this.seo.slug = slugify(this.seo.slug);
  }
  next();
});

productSchema.pre('validate', function deriveStockState(next) {
  const { stock = 0, lowStockThreshold = 10 } = this.inventory || {};
  if (stock <= 0) {
    this.stockState = 'out_of_stock';
  } else if (stock <= lowStockThreshold) {
    this.stockState = 'low_stock';
  } else {
    this.stockState = 'in_stock';
  }
  next();
});

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, status: 1, isDeleted: 1 });
productSchema.index({ stockState: 1 });
productSchema.index({ createdAt: -1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
