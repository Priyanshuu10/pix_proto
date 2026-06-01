import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Printer, 
  XCircle, 
  ExternalLink, 
  MapPin, 
  User, 
  Mail, 
  Phone,
  Package,
  Truck,
  CreditCard,
  AlertCircle,
  Plus
} from 'lucide-react';

const OrderDetail = ({ order, onBack, onUpdateStatus, onSendTracking }) => {
  const [status, setStatus] = useState(order.orderStatus);
  const [trackingId, setTrackingId] = useState('TRK98234127');
  const [note, setNote] = useState('');
  const [internalNotes, setInternalNotes] = useState([
    { id: 1, text: 'Customer requested eco-friendly packaging.', admin: 'Alex', date: 'May 11, 2026, 10:30 AM' },
    { id: 2, text: 'Payment verified via HDFC gateway.', admin: 'System', date: 'May 10, 2026, 02:15 PM' }
  ]);

  const timelineSteps = [
    { label: 'Placed', date: 'May 10, 2026, 02:10 PM', completed: true },
    { label: 'Confirmed', date: 'May 10, 2026, 04:30 PM', completed: true },
    { label: 'Processing', date: 'May 11, 2026, 09:15 AM', completed: true },
    { label: 'Shipped', date: 'May 12, 2026, 11:00 AM', completed: status === 'Shipped' || status === 'Delivered' },
    { label: 'Delivered', date: 'Pending', completed: status === 'Delivered' },
  ];

  const orderItems = [
    { id: 1, name: 'Silk Evening Gown', variant: 'Size: M, Color: Midnight Blue', qty: 1, price: 42500, total: 42500, img: 'https://via.placeholder.com/60' },
    { id: 2, name: 'Silk Scarf', variant: 'Size: Free, Color: Gold', qty: 1, price: 4500, total: 4500, img: 'https://via.placeholder.com/60' },
  ];

  const handleAddNote = () => {
    if (!note.trim()) return;
    const newNote = {
      id: Date.now(),
      text: note,
      admin: 'Alexander Pierce',
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
    };
    setInternalNotes([newNote, ...internalNotes]);
    setNote('');
  };

  const SectionCard = ({ title, icon, children, action }) => (
    <div className="luxury-card p-6 h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-2">
          {icon && <div className="text-brand-wine">{icon}</div>}
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-charcoal">{title}</h3>
        </div>
        {action}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 border border-gray-100 hover:border-black transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-serif font-bold text-brand-charcoal">{order.id}</h2>
              <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest border ${
                status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-100' : 
                status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-100' :
                'bg-brand-wine/5 text-brand-wine border-brand-wine/20'
              }`}>
                {status}
              </span>
            </div>
            <p className="text-gray-500 text-sm mt-1">Order placed on {order.date} at 02:10 PM</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 border border-gray-100 hover:border-black transition-all text-xs font-bold uppercase tracking-widest">
            <Printer size={16} /> Print Invoice
          </button>
          <button className="flex items-center gap-2 px-6 py-3 border border-red-100 text-red-600 hover:bg-red-600 hover:text-white transition-all text-xs font-bold uppercase tracking-widest">
            <XCircle size={16} /> Cancel Order
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="luxury-card p-8 mb-8 overflow-x-auto">
        <div className="min-w-[600px] flex justify-between relative">
          <div className="absolute top-5 left-0 w-full h-[2px] bg-gray-100 z-0"></div>
          {timelineSteps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center px-2">
              <div className={`w-10 h-10 rounded-full border-4 border-white shadow-sm flex items-center justify-center mb-3 transition-all ${
                step.completed ? 'bg-brand-wine text-white' : 'bg-gray-100 text-gray-400'
              }`}>
                <CheckCircle size={20} />
              </div>
              <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${step.completed ? 'text-brand-charcoal' : 'text-gray-400'}`}>
                {step.label}
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-tighter">{step.date}</p>
            </div>
          ))}
          <div 
            className="absolute top-5 left-0 h-[2px] bg-brand-wine z-0 transition-all duration-1000"
            style={{ width: `${(timelineSteps.filter(s => s.completed).length - 1) / (timelineSteps.length - 1) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2/3) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Order Items */}
          <SectionCard title="Order Items" icon={<Package size={18} />}>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                    <th className="py-4 font-semibold">Product</th>
                    <th className="py-4 font-semibold text-center">Qty</th>
                    <th className="py-4 font-semibold text-right">Unit Price</th>
                    <th className="py-4 font-semibold text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orderItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-50 last:border-0">
                      <td className="py-4">
                        <div className="flex items-center gap-4">
                          <img src={item.img} alt={item.name} className="w-12 h-12 bg-brand-ivory border border-gray-100 object-cover" />
                          <div>
                            <p className="text-sm font-bold text-brand-charcoal">{item.name}</p>
                            <p className="text-[10px] text-gray-400 uppercase tracking-widest">{item.variant}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-center text-sm font-medium text-gray-600">{item.qty}</td>
                      <td className="py-4 text-right text-sm text-gray-600">₹{item.price.toLocaleString()}</td>
                      <td className="py-4 text-right text-sm font-bold text-brand-charcoal">₹{item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          {/* Update Status */}
          <SectionCard title="Manage Order Lifecycle" icon={<AlertCircle size={18} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Change Status</label>
                <select 
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm font-medium"
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                  <option>Refunded</option>
                </select>
                <button 
                  onClick={() => onUpdateStatus(status)}
                  className="mt-4 w-full py-3 bg-brand-charcoal text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-lg"
                >
                  Update Status
                </button>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Internal Update Note</label>
                <textarea 
                  rows="3"
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
                  placeholder="e.g. Verified payment via dashboard..."
                ></textarea>
              </div>
            </div>
          </SectionCard>

          {/* Shipping Info */}
          <SectionCard title="Shipping & Tracking" icon={<Truck size={18} />}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Courier Partner</p>
                  <p className="text-sm font-bold text-brand-charcoal">Delhivery Premium</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Tracking ID</p>
                  <div className="flex">
                    <input 
                      type="text" 
                      value={trackingId}
                      onChange={(e) => setTrackingId(e.target.value)}
                      className="flex-1 px-4 py-2 bg-brand-ivory border border-r-0 border-gray-100 text-sm focus:outline-none"
                    />
                    <button className="px-4 py-2 border border-gray-100 hover:border-black hover:bg-brand-charcoal hover:text-white transition-all text-[10px] font-bold uppercase">Save</button>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Estimated Delivery</p>
                  <p className="text-sm font-bold text-brand-charcoal">May 15, 2026</p>
                </div>
                <button 
                  onClick={onSendTracking}
                  className="w-full py-3 border border-brand-wine text-brand-wine hover:bg-brand-wine hover:text-white text-xs font-bold uppercase tracking-widest transition-all"
                >
                  Send Tracking Info to Customer
                </button>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Right Column (1/3) */}
        <div className="space-y-8">
          {/* Order Summary */}
          <SectionCard title="Order Summary" icon={<CreditCard size={18} />}>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">₹47,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Discount (WELCOME10)</span>
                <span className="text-green-600">- ₹4,700</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Shipping</span>
                <span className="text-green-600 font-medium tracking-widest uppercase text-[10px]">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tax (GST 18%)</span>
                <span className="font-medium">₹7,614</span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="text-base font-bold text-brand-charcoal uppercase tracking-widest">Total</span>
                <span className="text-2xl font-serif font-black text-brand-charcoal">₹49,914</span>
              </div>
              
              <div className="pt-6 mt-6 border-t border-gray-100 space-y-3">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-gray-400">Payment Method</span>
                  <span className="text-brand-charcoal">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                  <span className="text-gray-400">Payment Status</span>
                  <span className={order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-yellow-600'}>{order.paymentStatus}</span>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Customer Info */}
          <SectionCard 
            title="Customer Info" 
            icon={<User size={18} />}
            action={<button className="text-brand-wine text-[10px] font-bold uppercase tracking-widest hover:underline">View Profile</button>}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-charcoal text-brand-wine flex items-center justify-center rounded-full font-serif font-bold text-lg">
                  {order.customer.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-charcoal">{order.customer}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Customer ID: #C-9921</p>
                </div>
              </div>
              <div className="space-y-2 border-t border-gray-50 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={14} className="text-gray-400" />
                  <span>sophia.l@luxury.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={14} className="text-gray-400" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest font-bold">Member Since: Oct 2023</div>
              </div>
            </div>
          </SectionCard>

          {/* Delivery Address */}
          <SectionCard 
            title="Delivery Address" 
            icon={<MapPin size={18} />}
            action={<button className="text-brand-wine text-[10px] font-bold uppercase tracking-widest hover:underline flex items-center gap-1"><ExternalLink size={10} /> Maps</button>}
          >
            <div className="text-sm text-gray-600 leading-relaxed">
              <p className="font-bold text-brand-charcoal mb-1">Home Office</p>
              <p>12th Floor, Oberoi Splendor</p>
              <p>Jogeshwari-Vikhroli Link Road</p>
              <p>Andheri East, Mumbai, MH - 400060</p>
              <p className="mt-2 text-brand-wine font-bold">Phone: +91 98765 43210</p>
            </div>
          </SectionCard>

          {/* Internal Notes */}
          <SectionCard title="Internal Notes" icon={<AlertCircle size={18} />}>
            <div className="space-y-6">
              <div className="space-y-4 max-h-[200px] overflow-y-auto pr-2 scrollbar-hide">
                {internalNotes.map(n => (
                  <div key={n.id} className="bg-brand-ivory p-3 relative group">
                    <p className="text-xs text-brand-charcoal mb-1">{n.text}</p>
                    <div className="flex justify-between text-[8px] font-bold uppercase tracking-widest text-gray-400">
                      <span>Added by {n.admin}</span>
                      <span>{n.date}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <textarea 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-3 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-xs"
                  placeholder="Add an internal note..."
                  rows="2"
                ></textarea>
                <button 
                  onClick={handleAddNote}
                  className="mt-2 w-full py-2 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-wine transition-colors flex items-center justify-center gap-2"
                >
                  <Plus size={12} /> Add Note
                </button>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
