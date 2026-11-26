
import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Upload,
  X,
  Plus,
  Trash2,
  HelpCircle
} from 'lucide-react';

// ==========================================
// REUSABLE COMPONENTS
// IMPORTANT: Keep these OUTSIDE ProductForm
// ==========================================

const FormSection = ({ title, children }) => (
  <div className="luxury-card p-8 mb-8">
    <h3 className="text-lg font-serif font-bold text-brand-charcoal mb-8 border-b border-gray-100 pb-4 uppercase tracking-widest">
      {title}
    </h3>
    <div className="space-y-6">
      {children}
    </div>
  </div>
);

const Label = ({ children, required, help }) => (
  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2 flex items-center gap-1">
    {children}
    {required && <span className="text-red-500">*</span>}
    {help && <HelpCircle size={14} className="text-gray-400 cursor-help" />}
  </label>
);

const Input = ({ name, type = "text", placeholder, error, ...props }) => (
  <div>
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      className={`w-full px-4 py-3 bg-brand-ivory border ${
        error ? 'border-red-500' : 'border-gray-100'
      } focus:outline-none focus:border-brand-wine transition-all text-sm`}
      {...props}
    />
    {error && (
      <p className="text-red-500 text-[10px] mt-1 font-bold uppercase tracking-tighter">
        {error}
      </p>
    )}
  </div>
);

// ==========================================
// PRODUCT FORM
// ==========================================

