import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, BarChart, Bar 
} from 'recharts';
import { 
  Search, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  RefreshCcw, 
  CheckCircle, 
  XCircle, 
  Clock, 
  CreditCard, 
  Smartphone, 
  Globe, 
  Wallet,
  TrendingUp,
  AlertCircle,
  MoreVertical,
  X
} from 'lucide-react';

const COLORS = ['#67343c', '#000000', '#4B5563', '#9CA3AF', '#D1D5DB'];

const lineData = [
  { name: '1 May', revenue: 45000 }, { name: '5 May', revenue: 52000 },
  { name: '10 May', revenue: 48000 }, { name: '15 May', revenue: 61000 },
  { name: '20 May', revenue: 55000 }, { name: '25 May', revenue: 72000 },
  { name: '30 May', revenue: 68000 },
];

const pieData = [
  { name: 'UPI', value: 45 },
  { name: 'Credit Card', value: 25 },
  { name: 'Debit Card', value: 15 },
  { name: 'COD', value: 10 },
  { name: 'Net Banking', value: 5 },
];

const barData = [
  { name: 'Mon', count: 42 }, { name: 'Tue', count: 38 },
  { name: 'Wed', count: 56 }, { name: 'Thu', count: 48 },
  { name: 'Fri', count: 62 }, { name: 'Sat', count: 75 },
  { name: 'Sun', count: 82 },
];

const dummyTransactions = [
  { id: 'TXN-98234127', orderId: '#SR-00123', customer: 'Sophia Loren', date: 'May 10, 2026', time: '02:15 PM', amount: 42500, method: 'UPI', gateway: 'Razorpay', status: 'Success', upiId: 'sophia@okaxis' },
  { id: 'TXN-98234128', orderId: '#SR-00124', customer: 'James Vane', date: 'May 11, 2026', time: '11:30 AM', amount: 15600, method: 'Credit Card', gateway: 'Razorpay', status: 'Success', cardLast4: '4242' },
  { id: 'TXN-98234129', orderId: '#SR-00125', customer: 'Isabella Ross', date: 'May 11, 2026', time: '04:45 PM', amount: 8900, method: 'COD', gateway: 'Self', status: 'Pending' },
  { id: 'TXN-98234130', orderId: '#SR-00126', customer: 'Marcus Aurelius', date: 'May 12, 2026', time: '09:15 AM', amount: 32400, method: 'Net Banking', gateway: 'Paytm', status: 'Failed', error: 'User cancelled transaction' },
  { id: 'TXN-98234131', orderId: '#SR-00127', customer: 'Elena Gilbert', date: 'May 12, 2026', time: '02:30 PM', amount: 6200, method: 'UPI', gateway: 'Razorpay', status: 'Refunded', refundDate: 'May 13, 2026' },
  { id: 'TXN-98234132', orderId: '#SR-00128', customer: 'Arthur Dent', date: 'May 12, 2026', time: '05:00 PM', amount: 18500, method: 'Debit Card', gateway: 'Razorpay', status: 'Success', cardLast4: '9812' },
];

