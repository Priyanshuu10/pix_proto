import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Settings, 
  Users, 
  Plus, 
  Search, 
  Filter, 
  ExternalLink, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  MoreVertical, 
  ChevronRight, 
  Package, 
  Shield, 
  Bell, 
  CreditCard,
  Building,
  ArrowRight,
  X,
  Eye,
  Info
} from 'lucide-react';
import Toast from '../components/Toast';

const ShippingManagement = () => {
  const [activeTab, setActiveTab] = useState('Active Shipments');
  const [showZoneModal, setShowZoneModal] = useState(false);
  const [showTrackingModal, setShowTrackingModal] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const tabs = ['Shipping Zones & Rates', 'Active Shipments', 'Delivery Partners', 'Shipping Settings'];

  const stats = [
    { title: 'Total Shipments', value: '1,248', icon: <Truck size={20} />, color: 'bg-brand-charcoal' },
    { title: 'In Transit', value: '342', icon: <ArrowRight size={20} />, color: 'bg-brand-wine' },
    { title: 'Out for Delivery', value: '56', icon: <MapPin size={20} />, color: 'bg-blue-500' },
    { title: 'Delivered Today', value: '128', icon: <CheckCircle size={20} />, color: 'bg-green-500' },
    { title: 'Exceptions', value: '12', icon: <AlertCircle size={20} />, color: 'bg-red-500' },
  ];

  const shipments = [
    { id: '#SR-00123', customer: 'Sophia Loren', trackingId: 'DEL98234127', partner: 'Delhivery', partnerLogo: 'DH', origin: 'Mumbai', destination: 'Bangalore', status: 'In Transit', dispatchDate: 'May 10, 2026', expectedDelivery: 'May 14, 2026' },
    { id: '#SR-00124', customer: 'James Vane', trackingId: 'SR8234128', partner: 'Shiprocket', partnerLogo: 'SR', origin: 'Mumbai', destination: 'Delhi', status: 'Out for Delivery', dispatchDate: 'May 11, 2026', expectedDelivery: 'May 13, 2026' },
    { id: '#SR-00125', customer: 'Ishani Patel', trackingId: 'BD98234129', partner: 'Blue Dart', partnerLogo: 'BD', origin: 'Mumbai', destination: 'Ahmedabad', status: 'Delivered', dispatchDate: 'May 09, 2026', expectedDelivery: 'May 12, 2026' },
    { id: '#SR-00126', customer: 'Aarav Sharma', trackingId: 'EK98234130', partner: 'Ekart', partnerLogo: 'EK', origin: 'Mumbai', destination: 'Kolkata', status: 'Failed Delivery', dispatchDate: 'May 08, 2026', expectedDelivery: 'May 12, 2026' },
    { id: '#SR-00127', customer: 'Vihaan Reddy', trackingId: 'DT98234131', partner: 'DTDC', partnerLogo: 'DT', origin: 'Mumbai', destination: 'Hyderabad', status: 'RTO Initiated', dispatchDate: 'May 07, 2026', expectedDelivery: 'N/A' },
  ];

  const partners = [
    { name: 'Delhivery', status: 'Connected', api: 'Active', avgDays: '3.2', success: '98.5', logo: 'D' },
    { name: 'Shiprocket', status: 'Connected', api: 'Active', avgDays: '3.5', success: '96.2', logo: 'S' },
    { name: 'Blue Dart', status: 'Not Connected', api: 'Inactive', avgDays: '2.1', success: '99.1', logo: 'B' },
    { name: 'DTDC', status: 'Connected', api: 'Active', avgDays: '4.2', success: '94.8', logo: 'DT' },
    { name: 'Ekart', status: 'Not Connected', api: 'Inactive', avgDays: '3.8', success: '97.4', logo: 'E' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-50 text-green-700 border-green-100';
      case 'In Transit': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Out for Delivery': return 'bg-brand-wine/5 text-brand-wine border-brand-wine/20';
      case 'Failed Delivery':
      case 'RTO Initiated': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-brand-ivory text-gray-700 border-gray-100';
    }
  };

  const SectionTitle = ({ title, actions }) => (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <h3 className="text-sm font-black uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
        <div className="w-1.5 h-4 bg-brand-wine"></div>
        {title}
      </h3>
      <div className="flex gap-3">{actions}</div>
    </div>
  );

  return (
    <div className="p-8 bg-brand-ivory min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Shipping Management</h2>
          <p className="text-gray-500 mt-1">Manage zones, track shipments, and configure delivery partners.</p>
        </div>
        <div className="flex border-b border-gray-100 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab ? 'border-brand-wine text-brand-charcoal bg-white shadow-sm' : 'border-transparent text-gray-400 hover:text-brand-charcoal'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
        {/* TAB 1: Shipping Zones & Rates */}
        {activeTab === 'Shipping Zones & Rates' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-6">
                <div className="luxury-card p-4 flex items-center gap-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Free Shipping Threshold</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-brand-charcoal">₹4,999</span>
                    <button className="text-brand-wine hover:underline text-[10px] font-bold uppercase">Edit</button>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowZoneModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-wine transition-all shadow-xl"
              >
                <Plus size={16} /> Add New Zone
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {['Metro Cities', 'Rest of India', 'Northeast & J&K'].map((zone, idx) => (
                <div key={idx} className="luxury-card p-8 border-t-4 border-t-brand-wine">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="text-lg font-serif font-bold text-brand-charcoal">{zone}</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {idx === 0 ? ['Mumbai', 'Delhi', 'Bangalore', 'Chennai'].map(city => (
                          <span key={city} className="px-2 py-0.5 bg-brand-ivory text-[10px] font-bold uppercase tracking-tighter text-gray-500 border border-gray-100">{city}</span>
                        )) : <span className="px-2 py-0.5 bg-brand-ivory text-[10px] font-bold uppercase tracking-tighter text-gray-500 border border-gray-100">All Other States</span>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-brand-charcoal transition-colors"><MoreVertical size={16} /></button>
                    </div>
                  </div>

                  <table className="w-full text-left border-collapse mb-6">
                    <thead>
                      <tr className="border-b border-gray-50 text-[9px] uppercase tracking-widest text-gray-400 font-black">
                        <th className="py-3">Rate Name</th>
                        <th className="py-3">Weight Slab</th>
                        <th className="py-3">Price</th>
                        <th className="py-3 text-right">Days</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs">
                      <tr className="border-b border-gray-50">
                        <td className="py-3 font-bold">Standard Delivery</td>
                        <td className="py-3">0 - 2kg</td>
                        <td className="py-3 font-bold text-brand-wine">₹99</td>
                        <td className="py-3 text-right">3-5 Days</td>
                      </tr>
                      <tr className="border-b border-gray-50">
                        <td className="py-3 font-bold">Express Shipping</td>
                        <td className="py-3">0 - 2kg</td>
                        <td className="py-3 font-bold text-brand-wine">₹249</td>
                        <td className="py-3 text-right">1-2 Days</td>
                      </tr>
                    </tbody>
                  </table>
                  <button className="w-full py-3 border border-dashed border-gray-200 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:border-brand-wine hover:text-brand-wine transition-all">
                    + Add Shipping Rate
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Active Shipments */}
        {activeTab === 'Active Shipments' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="luxury-card p-6 flex flex-col justify-between h-32 hover:translate-y-[-4px] transition-transform">
                  <div className="flex justify-between items-start">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{stat.title}</p>
                    <div className={`p-2 rounded-sm ${stat.color} text-white shadow-lg`}>
                      {stat.icon}
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-brand-charcoal">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="luxury-card p-6 mb-6 flex flex-wrap gap-4 items-center justify-between shadow-sm">
              <div className="flex flex-wrap gap-4 items-center flex-1">
                <div className="relative w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search Order ID or Tracking ID..." 
                    className="pl-10 pr-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine w-full text-xs font-medium"
                  />
                </div>
                <select className="px-4 py-2 bg-brand-ivory border border-gray-100 text-[10px] uppercase font-black tracking-widest text-gray-600 focus:border-brand-wine outline-none">
                  <option>Partner: All</option>
                  <option>Delhivery</option>
                  <option>Shiprocket</option>
                  <option>Blue Dart</option>
                </select>
                <select className="px-4 py-2 bg-brand-ivory border border-gray-100 text-[10px] uppercase font-black tracking-widest text-gray-600 focus:border-brand-wine outline-none">
                  <option>Status: All</option>
                  <option>In Transit</option>
                  <option>Out for Delivery</option>
                  <option>Delivered</option>
                </select>
              </div>
              <button className="p-2 border border-gray-100 hover:border-black transition-all text-gray-400 hover:text-brand-charcoal">
                <Filter size={18} />
              </button>
            </div>

            <div className="luxury-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 font-black">
                      <th className="py-4 px-6">Shipment Info</th>
                      <th className="py-4 px-4">Courier</th>
                      <th className="py-4 px-4">Route</th>
                      <th className="py-4 px-4">Timeline</th>
                      <th className="py-4 px-4">Status</th>
                      <th className="py-4 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shipments.map((shipment) => (
                      <tr key={shipment.trackingId} className="border-b border-gray-50 hover:bg-brand-ivory/50 transition-colors">
                        <td className="py-4 px-6">
                          <p className="text-xs font-bold text-brand-charcoal">{shipment.id}</p>
                          <p className="text-[10px] text-gray-400 font-mono tracking-tighter uppercase">{shipment.trackingId}</p>
                          <p className="text-[10px] text-brand-wine font-bold mt-1 uppercase">{shipment.customer}</p>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gray-100 flex items-center justify-center font-black text-[10px] text-gray-400 border border-gray-100">
                              {shipment.partnerLogo}
                            </div>
                            <span className="text-xs font-bold text-gray-700">{shipment.partner}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-brand-charcoal uppercase">{shipment.origin}</span>
                            <ChevronRight size={10} className="text-gray-300" />
                            <span className="text-[10px] font-bold text-brand-charcoal uppercase">{shipment.destination}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <p className="text-[9px] text-gray-400 uppercase tracking-widest">Dispatched: {shipment.dispatchDate}</p>
                          <p className="text-[9px] text-brand-charcoal font-bold uppercase tracking-widest">ETA: {shipment.expectedDelivery}</p>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(shipment.status)}`}>
                            {shipment.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => setShowTrackingModal(true)} className="p-2 text-gray-400 hover:text-brand-charcoal hover:bg-gray-100 transition-all">
                              <Eye size={16} />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-brand-wine hover:bg-gray-100 transition-all">
                              <Bell size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Delivery Partners */}
        {activeTab === 'Delivery Partners' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {partners.map((partner, idx) => (
                <div key={idx} className="luxury-card p-8 group hover:border-black transition-all">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-16 h-16 bg-brand-ivory border border-gray-100 flex items-center justify-center font-serif font-black text-3xl text-gray-200 group-hover:text-brand-wine transition-colors">
                      {partner.logo}
                    </div>
                    <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest border ${
                      partner.status === 'Connected' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-brand-ivory text-gray-400 border-gray-100'
                    }`}>
                      {partner.status}
                    </span>
                  </div>
                  
                  <h4 className="text-xl font-serif font-bold text-brand-charcoal mb-1">{partner.name}</h4>
                  <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black mb-8">Service Type: Domestic Express</p>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-brand-ivory p-4">
                      <p className="text-[9px] font-bold text-gray-400 uppercase mb-1">Avg Delivery</p>
                      <p className="text-sm font-black text-brand-charcoal">{partner.avgDays} Days</p>
                    </div>
                    <div className="bg-brand-ivory p-4">
                      <p className="text-[9px] font-bold text-gray-400 uppercase mb-1">Success Rate</p>
                      <p className="text-sm font-black text-brand-charcoal">{partner.success}%</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button 
                      onClick={() => setShowPartnerModal(true)}
                      className="flex-1 py-3 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-lg"
                    >
                      {partner.status === 'Connected' ? 'Configure' : 'Connect Partner'}
                    </button>
                    {partner.status === 'Connected' && (
                      <button className="p-3 border border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-500 transition-all">
                        <XCircle size={18} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="luxury-card p-10">
              <SectionTitle title="Carrier Rate Comparison" actions={<button className="text-brand-wine text-[10px] font-black uppercase tracking-widest hover:underline">Download full rate card</button>} />
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black">
                      <th className="py-4">Weight Slab</th>
                      <th className="py-4">Delhivery</th>
                      <th className="py-4">Shiprocket</th>
                      <th className="py-4">Blue Dart</th>
                      <th className="py-4">DTDC</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-bold">
                    <tr className="border-b border-gray-50">
                      <td className="py-4 text-brand-charcoal">0 - 500g</td>
                      <td className="py-4 text-gray-600">₹45.00</td>
                      <td className="py-4 text-gray-600">₹42.00</td>
                      <td className="py-4 text-brand-wine font-black">₹65.00</td>
                      <td className="py-4 text-gray-600">₹48.00</td>
                    </tr>
                    <tr className="border-b border-gray-50">
                      <td className="py-4 text-brand-charcoal">500g - 1kg</td>
                      <td className="py-4 text-gray-600">₹72.00</td>
                      <td className="py-4 text-gray-600">₹68.00</td>
                      <td className="py-4 text-brand-wine font-black">₹95.00</td>
                      <td className="py-4 text-gray-600">₹75.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Shipping Settings */}
        {activeTab === 'Shipping Settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-10">
              <div className="luxury-card p-8">
                <SectionTitle title="Default Pickup Address" />
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="col-span-2">
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Warehouse Name</label>
                      <input type="text" defaultValue="Main Mumbai Fulfillment Center" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Street Address</label>
                      <input type="text" defaultValue="12th Floor, Oberoi Splendor, JVLR" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">City</label>
                      <input type="text" defaultValue="Mumbai" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Pincode</label>
                      <input type="text" defaultValue="400060" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                    </div>
                  </div>
                  <button className="px-8 py-3 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-lg">Save Address</button>
                </div>
              </div>

              <div className="luxury-card p-8">
                <SectionTitle title="Packaging Configuration" />
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Length (cm)</label>
                    <input type="number" defaultValue="30" className="w-full px-3 py-2 bg-brand-ivory border border-gray-100 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Width (cm)</label>
                    <input type="number" defaultValue="20" className="w-full px-3 py-2 bg-brand-ivory border border-gray-100 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">Height (cm)</label>
                    <input type="number" defaultValue="10" className="w-full px-3 py-2 bg-brand-ivory border border-gray-100 text-xs" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-brand-ivory rounded-sm">
                  <div className="flex items-center gap-3">
                    <Package className="text-brand-wine" size={20} />
                    <span className="text-xs font-bold text-brand-charcoal uppercase tracking-widest">Weight-based calculation</span>
                  </div>
                  <div className="w-12 h-6 bg-brand-wine rounded-full relative shadow-inner">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <div className="luxury-card p-8">
                <SectionTitle title="Fulfillment Logic" />
                <div className="space-y-6">
                  <label className="flex items-center justify-between p-4 bg-brand-ivory rounded-sm cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <Shield className="text-brand-wine" size={20} />
                      <div>
                        <p className="text-xs font-black text-brand-charcoal uppercase tracking-widest">Auto-Assign Courier</p>
                        <p className="text-[9px] text-gray-400 uppercase font-medium">Select fastest/cheapest automatically</p>
                      </div>
                    </div>
                    <div className="w-12 h-6 bg-gray-200 rounded-full relative group-hover:bg-gray-300 transition-colors">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </label>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">COD Surcharge (₹)</label>
                      <input type="number" defaultValue="50" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-black" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Insurance (%)</label>
                      <input type="number" defaultValue="0.5" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-black" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="luxury-card p-8">
                <SectionTitle title="Return & RTO Settings" />
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                    <span className="text-xs font-black text-brand-charcoal uppercase tracking-widest">Auto-Accept Returns</span>
                    <div className="w-10 h-5 bg-brand-wine rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Return Warehouse Pincode</label>
                    <input type="text" defaultValue="400060" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-black" />
                  </div>
                  <p className="text-[10px] text-gray-400 italic leading-relaxed">Returns will be redirected to this location. RTO shipments will be auto-restocked once verified by the warehouse team.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showTrackingModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/60 backdrop-blur-sm px-4">
          <div className="bg-white p-10 max-w-2xl w-full animate-in zoom-in-95 duration-200 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-wine"></div>
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="text-2xl font-serif font-black text-brand-charcoal uppercase tracking-tighter">Shipment Tracking</h3>
                <p className="text-xs text-gray-400 mt-1 font-mono">TRACKING ID: DEL98234127 | CARRIER: DELHIVERY</p>
              </div>
              <button onClick={() => setShowTrackingModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all text-gray-400 hover:text-brand-charcoal">
                <X size={20} />
              </button>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-[45px] top-4 bottom-4 w-1 bg-brand-ivory"></div>
              <div className="space-y-12">
                {[
                  { time: 'May 12, 10:30 AM', status: 'Out for Delivery', location: 'Worli Hub, Mumbai', done: true },
                  { time: 'May 11, 09:15 PM', status: 'Reached Hub', location: 'Navi Mumbai Warehouse', done: true },
                  { time: 'May 11, 11:00 AM', status: 'In Transit', location: 'Pune Sorting Center', done: true },
                  { time: 'May 10, 02:45 PM', status: 'Picked Up', location: 'Saurene Fulfillment Center', done: true },
                ].map((step, idx) => (
                  <div key={idx} className="relative flex gap-10">
                    <div className={`w-4 h-4 rounded-full border-4 border-white shadow-md z-10 mt-1 transition-all duration-700 ${step.done ? 'bg-brand-wine ring-4 ring-brand-wine/20' : 'bg-gray-200'}`}></div>
                    <div>
                      <p className="text-sm font-black text-brand-charcoal uppercase tracking-widest mb-1">{step.status}</p>
                      <p className="text-[10px] text-gray-400 font-black uppercase mb-1">{step.location}</p>
                      <p className="text-[10px] text-gray-500 font-mono italic">{step.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={() => setShowTrackingModal(false)} className="w-full py-4 mt-12 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-wine transition-colors">Close Tracking</button>
          </div>
        </div>
      )}

      {showPartnerModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/60 backdrop-blur-sm px-4">
          <div className="bg-white p-10 max-w-md w-full animate-in zoom-in-95 duration-200 shadow-2xl relative">
            <SectionTitle title="Configure Partner API" />
            <div className="space-y-6 mb-10">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">API Key / Merchant ID</label>
                <input type="text" placeholder="Enter API Key" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">API Secret / Auth Token</label>
                <input type="password" placeholder="••••••••••••" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 flex items-center gap-3">
                <Info size={18} className="text-blue-500 shrink-0" />
                <p className="text-[10px] text-blue-700 font-bold uppercase leading-relaxed">Ensure you are using production keys for live order fulfillment.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setShowPartnerModal(false)} className="flex-1 py-3 border border-gray-200 text-[10px] font-black uppercase tracking-widest hover:border-black transition-colors">Cancel</button>
              <button className="flex-1 py-3 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-lg">Save & Connect</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShippingManagement;
