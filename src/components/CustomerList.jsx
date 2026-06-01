import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  UserCheck, 
  UserMinus, 
  Users,
  Eye,
  Shield,
  ShieldOff,
  TrendingUp,
  Ban
} from 'lucide-react';

const dummyCustomers = [
  { id: '#C-1001', name: 'Aarav Sharma', email: 'aarav.sharma@example.in', phone: '+91 98765 43210', orders: 12, spent: 145000, lastOrder: 'May 10, 2026', status: 'Active', color: 'bg-blue-500' },
  { id: '#C-1002', name: 'Ishani Patel', email: 'ishani.patel@example.in', phone: '+91 87654 32109', orders: 8, spent: 82400, lastOrder: 'May 08, 2026', status: 'Active', color: 'bg-purple-500' },
  { id: '#C-1003', name: 'Vihaan Reddy', email: 'vihaan.reddy@example.in', phone: '+91 76543 21098', orders: 25, spent: 342000, lastOrder: 'May 12, 2026', status: 'Active', color: 'bg-green-500' },
  { id: '#C-1004', name: 'Ananya Iyer', email: 'ananya.iyer@example.in', phone: '+91 91234 56789', orders: 15, spent: 128900, lastOrder: 'May 11, 2026', status: 'Blocked', color: 'bg-red-500' },
  { id: '#C-1005', name: 'Aditya Gupta', email: 'aditya.gupta@example.in', phone: '+91 99887 76655', orders: 4, spent: 24500, lastOrder: 'Apr 25, 2026', status: 'Active', color: 'bg-yellow-500' },
  { id: '#C-1006', name: 'Saanvi Malhotra', email: 'saanvi.m@example.in', phone: '+91 88776 65544', orders: 19, spent: 215000, lastOrder: 'May 09, 2026', status: 'Active', color: 'bg-pink-500' },
  { id: '#C-1007', name: 'Arjun Verma', email: 'arjun.v@example.in', phone: '+91 77665 54433', orders: 2, spent: 12000, lastOrder: 'Mar 15, 2026', status: 'Active', color: 'bg-indigo-500' },
  { id: '#C-1008', name: 'Myra Singh', email: 'myra.singh@example.in', phone: '+91 66554 43322', orders: 31, spent: 524000, lastOrder: 'May 13, 2026', status: 'Active', color: 'bg-orange-500' },
  { id: '#C-1009', name: 'Kabir Das', email: 'kabir.das@example.in', phone: '+91 55443 32211', orders: 6, spent: 48900, lastOrder: 'May 02, 2026', status: 'Blocked', color: 'bg-teal-500' },
  { id: '#C-1010', name: 'Zoya Khan', email: 'zoya.khan@example.in', phone: '+91 94433 22110', orders: 14, spent: 156000, lastOrder: 'May 11, 2026', status: 'Active', color: 'bg-cyan-500' },
  { id: '#C-1011', name: 'Reyansh Joshi', email: 'reyansh.j@example.in', phone: '+91 93322 11009', orders: 0, spent: 0, lastOrder: 'N/A', status: 'Active', color: 'bg-brand-ivory0' },
  { id: '#C-1012', name: 'Kiara Kapoor', email: 'kiara.k@example.in', phone: '+91 92211 00998', orders: 9, spent: 94000, lastOrder: 'May 07, 2026', status: 'Active', color: 'bg-rose-500' },
];

