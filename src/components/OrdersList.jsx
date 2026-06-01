import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  MoreVertical,
  CheckCircle,
  Clock,
  Truck,
  Package,
  XCircle,
  RefreshCcw,
  CreditCard
} from 'lucide-react';

const dummyOrders = [
  { id: '#SR-00123', customer: 'Sophia Loren', avatar: 'https://via.placeholder.com/32', products: 'Silk Evening Gown', count: 1, date: 'May 10, 2026', total: 42500, paymentMethod: 'UPI', paymentStatus: 'Paid', orderStatus: 'Delivered' },
  { id: '#SR-00124', customer: 'James Vane', avatar: 'https://via.placeholder.com/32', products: 'Leather Chelsea Boots', count: 2, date: 'May 11, 2026', total: 15600, paymentMethod: 'Online', paymentStatus: 'Paid', orderStatus: 'Shipped' },
  { id: '#SR-00125', customer: 'Isabella Ross', avatar: 'https://via.placeholder.com/32', products: 'Cashmere Scarf', count: 1, date: 'May 11, 2026', total: 8900, paymentMethod: 'COD', paymentStatus: 'Pending', orderStatus: 'Pending' },
  { id: '#SR-00126', customer: 'Marcus Aurelius', avatar: 'https://via.placeholder.com/32', products: 'Tailored Blazer', count: 3, date: 'May 12, 2026', total: 32400, paymentMethod: 'Online', paymentStatus: 'Paid', orderStatus: 'Confirmed' },
  { id: '#SR-00127', customer: 'Elena Gilbert', avatar: 'https://via.placeholder.com/32', products: 'Velvet Clutch', count: 1, date: 'May 12, 2026', total: 6200, paymentMethod: 'UPI', paymentStatus: 'Failed', orderStatus: 'Cancelled' },
  { id: '#SR-00128', customer: 'Arthur Dent', avatar: 'https://via.placeholder.com/32', products: 'Merino Wool Sweater', count: 2, date: 'May 12, 2026', total: 18500, paymentMethod: 'Online', paymentStatus: 'Paid', orderStatus: 'Processing' },
  { id: '#SR-00129', customer: 'Clara Oswald', avatar: 'https://via.placeholder.com/32', products: 'Satin Slip Dress', count: 1, date: 'May 12, 2026', total: 12500, paymentMethod: 'COD', paymentStatus: 'Pending', orderStatus: 'Pending' },
  { id: '#SR-00130', customer: 'Rose Tyler', avatar: 'https://via.placeholder.com/32', products: 'Gold Hoop Earrings', count: 2, date: 'May 13, 2026', total: 4800, paymentMethod: 'UPI', paymentStatus: 'Paid', orderStatus: 'Shipped' },
  { id: '#SR-00131', customer: 'John Watson', avatar: 'https://via.placeholder.com/32', products: 'Linen Button-down', count: 4, date: 'May 13, 2026', total: 28900, paymentMethod: 'Online', paymentStatus: 'Paid', orderStatus: 'Confirmed' },
  { id: '#SR-00132', customer: 'Sherlock Holmes', avatar: 'https://via.placeholder.com/32', products: 'Deerstalker Cap', count: 1, date: 'May 13, 2026', total: 3500, paymentMethod: 'COD', paymentStatus: 'Pending', orderStatus: 'Processing' },
  { id: '#SR-00133', customer: 'Mary Jane', avatar: 'https://via.placeholder.com/32', products: 'Floral Maxi Dress', count: 1, date: 'May 13, 2026', total: 9200, paymentMethod: 'UPI', paymentStatus: 'Paid', orderStatus: 'Delivered' },
  { id: '#SR-00134', customer: 'Peter Parker', avatar: 'https://via.placeholder.com/32', products: 'Graphic T-shirt', count: 5, date: 'May 14, 2026', total: 7500, paymentMethod: 'Online', paymentStatus: 'Paid', orderStatus: 'Pending' },
  { id: '#SR-00135', customer: 'Bruce Wayne', avatar: 'https://via.placeholder.com/32', products: 'Tailored Tuxedo', count: 1, date: 'May 14, 2026', total: 85000, paymentMethod: 'Online', paymentStatus: 'Paid', orderStatus: 'Confirmed' },
  { id: '#SR-00136', customer: 'Diana Prince', avatar: 'https://via.placeholder.com/32', products: 'Golden Tiara Belt', count: 2, date: 'May 14, 2026', total: 12500, paymentMethod: 'UPI', paymentStatus: 'Paid', orderStatus: 'Refunded' },
  { id: '#SR-00137', customer: 'Clark Kent', avatar: 'https://via.placeholder.com/32', products: 'Classic White Shirt', count: 3, date: 'May 14, 2026', total: 14500, paymentMethod: 'COD', paymentStatus: 'Pending', orderStatus: 'Processing' },
];