const ProductForm = ({ product, onBack, onSave }) => {
  const isEdit = !!product;

  const [formData, setFormData] = useState(() => ({
    name: product?.name || '',
    description: product?.description || '',
    category: product?.category || 'Dresses',
    subCategory: product?.sub_category || '',
    tags: product?.tags || [],
    status: product?.status || 'Active',

    originalPrice: product?.original_price ?? 0,
    discountedPrice: product?.discounted_price ?? product?.original_price ?? 0,
    taxRate: product?.tax_rate ?? 18,
    gstIncluded: product?.gst_included ?? true,

    sku: product?.sku || `SAU-${Math.floor(Math.random() * 10000)}`,
    stock: product?.stock ?? 0,
    lowStockThreshold: product?.low_stock_threshold ?? 10,

    sizes: product?.sizes || ['M', 'L'],
    colors: product?.colors || [
      { name: 'Midnight Black', hex: '#000000' }
    ],
    images: product?.images || [],

    weight: product?.weight ?? '',
    length: product?.length ?? '',
    width: product?.width ?? '',
    height: product?.height ?? '',

    isFragile: product?.is_fragile ?? false,
    metaTitle: product?.meta_title || '',
    metaDescription: product?.meta_description || '',
    urlSlug: product?.url_slug || '',
  }));

  const [currentTag, setCurrentTag] = useState('');
  const [errors, setErrors] = useState({});
  const [discountPercent, setDiscountPercent] = useState(0);

  // ==========================================
  // EFFECTS
  // ==========================================

  useEffect(() => {
    if (formData.originalPrice > 0) {
      const discount =
        ((formData.originalPrice - formData.discountedPrice) /
          formData.originalPrice) * 100;

      setDiscountPercent(Math.max(0, Math.round(discount)));
    } else {
      setDiscountPercent(0);
    }

    // Auto-generate URL slug for new products
    if (!isEdit && formData.name) {
      const slug = formData.name
        .toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');

      setFormData(prev => {
        if (prev.urlSlug === slug) return prev;
        return { ...prev, urlSlug: slug };
      });
    }
  }, [
    formData.originalPrice,
    formData.discountedPrice,
    formData.name,
    isEdit
  ]);

  // ==========================================
  // INPUT HANDLERS
  // ==========================================

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && currentTag.trim()) {
      e.preventDefault();

      if (!formData.tags.includes(currentTag.trim())) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, currentTag.trim()]
        }));
      }

      setCurrentTag('');
    }
  };

  const removeTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (formData.images.length + files.length > 6) {
      alert("Maximum 6 images allowed");
      return;
    }

    const newImages = files.map(file => URL.createObjectURL(file));

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));

    e.target.value = '';
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  // ==========================================
  // VALIDATION
  // ==========================================

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (Number(formData.originalPrice) <= 0) {
      newErrors.originalPrice = "Price must be greater than 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e, status) => {
    e.preventDefault();

    if (validate()) {
      onSave({ ...formData, status });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="p-8 max-w-5xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="p-2 border border-gray-100 hover:border-black transition-all group"
          >
            <ArrowLeft
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
          </button>

          <div>
            <h2 className="text-3xl font-serif font-bold text-brand-charcoal">
              {isEdit ? 'Edit Product' : 'Add New Product'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Fill in the details to {isEdit ? 'update' : 'publish'} your product.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>

        {/* Basic Information */}
        <FormSection title="Basic Information">
          <div className="grid grid-cols-1 gap-6">

            <div>
              <Label required>Product Name</Label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Midnight Velvet Suite"
                error={errors.name}
              />
            </div>

            <div>
              <Label required>Description</Label>
              <textarea
                name="description"
                rows="5"
                value={formData.description}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-brand-ivory border ${
                  errors.description ? 'border-red-500' : 'border-gray-100'
                } focus:outline-none focus:border-brand-wine transition-all text-sm`}
                placeholder="Write a compelling description for your product..."
              />
              {errors.description && (
                <p className="text-red-500 text-[10px] mt-1 font-bold uppercase tracking-tighter">
                  {errors.description}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label>Category</Label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine transition-all text-sm"
                >
                  <option>Tops</option>
                  <option>Bottoms</option>
                  <option>Dresses</option>
                  <option>Kurtas</option>
                  <option>Co-ords</option>
                  <option>Accessories</option>
                </select>
              </div>

              <div>
                <Label>Sub-category</Label>
                <Input
                  name="subCategory"
                  value={formData.subCategory}
                  onChange={handleInputChange}
                  placeholder="e.g. Evening Wear"
                />
              </div>
            </div>

            <div>
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2 p-2 bg-brand-ivory border border-gray-100 min-h-[50px] items-center">
                {formData.tags.map(tag => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-brand-wine"
                    >
                      <X size={10} />
                    </button>
                  </span>
                ))}

                <input
                  type="text"
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder="Type tag and press Enter"
                  className="bg-transparent focus:outline-none text-sm flex-1 min-w-[150px] py-1"
                />
              </div>
            </div>

            <div>
              <Label>Status</Label>
              <div className="flex gap-8">
                {['Active', 'Draft'].map(status => (
                  <label
                    key={status}
                    className="flex items-center gap-2 cursor-pointer group"
                  >
                    <div className="relative">
                      <input
                        type="radio"
                        name="status"
                        value={status}
                        checked={formData.status === status}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 border ${
                        formData.status === status
                          ? 'border-brand-wine'
                          : 'border-gray-300'
                      } rounded-full flex items-center justify-center transition-all`}>
                        {formData.status === status && (
                          <div className="w-2.5 h-2.5 bg-brand-wine rounded-full" />
                        )}
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-700">
                      {status}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </FormSection>

        {/* Pricing */}
        <FormSection title="Pricing">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <Label required>Original Price (₹)</Label>
                <Input
                  name="originalPrice"
                  type="number"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  error={errors.originalPrice}
                />
              </div>

              <div>
                <Label>Discounted Price (₹)</Label>
                <Input
                  name="discountedPrice"
                  type="number"
                  value={formData.discountedPrice}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="bg-brand-wine/5 p-6 border border-brand-wine/20 flex flex-col justify-center items-center text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-wine mb-2">
                Discount Summary
              </p>
              <p className="text-4xl font-serif font-bold text-brand-charcoal mb-1">
                {discountPercent}% OFF
              </p>
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
                You are saving ₹{(
                  Number(formData.originalPrice) -
                  Number(formData.discountedPrice)
                ).toLocaleString()} per unit
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-6">
            <div>
              <Label>Tax Rate (%)</Label>
              <select
                name="taxRate"
                value={formData.taxRate}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
              >
                <option value={0}>0% (Tax Exempt)</option>
                <option value={5}>5% (GST)</option>
                <option value={12}>12% (GST)</option>
                <option value={18}>18% (GST)</option>
              </select>
            </div>

            <div className="flex flex-col justify-center">
              <Label>GST Included</Label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    gstIncluded: true
                  }))}
                  className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all ${
                    formData.gstIncluded
                      ? 'bg-brand-charcoal text-white border-black'
                      : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
                  }`}
                >
                  Yes
                </button>

                <button
                  type="button"
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    gstIncluded: false
                  }))}
                  className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border transition-all ${
                    !formData.gstIncluded
                      ? 'bg-brand-charcoal text-white border-black'
                      : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </FormSection>

        {/* Inventory */}
        <FormSection title="Inventory">
          <div className="grid grid-cols-3 gap-6">
            <div>
              <Label>SKU</Label>
              <Input
                name="sku"
                value={formData.sku}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <Label>Stock Quantity</Label>
              <Input
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <Label>Low Stock Threshold</Label>
              <Input
                name="lowStockThreshold"
                type="number"
                value={formData.lowStockThreshold}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </FormSection>

        {/* Variants */}
        <FormSection title="Variants (Sizes & Colors)">
          <div>
            <Label>Available Sizes</Label>
            <div className="flex flex-wrap gap-3">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'].map(size => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    const newSizes = formData.sizes.includes(size)
                      ? formData.sizes.filter(s => s !== size)
                      : [...formData.sizes, size];

                    setFormData(prev => ({
                      ...prev,
                      sizes: newSizes
                    }));
                  }}
                  className={`px-4 py-2 text-xs font-bold border transition-all ${
                    formData.sizes.includes(size)
                      ? 'bg-brand-charcoal text-white border-black'
                      : 'bg-white text-gray-400 border-gray-100 hover:border-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <Label>Colors</Label>
            <div className="space-y-4">
              {formData.colors.map((color, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <input
                    type="color"
                    value={color.hex}
                    onChange={(e) => {
                      const newColors = formData.colors.map((item, i) =>
                        i === idx
                          ? { ...item, hex: e.target.value }
                          : item
                      );

                      setFormData(prev => ({
                        ...prev,
                        colors: newColors
                      }));
                    }}
                    className="w-12 h-12 border-none p-0 cursor-pointer"
                  />

                  <input
                    type="text"
                    value={color.name}
                    placeholder="Color Name"
                    onChange={(e) => {
                      const newColors = formData.colors.map((item, i) =>
                        i === idx
                          ? { ...item, name: e.target.value }
                          : item
                      );

                      setFormData(prev => ({
                        ...prev,
                        colors: newColors
                      }));
                    }}
                    className="flex-1 px-4 py-3 bg-brand-ivory border border-gray-100 text-sm focus:border-brand-wine focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setFormData(prev => ({
                        ...prev,
                        colors: prev.colors.filter((_, i) => i !== idx)
                      }));
                    }}
                    className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() => setFormData(prev => ({
                  ...prev,
                  colors: [
                    ...prev.colors,
                    { name: '', hex: '#000000' }
                  ]
                }))}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-wine hover:text-brand-charcoal transition-colors"
              >
                <Plus size={16} /> Add Another Color
              </button>
            </div>
          </div>
        </FormSection>

        {/* Product Images */}
        <FormSection title="Product Images">
          <div
            className="border-2 border-dashed border-gray-200 p-12 text-center hover:border-brand-wine transition-all group relative cursor-pointer"
            onClick={() => document.getElementById('image-upload').click()}
          >
            <input
              id="image-upload"
              type="file"
              multiple
              className="hidden"
              onChange={handleImageUpload}
              accept="image/*"
            />

            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-brand-ivory rounded-full flex items-center justify-center group-hover:bg-brand-wine/10 transition-all">
                <Upload
                  size={32}
                  className="text-gray-400 group-hover:text-brand-wine transition-all"
                />
              </div>

              <div>
                <p className="text-sm font-bold text-brand-charcoal uppercase tracking-widest">
                  Drag and drop images
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  or click to browse from your computer
                </p>
                <p className="text-[10px] text-gray-400 mt-4 uppercase tracking-tighter">
                  Support: JPG, PNG, WEBP (Max 6 images)
                </p>
              </div>
            </div>
          </div>

          {formData.images.length > 0 && (
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-8">
              {formData.images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-square border border-gray-100 group"
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage(idx);
                      }}
                      className="p-2 bg-white text-red-600 rounded-full hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {idx === 0 && (
                    <div className="absolute top-0 left-0 bg-brand-wine text-white text-[8px] font-black uppercase px-2 py-1 tracking-widest">
                      Primary
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </FormSection>

        {/* Shipping */}
        <FormSection title="Shipping & Dimensions">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <Label>Weight (Grams)</Label>
              <Input
                name="weight"
                type="number"
                value={formData.weight}
                onChange={handleInputChange}
                placeholder="e.g. 500"
              />
            </div>

            <div>
              <Label>Fragile Product</Label>
              <div className="flex items-center h-[50px]">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({
                    ...prev,
                    isFragile: !prev.isFragile
                  }))}
                  className={`relative w-12 h-6 transition-colors duration-200 ease-in-out border rounded-full ${
                    formData.isFragile
                      ? 'bg-brand-wine border-brand-wine'
                      : 'bg-gray-200 border-gray-200'
                  }`}
                >
                  <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ease-in-out ${
                    formData.isFragile ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>

                <span className="ml-3 text-sm font-medium text-gray-700">
                  {formData.isFragile ? 'Yes, handle with care' : 'No'}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-6">
            <div>
              <Label>Length (cm)</Label>
              <Input
                name="length"
                type="number"
                value={formData.length}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <Label>Width (cm)</Label>
              <Input
                name="width"
                type="number"
                value={formData.width}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <Label>Height (cm)</Label>
              <Input
                name="height"
                type="number"
                value={formData.height}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </FormSection>

        {/* SEO */}
        <FormSection title="Search Engine Optimization (SEO)">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <Label>Meta Title</Label>
              <Input
                name="metaTitle"
                value={formData.metaTitle}
                onChange={handleInputChange}
                placeholder="Product title for Google results"
              />
            </div>

            <div>
              <Label>Meta Description</Label>
              <textarea
                name="metaDescription"
                rows="3"
                value={formData.metaDescription}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine transition-all text-sm"
                placeholder="Brief summary for search engines..."
              />
            </div>

            <div>
              <Label>URL Slug</Label>
              <div className="flex">
                <div className="bg-gray-100 px-4 py-3 text-sm text-gray-500 border border-r-0 border-gray-100">
                  saurene.com/p/
                </div>

                <input
                  type="text"
                  name="urlSlug"
                  value={formData.urlSlug}
                  onChange={handleInputChange}
                  className="flex-1 px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine transition-all text-sm"
                />
              </div>
            </div>
          </div>
        </FormSection>

        {/* Form Actions */}
        <div className="flex gap-4 mt-12 pb-20">
          <button
            type="button"
            onClick={(e) => handleSubmit(e, 'Draft')}
            className="flex-1 py-4 border border-black text-xs font-bold uppercase tracking-widest hover:bg-brand-ivory transition-colors"
          >
            Save as Draft
          </button>

          <button
            type="button"
            onClick={(e) => handleSubmit(e, 'Active')}
            className="flex-[2] py-4 bg-brand-charcoal text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-xl"
          >
            {isEdit ? 'Update Product' : 'Publish Product'}
          </button>
        </div>

      </form>
    </div>
  );
};

export default ProductForm;