const CustomerList = ({ onViewProfile }) => {
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');

  const stats = [
    { title: 'Total Customers', count: 12480, icon: <Users size={20} />, color: 'bg-brand-charcoal' },
    { title: 'Active', count: 11200, icon: <UserCheck size={20} />, color: 'bg-green-500' },
    { title: 'New This Month', count: 452, icon: <TrendingUp size={20} />, color: 'bg-brand-wine' },
    { title: 'Blocked', count: 82, icon: <Ban size={20} />, color: 'bg-red-500' },
  ];

  const toggleSelectAll = () => {
    if (selectedCustomers.length === dummyCustomers.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(dummyCustomers.map(c => c.id));
    }
  };

  const toggleSelectCustomer = (id) => {
    if (selectedCustomers.includes(id)) {
      setSelectedCustomers(selectedCustomers.filter(c => c !== id));
    } else {
      setSelectedCustomers([...selectedCustomers, id]);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Customer Management</h2>
          <p className="text-gray-500 mt-1">Manage and understand your customer base.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white hover:bg-brand-wine transition-all text-xs font-bold uppercase tracking-widest shadow-xl">
          <Download size={16} /> Export Customers
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="luxury-card p-6 flex items-center gap-4">
            <div className={`w-12 h-12 ${stat.color} text-white flex items-center justify-center rounded-sm shadow-lg`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-brand-charcoal">{stat.count.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="luxury-card p-6 mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center flex-1">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search name, email, or phone..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine w-full text-sm"
            />
          </div>
          
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Blocked">Blocked</option>
          </select>

          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
          >
            <option value="Newest">Sort By: Newest</option>
            <option value="Most Orders">Most Orders</option>
            <option value="Highest Spend">Highest Spend</option>
          </select>
        </div>

        {selectedCustomers.length > 0 && (
          <div className="flex gap-4 animate-in slide-in-from-right-4">
            <button className="text-xs uppercase tracking-widest font-bold text-red-600 flex items-center gap-2 hover:bg-red-50 px-4 py-2">
              <Ban size={14} /> Block Selected
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="luxury-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500">
              <th className="py-4 px-6 w-10">
                <input 
                  type="checkbox" 
                  checked={selectedCustomers.length === dummyCustomers.length}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 accent-black" 
                />
              </th>
              <th className="py-4 px-4 font-semibold">Customer</th>
              <th className="py-4 px-4 font-semibold">Contact Info</th>
              <th className="py-4 px-4 font-semibold text-center">Orders</th>
              <th className="py-4 px-4 font-semibold text-right">Total Spent</th>
              <th className="py-4 px-4 font-semibold">Last Order</th>
              <th className="py-4 px-4 font-semibold">Status</th>
              <th className="py-4 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyCustomers.map((customer) => (
              <tr key={customer.id} className="table-row-alternate hover:bg-brand-ivory transition-colors group">
                <td className="py-4 px-6">
                  <input 
                    type="checkbox" 
                    checked={selectedCustomers.includes(customer.id)}
                    onChange={() => toggleSelectCustomer(customer.id)}
                    className="w-4 h-4 accent-black" 
                  />
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${customer.color} text-white flex items-center justify-center rounded-full font-bold text-sm shadow-sm`}>
                      {customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-brand-charcoal">{customer.name}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-tighter">{customer.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <p className="text-sm text-gray-600">{customer.email}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{customer.phone}</p>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="text-sm font-bold text-brand-charcoal">{customer.orders}</span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="text-sm font-bold text-brand-charcoal">₹{customer.spent.toLocaleString()}</span>
                </td>
                <td className="py-4 px-4 text-sm text-gray-500">{customer.lastOrder}</td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest border ${
                    customer.status === 'Active' 
                      ? 'bg-green-50 text-green-700 border-green-100' 
                      : 'bg-red-50 text-red-700 border-red-100'
                  }`}>
                    {customer.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => onViewProfile(customer)}
                      className="px-4 py-1.5 border border-black text-[10px] font-bold uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all flex items-center gap-1"
                    >
                      <Eye size={12} /> Profile
                    </button>
                    <button className={`p-1.5 border transition-all ${
                      customer.status === 'Active' 
                        ? 'border-red-100 text-red-400 hover:bg-red-600 hover:text-white hover:border-red-600' 
                        : 'border-green-100 text-green-400 hover:bg-green-600 hover:text-white hover:border-green-600'
                    }`}>
                      {customer.status === 'Active' ? <ShieldOff size={16} /> : <Shield size={16} />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="p-6 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1 to 12 of 12,480 customers</p>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-100 text-gray-400 hover:border-black hover:text-brand-charcoal transition-all">
              <ChevronLeft size={18} />
            </button>
            <button className="px-4 py-2 border border-black bg-brand-charcoal text-white text-xs font-bold">1</button>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">2</button>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">3</button>
            <span className="px-2 text-gray-400">...</span>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">1040</button>
            <button className="p-2 border border-gray-100 text-gray-400 hover:border-black hover:text-brand-charcoal transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerList;
