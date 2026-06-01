import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  ShieldOff, 
  CreditCard, 
  ShoppingBag, 
  Clock, 
  MapPin, 
  FileText, 
  Activity,
  Plus,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

const CustomerProfile = ({ customer, onBack, onBlock, onSendEmail }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [note, setNote] = useState('');
  const [expandedOrder, setExpandedOrder] = useState(null);

  const tabs = ['Overview', 'Order History', 'Addresses', 'Activity Log', 'Notes'];

  const stats = [
    { title: 'Total Orders', value: customer.orders, icon: <ShoppingBag size={18} /> },
    { title: 'Total Spent', value: `₹${customer.spent.toLocaleString()}`, icon: <CreditCard size={18} /> },
    { title: 'Avg Order Value', value: `₹${(customer.spent / (customer.orders || 1)).toFixed(0).toLocaleString()}`, icon: <Activity size={18} /> },
    { title: 'Last Ordered', value: customer.lastOrder, icon: <Clock size={18} /> },
  ];

  const recentOrders = [
    { id: '#SR-00123', date: 'May 10, 2026', total: 42500, status: 'Delivered', items: ['Silk Evening Gown'] },
    { id: '#SR-00115', date: 'Apr 28, 2026', total: 12800, status: 'Delivered', items: ['Leather Belt', 'Gold Cufflinks'] },
    { id: '#SR-00098', date: 'Mar 15, 2026', total: 6500, status: 'Delivered', items: ['Cashmere Scarf'] },
  ];

  const addresses = [
    { id: 1, label: 'Home', address: 'B-402, Lodha Bellissimo, Apollo Mills Compound, Mahalaxmi, Mumbai, MH - 400011', default: true },
    { id: 2, label: 'Work', address: '12th Floor, One BKC, Bandra Kurla Complex, Bandra East, Mumbai, MH - 400051', default: false },
  ];

  const activityLogs = [
    { type: 'order', action: 'Placed order #SR-00123', time: 'May 10, 2026, 02:15 PM', icon: <ShoppingBag size={14} /> },
    { type: 'login', action: 'Logged in from Mumbai, India', time: 'May 10, 2026, 02:00 PM', icon: <Activity size={14} /> },
    { type: 'update', action: 'Updated shipping address', time: 'May 05, 2026, 11:30 AM', icon: <MapPin size={14} /> },
    { type: 'account', action: 'Account created', time: 'Oct 12, 2023, 09:45 AM', icon: <UserCheck size={14} /> },
  ];

  const adminNotes = [
    { id: 1, text: 'VVIP Customer. Preferred communication via WhatsApp.', admin: 'Alex', date: 'May 10, 2026, 02:30 PM' },
    { id: 2, text: 'Enquired about upcoming wedding collection.', admin: 'Sarah', date: 'Apr 20, 2026, 11:00 AM' }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-2 border border-gray-100 hover:border-black transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          
          <div className="flex items-center gap-5">
            <div className={`w-20 h-20 ${customer.color} text-white flex items-center justify-center rounded-full font-serif font-bold text-3xl shadow-xl border-4 border-white`}>
              {customer.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl font-serif font-bold text-brand-charcoal">{customer.name}</h2>
                <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest border ${
                  customer.status === 'Active' 
                    ? 'bg-green-50 text-green-700 border-green-100' 
                    : 'bg-red-50 text-red-700 border-red-100'
                }`}>
                  {customer.status}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Mail size={14} className="text-brand-wine" />
                  <span>{customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Phone size={14} className="text-brand-wine" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar size={14} className="text-brand-wine" />
                  <span>Member since Oct 2023</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={onSendEmail}
            className="flex items-center gap-2 px-6 py-3 border border-black hover:bg-brand-charcoal hover:text-white transition-all text-xs font-bold uppercase tracking-widest"
          >
            <MessageSquare size={16} /> Send Email
          </button>
          <button 
            onClick={onBlock}
            className="flex items-center gap-2 px-6 py-3 border border-red-100 text-red-600 hover:bg-red-600 hover:text-white transition-all text-xs font-bold uppercase tracking-widest"
          >
            <ShieldOff size={16} /> Block Customer
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-100 mb-8 flex overflow-x-auto scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab 
                ? 'border-brand-wine text-brand-charcoal bg-brand-ivory/50' 
                : 'border-transparent text-gray-400 hover:text-brand-charcoal'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
        {/* TAB 1: Overview */}
        {activeTab === 'Overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="luxury-card p-6 flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-ivory text-brand-wine flex items-center justify-center rounded-sm">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{stat.title}</p>
                    <p className="text-xl font-bold text-brand-charcoal">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="luxury-card p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-bold uppercase tracking-widest text-brand-charcoal">Recent Orders</h3>
                <button className="text-brand-wine text-xs font-bold uppercase tracking-widest hover:underline">View All History</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                      <th className="py-4 font-semibold">Order ID</th>
                      <th className="py-4 font-semibold">Date</th>
                      <th className="py-4 font-semibold">Amount</th>
                      <th className="py-4 font-semibold">Status</th>
                      <th className="py-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-brand-ivory/50">
                        <td className="py-4 text-sm font-bold text-brand-charcoal">{order.id}</td>
                        <td className="py-4 text-sm text-gray-600">{order.date}</td>
                        <td className="py-4 text-sm font-bold text-brand-charcoal">₹{order.total.toLocaleString()}</td>
                        <td className="py-4">
                          <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest">
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button className="text-brand-wine hover:text-brand-charcoal transition-colors"><Eye size={16} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Order History */}
        {activeTab === 'Order History' && (
          <div className="luxury-card overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-4">
                <select className="px-4 py-2 bg-brand-ivory border border-gray-100 text-sm focus:outline-none focus:border-brand-wine">
                  <option>Status: All</option>
                  <option>Delivered</option>
                  <option>Pending</option>
                  <option>Cancelled</option>
                </select>
                <input type="month" className="px-4 py-2 bg-brand-ivory border border-gray-100 text-sm focus:outline-none focus:border-brand-wine" />
              </div>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                  <th className="py-4 px-6 font-semibold w-12"></th>
                  <th className="py-4 px-4 font-semibold">Order ID</th>
                  <th className="py-4 px-4 font-semibold">Date</th>
                  <th className="py-4 px-4 font-semibold">Total Amount</th>
                  <th className="py-4 px-4 font-semibold">Status</th>
                  <th className="py-4 px-4 font-semibold text-right">Invoice</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <React.Fragment key={order.id}>
                    <tr className={`border-b border-gray-50 hover:bg-brand-ivory/50 transition-colors ${expandedOrder === order.id ? 'bg-brand-ivory/50' : ''}`}>
                      <td className="py-4 px-6">
                        <button 
                          onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                          className="text-gray-400 hover:text-brand-charcoal transition-colors"
                        >
                          {expandedOrder === order.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                      </td>
                      <td className="py-4 px-4 text-sm font-bold text-brand-charcoal">{order.id}</td>
                      <td className="py-4 px-4 text-sm text-gray-600">{order.date}</td>
                      <td className="py-4 px-4 text-sm font-bold text-brand-charcoal">₹{order.total.toLocaleString()}</td>
                      <td className="py-4 px-4">
                        <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest border border-green-100">
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button className="p-2 text-brand-wine hover:bg-brand-wine hover:text-white transition-all"><ExternalLink size={14} /></button>
                      </td>
                    </tr>
                    {expandedOrder === order.id && (
                      <tr className="bg-brand-ivory/30">
                        <td colSpan="6" className="py-6 px-12 animate-in slide-in-from-top-2 duration-200">
                          <div className="flex gap-8">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex gap-4 items-center bg-white p-3 border border-gray-100 shadow-sm min-w-[250px]">
                                <div className="w-12 h-12 bg-brand-ivory border border-gray-50"></div>
                                <div>
                                  <p className="text-sm font-bold text-brand-charcoal">{item}</p>
                                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Qty: 1 • Size: M</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: Addresses */}
        {activeTab === 'Addresses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addresses.map(addr => (
              <div key={addr.id} className="luxury-card p-8 relative group hover:border-brand-wine transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-brand-wine" />
                    <span className="text-xs font-black uppercase tracking-widest text-brand-charcoal">{addr.label}</span>
                  </div>
                  {addr.default && (
                    <span className="bg-brand-charcoal text-white text-[8px] font-black uppercase tracking-[0.2em] px-2 py-1">DEFAULT</span>
                  )}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">{addr.address}</p>
                <div className="mt-8 pt-6 border-t border-gray-50 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-brand-wine hover:text-brand-charcoal">Edit</button>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-red-400 hover:text-red-600">Delete</button>
                </div>
              </div>
            ))}
            <button className="border-2 border-dashed border-gray-100 p-8 flex flex-col items-center justify-center text-gray-300 hover:border-brand-wine hover:text-brand-wine transition-all gap-3 group">
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-current flex items-center justify-center group-hover:scale-110 transition-transform">
                <Plus size={24} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">Add New Address</span>
            </button>
          </div>
        )}

        {/* TAB 4: Activity Log */}
        {activeTab === 'Activity Log' && (
          <div className="luxury-card p-10 max-w-3xl mx-auto">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-gray-100 z-0"></div>
              <div className="space-y-10">
                {activityLogs.map((log, idx) => (
                  <div key={idx} className="relative z-10 flex gap-6">
                    <div className="w-12 h-12 bg-white border border-gray-100 text-brand-wine flex items-center justify-center shadow-sm">
                      {log.icon}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-charcoal mb-1">{log.action}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Notes */}
        {activeTab === 'Notes' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="luxury-card p-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-brand-charcoal mb-6">Add Admin Note</h3>
              <textarea 
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows="4"
                className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm transition-all"
                placeholder="Type your observations about this customer..."
              ></textarea>
              <div className="mt-4 flex justify-end">
                <button 
                  onClick={() => {
                    if (note.trim()) {
                      alert('Note saved!');
                      setNote('');
                    }
                  }}
                  className="px-8 py-3 bg-brand-charcoal text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-lg"
                >
                  Save Note
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 px-2">Previous Notes</h3>
              {adminNotes.map(n => (
                <div key={n.id} className="luxury-card p-6 border-l-4 border-l-brand-wine">
                  <p className="text-sm text-brand-charcoal mb-3 italic leading-relaxed">"{n.text}"</p>
                  <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    <span className="flex items-center gap-1"><User size={10} /> {n.admin}</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {n.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerProfile;
