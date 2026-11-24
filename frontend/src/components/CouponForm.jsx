import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Sparkles, 
  Info, 
  Eye, 
  Calendar, 
  CheckCircle,
  HelpCircle,
  Ticket
} from 'lucide-react';

const CouponForm = ({ coupon, onBack, onSave }) => {
  const [formData, setFormData] = useState(coupon || {
    code: '',
    name: '',
    description: '',
    type: 'Percentage',
    value: '',
    maxDiscount: '',
    minOrder: '',
    minItems: '',
    totalLimit: '',
    customerLimit: '1',
    startDate: '',
    endDate: '',
    isActive: true,
    categories: [],
    excludeSale: false,
    firstTimeOnly: false,
    noExpiry: false,
    buyX: '',
    getY: ''
  });

  const categories = ['Tops', 'Bottoms', 'Dresses', 'Accessories', 'Footwear', 'Outerwear'];

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData({ ...formData, code: result });
  };

  const handleCategoryToggle = (cat) => {
    const newCats = formData.categories.includes(cat)
      ? formData.categories.filter(c => c !== cat)
      : [...formData.categories, cat];
    setFormData({ ...formData, categories: newCats });
  };

  const SectionTitle = ({ title, subtitle }) => (
    <div className="mb-6 border-b border-gray-50 pb-4">
      <h3 className="text-sm font-black uppercase tracking-widest text-brand-charcoal">{title}</h3>
      {subtitle && <p className="text-[10px] text-gray-400 mt-1 uppercase font-medium">{subtitle}</p>}
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 border border-gray-100 hover:border-black transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h2 className="text-3xl font-serif font-bold text-brand-charcoal">
              {coupon ? 'Edit Coupon' : 'Create New Coupon'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">Configure discount rules and usage restrictions.</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 border border-gray-200 text-xs font-bold uppercase tracking-widest hover:border-black transition-all">
            Save as Draft
          </button>
          <button 
            onClick={() => onSave(formData)}
            className="px-6 py-3 bg-brand-charcoal text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-wine transition-all shadow-xl"
          >
            Publish Coupon
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        {/* Main Form (2/3) */}
        <div className="xl:col-span-2 space-y-10">
          {/* Basic Settings */}
          <div className="luxury-card p-8">
            <SectionTitle title="Basic Settings" subtitle="Identification and internal reference" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Coupon Name (Internal)</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                  placeholder="e.g. Summer Flash Sale 2026"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Coupon Code</label>
                <div className="flex">
                  <input 
                    type="text" 
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="flex-1 px-4 py-3 bg-brand-ivory border border-r-0 border-gray-100 focus:outline-none focus:border-brand-wine text-sm font-mono font-bold uppercase"
                    placeholder="SUMMER20"
                  />
                  <button 
                    onClick={generateCode}
                    className="px-4 bg-brand-ivory border border-l-0 border-gray-100 text-brand-wine hover:text-brand-charcoal transition-colors"
                  >
                    <Sparkles size={16} />
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Public Description</label>
                <input 
                  type="text" 
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                  placeholder="e.g. Get 20% off on all summer essentials"
                />
              </div>
            </div>
          </div>

          {/* Discount Configuration */}
          <div className="luxury-card p-8">
            <SectionTitle title="Discount Configuration" subtitle="Define the value and type of discount" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Discount Type</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Percentage', 'Flat Amount', 'Free Shipping', 'Buy X Get Y'].map(type => (
                    <label key={type} className={`flex flex-col items-center justify-center p-4 border cursor-pointer transition-all ${
                      formData.type === type ? 'border-black bg-brand-charcoal text-white shadow-lg' : 'border-gray-100 text-gray-400 hover:border-gray-300'
                    }`}>
                      <input 
                        type="radio" 
                        name="type" 
                        className="hidden" 
                        checked={formData.type === type}
                        onChange={() => setFormData({ ...formData, type })}
                      />
                      <span className="text-[10px] font-black uppercase tracking-widest text-center">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formData.type !== 'Free Shipping' && formData.type !== 'Buy X Get Y' && (
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Discount Value ({formData.type === 'Percentage' ? '%' : '₹'})</label>
                  <input 
                    type="number" 
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm font-bold"
                  />
                </div>
              )}

              {formData.type === 'Percentage' && (
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Maximum Discount Cap (₹)</label>
                  <input 
                    type="number" 
                    value={formData.maxDiscount}
                    onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                    className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                    placeholder="Unlimited if blank"
                  />
                </div>
              )}

              {formData.type === 'Buy X Get Y' && (
                <>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Customer Buys (Qty X)</label>
                    <input 
                      type="number" 
                      value={formData.buyX}
                      onChange={(e) => setFormData({ ...formData, buyX: e.target.value })}
                      className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Customer Gets (Qty Y Free)</label>
                    <input 
                      type="number" 
                      value={formData.getY}
                      onChange={(e) => setFormData({ ...formData, getY: e.target.value })}
                      className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Usage Restrictions */}
          <div className="luxury-card p-8">
            <SectionTitle title="Usage Restrictions" subtitle="Eligibility criteria for the coupon" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Minimum Order Amount (₹)</label>
                <input 
                  type="number" 
                  value={formData.minOrder}
                  onChange={(e) => setFormData({ ...formData, minOrder: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Minimum Quantity of Items</label>
                <input 
                  type="number" 
                  value={formData.minItems}
                  onChange={(e) => setFormData({ ...formData, minItems: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Applicable Categories</label>
              <div className="flex flex-wrap gap-3">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryToggle(cat)}
                    className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all border ${
                      formData.categories.includes(cat) ? 'bg-brand-charcoal text-white border-black' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative w-10 h-5 bg-gray-200 rounded-full transition-colors group-has-[:checked]:bg-brand-wine">
                  <input 
                    type="checkbox" 
                    className="peer hidden" 
                    checked={formData.excludeSale}
                    onChange={(e) => setFormData({ ...formData, excludeSale: e.target.checked })}
                  />
                  <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-all peer-checked:left-6"></div>
                </div>
                <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Exclude Sale Items</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative w-10 h-5 bg-gray-200 rounded-full transition-colors group-has-[:checked]:bg-brand-wine">
                  <input 
                    type="checkbox" 
                    className="peer hidden" 
                    checked={formData.firstTimeOnly}
                    onChange={(e) => setFormData({ ...formData, firstTimeOnly: e.target.checked })}
                  />
                  <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-all peer-checked:left-6"></div>
                </div>
                <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">First-time customers only</span>
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar (1/3) */}
        <div className="space-y-8">
          {/* Preview Section */}
          <div className="luxury-card p-8 border-t-4 border-t-black">
            <div className="flex items-center gap-2 mb-8">
              <Eye size={16} className="text-brand-wine" />
              <h3 className="text-sm font-black uppercase tracking-widest text-brand-charcoal">Live Preview</h3>
            </div>
            
            <div className="bg-brand-ivory border-2 border-dashed border-gray-200 p-6 rounded-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-wine/10 -rotate-45 translate-x-8 -translate-y-8"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-2 bg-white rounded-full shadow-sm text-brand-wine">
                    <Ticket size={20} />
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-wine">COUPON REWARD</p>
                    <p className="text-xs font-black text-brand-charcoal uppercase">{formData.name || 'Your Campaign Name'}</p>
                  </div>
                </div>
                
                <div className="bg-white p-4 border border-gray-100 flex items-center justify-between mb-4">
                  <div className="font-mono font-black text-lg tracking-tighter text-brand-charcoal uppercase">
                    {formData.code || 'CODE2026'}
                  </div>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-brand-wine">APPLY</button>
                </div>
                
                <p className="text-[10px] text-gray-500 italic text-center">
                  {formData.description || 'Add a description to show your customers...'}
                </p>
              </div>
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <span className="text-gray-400">Discount Value</span>
                <span className="text-brand-charcoal">
                  {formData.type === 'Percentage' ? `${formData.value || 0}%` : 
                   formData.type === 'Flat Amount' ? `₹${formData.value || 0}` : 
                   formData.type === 'Free Shipping' ? 'FREE' : 'BOGO'}
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                <span className="text-gray-400">Eligibility</span>
                <span className="text-brand-charcoal">Min Order: ₹{formData.minOrder || 0}</span>
              </div>
            </div>
          </div>

          {/* Usage & Validity */}
          <div className="luxury-card p-8">
            <SectionTitle title="Usage & Validity" />
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Total Usage Limit</label>
                <input 
                  type="number" 
                  value={formData.totalLimit}
                  onChange={(e) => setFormData({ ...formData, totalLimit: e.target.value })}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                  placeholder="Unlimited if blank"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Start Date</label>
                  <input 
                    type="datetime-local" 
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-xs"
                  />
                </div>
                {!formData.noExpiry && (
                  <div className="col-span-2">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">End Date</label>
                    <input 
                      type="datetime-local" 
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-xs"
                    />
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-gray-50 space-y-4">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative w-10 h-5 bg-gray-200 rounded-full transition-colors group-has-[:checked]:bg-brand-wine">
                    <input 
                      type="checkbox" 
                      className="peer hidden" 
                      checked={formData.noExpiry}
                      onChange={(e) => setFormData({ ...formData, noExpiry: e.target.checked })}
                    />
                    <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-all peer-checked:left-6"></div>
                  </div>
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Never Expires</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative w-10 h-5 bg-gray-200 rounded-full transition-colors group-has-[:checked]:bg-brand-wine">
                    <input 
                      type="checkbox" 
                      className="peer hidden" 
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    />
                    <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-all peer-checked:left-6"></div>
                  </div>
                  <span className="text-xs font-bold text-gray-600 uppercase tracking-widest">Enable Coupon Immediately</span>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-brand-wine/5 p-6 border border-brand-wine/20 flex gap-4">
            <Info size={20} className="text-brand-wine shrink-0" />
            <p className="text-[10px] text-gray-600 font-medium leading-relaxed uppercase tracking-wider">
              Coupons will be automatically validated at checkout based on these rules. Ensure all mandatory fields are correctly filled before publishing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CouponForm;
