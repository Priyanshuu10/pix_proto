import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Copy, 
  Edit2, 
  Trash2, 
  MoreVertical, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Ticket,
  Percent,
  TrendingDown,
  Gift,
  Truck,
  Layers
} from 'lucide-react';

const dummyCoupons = [
  { id: 1, code: 'WELCOME10', name: 'Welcome Discount', type: 'Percentage', value: '10%', minOrder: 1000, usage: 45, limit: 100, expiry: 'May 30, 2026', status: 'Active' },
  { id: 2, code: 'SAURENEFLAT', name: 'Flat Off Sale', type: 'Flat Amount', value: '₹500', minOrder: 5000, usage: 120, limit: 200, expiry: 'Jun 15, 2026', status: 'Active' },
  { id: 3, code: 'FREESHIP24', name: 'Free Shipping Promo', type: 'Free Shipping', value: '₹0', minOrder: 2000, usage: 89, limit: 100, expiry: 'May 10, 2026', status: 'Expired' },
  { id: 4, code: 'BOGO2026', name: 'Buy 1 Get 1', type: 'Buy X Get Y', value: 'BOGO', minOrder: 0, usage: 12, limit: 50, expiry: 'Jun 01, 2026', status: 'Scheduled' },
  { id: 5, code: 'VVIP25', name: 'Exclusive VVIP', type: 'Percentage', value: '25%', minOrder: 15000, usage: 8, limit: 10, expiry: 'Jul 20, 2026', status: 'Active' },
  { id: 6, code: 'OFFER50', name: 'Flash Sale 50', type: 'Percentage', value: '50%', minOrder: 3000, usage: 50, limit: 50, expiry: 'May 12, 2026', status: 'Expired' },
  { id: 7, code: 'SUMMER24', name: 'Summer Collection', type: 'Flat Amount', value: '₹300', minOrder: 2500, usage: 0, limit: 500, expiry: 'Aug 30, 2026', status: 'Disabled' },
  { id: 8, code: 'FIRSTORDER', name: 'First Time Buyer', type: 'Percentage', value: '15%', minOrder: 500, usage: 342, limit: 1000, expiry: 'Dec 31, 2026', status: 'Active' },
];

const CouponList = ({ onCreateNew, onEdit }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    { title: 'Total Coupons', value: 24, icon: <Ticket size={18} />, color: 'bg-brand-charcoal' },
    { title: 'Active Coupons', value: 14, icon: <CheckCircle size={18} />, color: 'bg-green-500' },
    { title: 'Expired Coupons', value: 8, icon: <XCircle size={18} />, color: 'bg-red-500' },
    { title: 'Total Discount Given', value: '₹2,45,800', icon: <TrendingDown size={18} />, color: 'bg-brand-wine' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-50 text-green-700 border-green-100';
      case 'Expired': return 'bg-red-50 text-red-700 border-red-100';
      case 'Scheduled': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Disabled': return 'bg-brand-ivory text-gray-500 border-gray-100';
      default: return 'bg-brand-ivory text-gray-700 border-gray-100';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Percentage': return <Percent size={14} />;
      case 'Flat Amount': return <Gift size={14} />;
      case 'Free Shipping': return <Truck size={14} />;
      case 'Buy X Get Y': return <Layers size={14} />;
      default: return <Ticket size={14} />;
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Coupon code copied!');
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Coupons & Discounts</h2>
          <p className="text-gray-500 mt-1">Manage promotional offers and automated discount rules.</p>
        </div>
        <button 
          onClick={onCreateNew}
          className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white hover:bg-brand-wine transition-all text-xs font-bold uppercase tracking-widest shadow-xl"
        >
          <Plus size={16} /> Create New Coupon
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, idx) => (
          <div key={idx} className="luxury-card p-6 flex items-center gap-4">
            <div className={`w-12 h-12 ${stat.color} text-white flex items-center justify-center rounded-sm shadow-lg`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-brand-charcoal">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Tabs */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-6">
        <div className="flex border-b border-gray-100 overflow-x-auto scrollbar-hide w-full md:w-auto">
          {['All', 'Active', 'Scheduled', 'Expired', 'Disabled'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab ? 'border-brand-wine text-brand-charcoal' : 'border-transparent text-gray-400 hover:text-brand-charcoal'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search by code or name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine w-full text-xs"
          />
        </div>
      </div>

      {/* Table */}
      <div className="luxury-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500">
              <th className="py-4 px-6 font-semibold">Coupon Code</th>
              <th className="py-4 px-4 font-semibold">Promotion Details</th>
              <th className="py-4 px-4 font-semibold">Discount</th>
              <th className="py-4 px-4 font-semibold">Usage</th>
              <th className="py-4 px-4 font-semibold">Validity</th>
              <th className="py-4 px-4 font-semibold">Status</th>
              <th className="py-4 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyCoupons.map((coupon) => (
              <tr key={coupon.id} className="border-b border-gray-50 hover:bg-brand-ivory/50 transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2 group/code">
                    <span className="font-mono font-black text-sm text-brand-charcoal uppercase tracking-wider">{coupon.code}</span>
                    <button 
                      onClick={() => copyToClipboard(coupon.code)}
                      className="text-gray-300 hover:text-brand-wine opacity-0 group-hover/code:opacity-100 transition-all"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <p className="text-xs font-bold text-brand-charcoal">{coupon.name}</p>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tighter">Min Order: ₹{coupon.minOrder.toLocaleString()}</p>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 bg-brand-ivory text-brand-wine">{getTypeIcon(coupon.type)}</span>
                    <div>
                      <p className="text-xs font-black text-brand-charcoal">{coupon.value}</p>
                      <p className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">{coupon.type}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 w-40">
                  <div className="flex justify-between text-[8px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    <span>{coupon.usage}/{coupon.limit} Used</span>
                    <span>{Math.round((coupon.usage / coupon.limit) * 100)}%</span>
                  </div>
                  <div className="w-full h-1 bg-gray-100 overflow-hidden">
                    <div 
                      className="h-full bg-brand-wine transition-all duration-500"
                      style={{ width: `${(coupon.usage / coupon.limit) * 100}%` }}
                    ></div>
                  </div>
                </td>
                <td className="py-4 px-4 text-[10px] text-gray-600 font-bold uppercase tracking-widest">
                  {coupon.expiry}
                </td>
                <td className="py-4 px-4">
                  <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest border ${getStatusStyle(coupon.status)}`}>
                    {coupon.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex justify-end gap-1">
                    <button 
                      onClick={() => onEdit(coupon)}
                      className="p-2 text-gray-400 hover:text-brand-charcoal hover:bg-gray-100 transition-all"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-brand-wine hover:bg-gray-100 transition-all">
                      <Copy size={16} />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CouponList;