const Payments = () => {
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const summaryCards = [
    { title: 'Total Revenue (May)', value: '₹14,82,500', icon: <TrendingUp size={20} />, color: 'bg-brand-charcoal' },
    { title: 'Successful Transactions', value: '1,142', icon: <CheckCircle size={20} />, color: 'bg-green-500' },
    { title: 'Failed Transactions', value: '24', icon: <XCircle size={20} />, color: 'bg-red-500' },
    { title: 'Refunds Issued', value: '₹42,000', icon: <RefreshCcw size={20} />, color: 'bg-blue-500' },
    { title: 'Pending Payments', value: '18', icon: <Clock size={20} />, color: 'bg-yellow-500' },
  ];

  const getMethodIcon = (method) => {
    switch (method) {
      case 'UPI': return <Smartphone size={14} />;
      case 'Credit Card': 
      case 'Debit Card': return <CreditCard size={14} />;
      case 'Net Banking': return <Globe size={14} />;
      case 'Wallet': return <Wallet size={14} />;
      default: return <AlertCircle size={14} />;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Success': return 'bg-green-50 text-green-700 border-green-100';
      case 'Failed': return 'bg-red-50 text-red-700 border-red-100';
      case 'Pending': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
      case 'Refunded': return 'bg-blue-50 text-blue-700 border-blue-100';
      default: return 'bg-brand-ivory text-gray-700 border-gray-100';
    }
  };

  const handleViewDetails = (txn) => {
    setSelectedTxn(txn);
    setShowDetailModal(true);
  };

  const handleIssueRefund = (txn) => {
    setSelectedTxn(txn);
    setShowRefundModal(true);
  };

  return (
    <div className="p-8 bg-brand-ivory min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Payments & Transactions</h2>
          <p className="text-gray-500 mt-1">Monitor your revenue flow and manage transaction lifecycles.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white hover:bg-brand-wine transition-all text-xs font-bold uppercase tracking-widest shadow-xl">
          <Download size={16} /> Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="luxury-card p-6 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{card.title}</p>
              <div className={`p-2 rounded-sm ${card.color} text-white`}>
                {card.icon}
              </div>
            </div>
            <p className="text-xl font-bold text-brand-charcoal">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 luxury-card p-8 min-h-[400px]">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-charcoal mb-8 border-b border-gray-50 pb-4">Revenue Trend (Last 30 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} tickFormatter={(v) => `₹${v/1000}k`} />
              <Tooltip contentStyle={{ borderRadius: '0', border: '1px solid #f0f0f0' }} formatter={(v) => `₹${v.toLocaleString()}`} />
              <Line type="monotone" dataKey="revenue" stroke="#67343c" strokeWidth={3} dot={{ r: 4, fill: '#67343c' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="luxury-card p-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-charcoal mb-8 border-b border-gray-50 pb-4">Payment Methods</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="luxury-card p-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-charcoal mb-8 border-b border-gray-50 pb-4">Daily Volume</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <Bar dataKey="count" fill="#000000" radius={[2, 2, 0, 0]} />
              <Tooltip cursor={{ fill: '#fafafa' }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 luxury-card overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4 items-center flex-1">
              <div className="relative w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search Txn ID, Order, Customer..." 
                  className="pl-10 pr-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine w-full text-xs"
                />
              </div>
              <select className="px-4 py-2 bg-brand-ivory border border-gray-100 text-[10px] uppercase font-bold tracking-widest">
                <option>Method: All</option>
                <option>UPI</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>COD</option>
              </select>
              <select className="px-4 py-2 bg-brand-ivory border border-gray-100 text-[10px] uppercase font-bold tracking-widest">
                <option>Status: All</option>
                <option>Success</option>
                <option>Failed</option>
                <option>Refunded</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500">
                  <th className="py-4 px-6 font-semibold">Transaction ID</th>
                  <th className="py-4 px-4 font-semibold">Order</th>
                  <th className="py-4 px-4 font-semibold">Amount</th>
                  <th className="py-4 px-4 font-semibold">Method</th>
                  <th className="py-4 px-4 font-semibold">Status</th>
                  <th className="py-4 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {dummyTransactions.map((txn) => (
                  <tr key={txn.id} className="border-b border-gray-50 hover:bg-brand-ivory/50 transition-colors">
                    <td className="py-4 px-6 text-xs font-bold text-brand-charcoal">{txn.id}</td>
                    <td className="py-4 px-4">
                      <p className="text-xs font-bold text-brand-charcoal">{txn.orderId}</p>
                      <p className="text-[10px] text-gray-400">{txn.customer}</p>
                    </td>
                    <td className="py-4 px-4 text-xs font-bold text-brand-charcoal">₹{txn.amount.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        {getMethodIcon(txn.method)}
                        <span>{txn.method}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest border ${getStatusStyle(txn.status)}`}>
                        {txn.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleViewDetails(txn)} className="p-2 text-gray-400 hover:text-brand-charcoal transition-all">
                          <Eye size={16} />
                        </button>
                        {txn.status === 'Success' && (
                          <button onClick={() => handleIssueRefund(txn)} className="p-2 text-red-400 hover:text-red-600 transition-all">
                            <RefreshCcw size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedTxn && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/60 backdrop-blur-sm px-4">
          <div className="bg-white p-8 max-w-2xl w-full animate-in zoom-in-95 duration-200 shadow-2xl">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-serif font-bold text-brand-charcoal">Transaction Details</h3>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{selectedTxn.id}</p>
              </div>
              <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all">
                <X size={20} />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Customer</p>
                  <p className="text-sm font-bold text-brand-charcoal">{selectedTxn.customer}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Order ID</p>
                  <p className="text-sm font-bold text-brand-wine hover:underline cursor-pointer">{selectedTxn.orderId}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Amount</p>
                  <p className="text-xl font-bold text-brand-charcoal">₹{selectedTxn.amount.toLocaleString()}</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Payment Gateway</p>
                  <p className="text-sm font-bold text-brand-charcoal">{selectedTxn.gateway} (Live Mode)</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Method Details</p>
                  <p className="text-sm font-bold text-brand-charcoal">
                    {selectedTxn.method === 'UPI' ? `UPI: ${selectedTxn.upiId}` : 
                     selectedTxn.method.includes('Card') ? `Card ending in ${selectedTxn.cardLast4}` : 
                     selectedTxn.method}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Timestamp</p>
                  <p className="text-sm font-bold text-brand-charcoal">{selectedTxn.date}, {selectedTxn.time}</p>
                </div>
              </div>
            </div>

            <div className="bg-brand-ivory p-6 mb-8">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Transaction Lifecycle</p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                  <div>
                    <p className="text-xs font-bold text-brand-charcoal uppercase tracking-widest">Authorized by Gateway</p>
                    <p className="text-[10px] text-gray-500">{selectedTxn.date}, {selectedTxn.time}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${selectedTxn.status === 'Success' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-300'}`}></div>
                  <div>
                    <p className="text-xs font-bold text-brand-charcoal uppercase tracking-widest">Payment Captured</p>
                    <p className="text-[10px] text-gray-500">{selectedTxn.date}, {selectedTxn.time}</p>
                  </div>
                </div>
              </div>
            </div>

            <button onClick={() => setShowDetailModal(false)} className="w-full py-4 bg-brand-charcoal text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-wine transition-colors">
              Close Overview
            </button>
          </div>
        </div>
      )}

      {/* Refund Modal */}
      {showRefundModal && selectedTxn && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/60 backdrop-blur-sm px-4">
          <div className="bg-white p-8 max-w-md w-full animate-in zoom-in-95 duration-200 shadow-2xl">
            <div className="flex items-center gap-3 mb-6 text-red-600">
              <AlertCircle size={24} />
              <h3 className="text-xl font-serif font-bold text-brand-charcoal">Issue Refund</h3>
            </div>
            
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              You are about to issue a refund for transaction <span className="font-bold text-brand-charcoal">{selectedTxn.id}</span> associated with order <span className="font-bold text-brand-charcoal">{selectedTxn.orderId}</span>.
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Refund Amount (Max ₹{selectedTxn.amount.toLocaleString()})</label>
                <input 
                  type="number" 
                  defaultValue={selectedTxn.amount}
                  className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Reason for Refund</label>
                <select className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm">
                  <option>Product not received</option>
                  <option>Wrong product sent</option>
                  <option>Quality issues</option>
                  <option>Customer requested cancellation</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Internal Note</label>
                <textarea rows="2" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"></textarea>
              </div>
            </div>

            <div className="p-4 bg-red-50 border border-red-100 mb-8 flex items-start gap-3">
              <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
              <p className="text-[10px] text-red-700 font-bold uppercase tracking-widest leading-relaxed">Warning: This action cannot be undone. Funds will be returned to the original payment source.</p>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowRefundModal(false)} className="flex-1 py-3 border border-gray-200 text-xs font-bold uppercase tracking-widest hover:border-black transition-colors">
                Cancel
              </button>
              <button className="flex-1 py-3 bg-red-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors shadow-lg">
                Confirm Refund
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;