const getStatusStyle = (status) => {
  switch (status) {
    case 'Pending': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
    case 'Confirmed': return 'bg-blue-50 text-blue-700 border-blue-100';
    case 'Processing': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
    case 'Shipped': return 'bg-purple-50 text-purple-700 border-purple-100';
    case 'Delivered': return 'bg-green-50 text-green-700 border-green-100';
    case 'Cancelled': return 'bg-red-50 text-red-700 border-red-100';
    case 'Refunded': return 'bg-brand-ivory text-gray-700 border-gray-100';
    default: return 'bg-brand-ivory text-gray-700 border-gray-100';
  }
};

const getPaymentStatusStyle = (status) => {
  switch (status) {
    case 'Paid': return 'text-green-600';
    case 'Pending': return 'text-yellow-600';
    case 'Failed': return 'text-red-600';
    default: return 'text-gray-600';
  }
};

const OrdersList = ({ onViewOrder }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const summaryCards = [
    { title: 'Total Orders', count: 1248, icon: <Package size={20} />, color: 'bg-brand-charcoal' },
    { title: 'Pending', count: 42, icon: <Clock size={20} />, color: 'bg-yellow-500' },
    { title: 'Shipped', count: 85, icon: <Truck size={20} />, color: 'bg-purple-500' },
    { title: 'Delivered', count: 1121, icon: <CheckCircle size={20} />, color: 'bg-green-500' },
  ];

  const tabs = ['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'];

  const toggleSelectAll = () => {
    if (selectedOrders.length === dummyOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(dummyOrders.map(o => o.id));
    }
  };

  const toggleSelectOrder = (id) => {
    if (selectedOrders.includes(id)) {
      setSelectedOrders(selectedOrders.filter(o => o !== id));
    } else {
      setSelectedOrders([...selectedOrders, id]);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Order Management</h2>
          <p className="text-gray-500 mt-1">Track and manage customer orders efficiently.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 border border-black hover:bg-brand-charcoal hover:text-white transition-all text-xs font-bold uppercase tracking-widest">
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="luxury-card p-6 flex items-center gap-4">
            <div className={`w-12 h-12 ${card.color} text-white flex items-center justify-center rounded-sm shadow-lg`}>
              {card.icon}
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{card.title}</p>
              <p className="text-2xl font-bold text-brand-charcoal">{card.count.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Tabs */}
      <div className="luxury-card mb-6 overflow-hidden">
        <div className="flex border-b border-gray-100 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab 
                  ? 'border-brand-wine text-brand-charcoal bg-brand-ivory/50' 
                  : 'border-transparent text-gray-400 hover:text-brand-charcoal'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="p-6 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-4 items-center flex-1">
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search Order ID or Customer Name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine w-full text-sm"
              />
            </div>
            
            <div className="flex items-center gap-2 border border-gray-100 px-4 py-2 bg-brand-ivory">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Date:</span>
              <input type="date" className="bg-transparent text-xs outline-none" />
              <span className="text-gray-300">-</span>
              <input type="date" className="bg-transparent text-xs outline-none" />
            </div>

            <select className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm">
              <option>Payment: All</option>
              <option>COD</option>
              <option>Online</option>
              <option>UPI</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 uppercase font-bold tracking-widest">Sort:</span>
            <select className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm font-medium">
              <option>Newest First</option>
              <option>Oldest First</option>
              <option>Amount High-Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedOrders.length > 0 && (
        <div className="bg-brand-charcoal text-white p-4 mb-6 flex items-center justify-between animate-in fade-in slide-in-from-top-4">
          <span className="text-sm font-medium tracking-wide">
            {selectedOrders.length} orders selected
          </span>
          <div className="flex gap-4">
            <button className="text-xs uppercase tracking-widest font-bold hover:text-brand-wine transition-colors flex items-center gap-2">
              <RefreshCcw size={14} /> Update Status
            </button>
            <button className="text-xs uppercase tracking-widest font-bold hover:text-brand-wine transition-colors flex items-center gap-2">
              <Download size={14} /> Export Selected
            </button>
          </div>
        </div>
      )}

      {/* Orders Table */}
      <div className="luxury-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500">
              <th className="py-4 px-6 w-10">
                <input 
                  type="checkbox" 
                  checked={selectedOrders.length === dummyOrders.length}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 accent-black" 
                />
              </th>
              <th className="py-4 px-4 font-semibold">Order ID</th>
              <th className="py-4 px-4 font-semibold">Customer</th>
              <th className="py-4 px-4 font-semibold">Products</th>
              <th className="py-4 px-4 font-semibold">Date</th>
              <th className="py-4 px-4 font-semibold">Total Amount</th>
              <th className="py-4 px-4 font-semibold">Payment</th>
              <th className="py-4 px-4 font-semibold">Order Status</th>
              <th className="py-4 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyOrders.map((order) => (
              <tr key={order.id} className="table-row-alternate hover:bg-brand-ivory transition-colors group">
                <td className="py-4 px-6">
                  <input 
                    type="checkbox" 
                    checked={selectedOrders.includes(order.id)}
                    onChange={() => toggleSelectOrder(order.id)}
                    className="w-4 h-4 accent-black" 
                  />
                </td>
                <td className="py-4 px-4 text-sm font-bold text-brand-charcoal">{order.id}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <img src={order.avatar} alt={order.customer} className="w-8 h-8 rounded-full border border-gray-100" />
                    <span className="text-sm font-medium text-brand-charcoal">{order.customer}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <p className="text-sm text-gray-600 truncate max-w-[200px]">
                    {order.products} {order.count > 1 && <span className="text-[10px] text-brand-wine font-bold ml-1">+ {order.count - 1} more</span>}
                  </p>
                </td>
                <td className="py-4 px-4 text-sm text-gray-500">{order.date}</td>
                <td className="py-4 px-4">
                  <div className="text-sm font-bold text-brand-charcoal">₹{order.total.toLocaleString()}</div>
                  <div className={`text-[10px] font-bold flex items-center gap-1 ${getPaymentStatusStyle(order.paymentStatus)}`}>
                    <div className={`w-1 h-1 rounded-full ${order.paymentStatus === 'Paid' ? 'bg-green-500' : order.paymentStatus === 'Failed' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                    {order.paymentStatus}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="px-2 py-1 bg-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-600 flex items-center gap-1 w-fit">
                    <CreditCard size={10} /> {order.paymentMethod}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest border ${getStatusStyle(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => onViewOrder(order)}
                      className="px-3 py-1.5 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-wine transition-colors flex items-center gap-1"
                    >
                      <Eye size={12} /> View
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-brand-charcoal hover:bg-gray-100">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="p-6 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1 to 15 of 1,248 orders</p>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-100 text-gray-400 hover:border-black hover:text-brand-charcoal transition-all">
              <ChevronLeft size={18} />
            </button>
            <button className="px-4 py-2 border border-black bg-brand-charcoal text-white text-xs font-bold">1</button>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">2</button>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">3</button>
            <span className="px-2 text-gray-400">...</span>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">84</button>
            <button className="p-2 border border-gray-100 text-gray-400 hover:border-black hover:text-brand-charcoal transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersList;
