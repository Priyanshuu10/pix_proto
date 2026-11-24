import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts';
import { 
  Calendar, 
  Download, 
  TrendingUp, 
  TrendingDown, 
  ShoppingBag, 
  Users, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  ChevronDown,
  LayoutGrid,
  FileText,
  Clock,
  MapPin,
  Smartphone,
  Eye,
  Info,
  XCircle
} from 'lucide-react';

// Color Palette
const COLORS = {
  gold: '#67343c',
  black: '#000000',
  gray: '#9CA3AF',
  lightGray: '#F3F4F6',
  green: '#10B981',
  red: '#EF4444',
  blue: '#3B82F6'
};

const CHART_COLORS = [COLORS.gold, COLORS.black, COLORS.gray, COLORS.blue, COLORS.green];

// Dummy Data
const revenueData = [
  { date: '01 May', revenue: 45000, orders: 42, customers: 38 },
  { date: '05 May', revenue: 52000, orders: 48, customers: 45 },
  { date: '10 May', revenue: 48000, orders: 45, customers: 40 },
  { date: '15 May', revenue: 61000, orders: 58, customers: 52 },
  { date: '20 May', revenue: 55000, orders: 52, customers: 48 },
  { date: '25 May', revenue: 72000, orders: 65, customers: 60 },
  { date: '31 May', revenue: 68000, orders: 62, customers: 58 },
];

const categoryData = [
  { name: 'Dresses', revenue: 450000 },
  { name: 'Tops', revenue: 320000 },
  { name: 'Kurtas', revenue: 280000 },
  { name: 'Accessories', revenue: 150000 },
  { name: 'Footwear', revenue: 120000 },
];

const customerRetentionData = [
  { name: 'New', value: 65 },
  { name: 'Returning', value: 35 },
];

const hourlyData = [
  { hour: '00:00', orders: 12 }, { hour: '04:00', orders: 5 },
  { hour: '08:00', orders: 25 }, { hour: '12:00', orders: 85 },
  { hour: '16:00', orders: 65 }, { hour: '20:00', orders: 95 },
  { hour: '23:00', orders: 45 },
];

const paymentData = [
  { name: 'UPI', value: 55 },
  { name: 'Cards', value: 30 },
  { name: 'COD', value: 10 },
  { name: 'Net Banking', value: 5 },
];

const Analytics = () => {
  const [metricToggle, setMetricToggle] = useState('revenue');
  const [dateRange, setDateRange] = useState('Last 30 Days');

  const MetricCard = ({ title, value, change, isPositive, icon }) => (
    <div className="luxury-card p-6 flex flex-col justify-between h-36">
      <div className="flex justify-between items-start">
        <div className="p-2 bg-brand-ivory text-brand-wine rounded-sm">{icon}</div>
        <div className={`flex items-center gap-1 text-[10px] font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change}%
        </div>
      </div>
      <div>
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{title}</p>
        <p className="text-2xl font-serif font-black text-brand-charcoal">{value}</p>
      </div>
    </div>
  );

  const SectionHeader = ({ title, actions }) => (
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
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Analytics & Reports</h2>
          <p className="text-gray-500 mt-1">Deep dive into your business performance and customer behavior.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="relative group">
            <button className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-100 text-xs font-bold uppercase tracking-widest hover:border-black transition-all shadow-sm">
              <Calendar size={16} className="text-brand-wine" />
              {dateRange}
              <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
            </button>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-wine transition-all shadow-xl">
            <Download size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* SECTION 1: Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-12">
        <MetricCard title="Total Revenue" value="₹14,82,500" change="12.5" isPositive={true} icon={<TrendingUp size={20} />} />
        <MetricCard title="Total Orders" value="1,142" change="8.2" isPositive={true} icon={<ShoppingBag size={20} />} />
        <MetricCard title="Avg Order Value" value="₹1,298" change="2.4" isPositive={false} icon={<CreditCard size={20} />} />
        <MetricCard title="Conversion Rate" value="3.42%" change="1.1" isPositive={true} icon={<TrendingUp size={20} />} />
        <MetricCard title="Total Customers" value="842" change="5.8" isPositive={true} icon={<Users size={20} />} />
        <MetricCard title="Return Rate" value="1.2%" change="0.4" isPositive={false} icon={<ArrowDownRight size={20} />} />
      </div>

      {/* SECTION 2: Revenue Analytics */}
      <div className="luxury-card p-10 mb-12">
        <SectionHeader 
          title="Revenue & Performance Over Time" 
          actions={
            <div className="flex bg-brand-ivory p-1 rounded-sm">
              {['revenue', 'orders', 'customers'].map(m => (
                <button 
                  key={m}
                  onClick={() => setMetricToggle(m)}
                  className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                    metricToggle === m ? 'bg-white text-brand-charcoal shadow-sm' : 'text-gray-400 hover:text-brand-charcoal'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          }
        />
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.gold} stopOpacity={0.1}/>
                  <stop offset="95%" stopColor={COLORS.gold} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <Tooltip 
                contentStyle={{ borderRadius: '0', border: '1px solid #f0f0f0', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                formatter={(v) => metricToggle === 'revenue' ? `₹${v.toLocaleString()}` : v}
              />
              <Area 
                type="monotone" 
                dataKey={metricToggle} 
                stroke={COLORS.gold} 
                fillOpacity={1} 
                fill="url(#colorMetric)" 
                strokeWidth={3}
                dot={{ r: 4, fill: COLORS.gold, strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 mb-12">
        {/* SECTION 3: Product Analytics */}
        <div className="space-y-12">
          <div className="luxury-card p-8">
            <SectionHeader title="Category Performance" />
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#000', fontSize: 11, fontWeight: 'bold' }} width={100} />
                  <Tooltip cursor={{ fill: '#fafafa' }} formatter={(v) => `₹${v.toLocaleString()}`} />
                  <Bar dataKey="revenue" fill={COLORS.black} radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="luxury-card p-8">
            <SectionHeader title="Top Selling Products" />
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-50 text-[10px] uppercase tracking-widest text-gray-400">
                    <th className="py-4 font-semibold">Rank</th>
                    <th className="py-4 font-semibold">Product</th>
                    <th className="py-4 font-semibold text-center">Units</th>
                    <th className="py-4 font-semibold text-right">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map(i => (
                    <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-brand-ivory/50 transition-all">
                      <td className="py-4 text-xs font-bold text-brand-wine">#0{i}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-brand-ivory rounded-sm"></div>
                          <div>
                            <p className="text-xs font-bold text-brand-charcoal uppercase">Silk Saree {i}</p>
                            <p className="text-[9px] text-gray-400 uppercase">Dresses</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-center text-xs font-bold">{120 - i*20}</td>
                      <td className="py-4 text-right text-xs font-bold text-brand-charcoal">₹{(45000 - i*5000).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* SECTION 4: Customer Analytics */}
        <div className="space-y-12">
          <div className="luxury-card p-8">
            <SectionHeader title="Customer Retention" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={customerRetentionData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      <Cell fill={COLORS.gold} />
                      <Cell fill={COLORS.black} />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-brand-wine"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">New Customers</span>
                  </div>
                  <span className="text-sm font-black text-brand-charcoal">65%</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-brand-charcoal"></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Returning</span>
                  </div>
                  <span className="text-sm font-black text-brand-charcoal">35%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="luxury-card p-8">
            <SectionHeader title="Geography (Top Cities)" />
            <div className="space-y-6">
              {[
                { city: 'Mumbai', orders: 450, percentage: 85 },
                { city: 'Delhi NCR', orders: 380, percentage: 70 },
                { city: 'Bangalore', orders: 310, percentage: 60 },
                { city: 'Hyderabad', orders: 240, percentage: 45 },
              ].map((loc, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-brand-charcoal uppercase tracking-widest">{loc.city}</span>
                    <span className="text-[10px] font-bold text-gray-400">{loc.orders} Orders</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-wine rounded-full transition-all duration-1000"
                      style={{ width: `${loc.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: Order Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <div className="luxury-card p-8">
          <SectionHeader title="Hourly Order Volume" />
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <Tooltip cursor={{ fill: '#fafafa' }} />
                <Bar dataKey="orders" fill={COLORS.gold} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="luxury-card p-8">
          <SectionHeader title="Orders by Status" />
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={[
                    { name: 'Delivered', value: 75 },
                    { name: 'Pending', value: 15 },
                    { name: 'Cancelled', value: 10 },
                  ]} 
                  outerRadius={100} 
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {CHART_COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SECTION 6: Payment Analytics */}
      <div className="luxury-card p-10 mb-12">
        <SectionHeader title="Payment Ecosystem Insights" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center justify-center p-8 bg-brand-ivory rounded-sm text-center">
            <CreditCard size={32} className="text-brand-wine mb-4" />
            <p className="text-3xl font-black text-brand-charcoal">85%</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2">Prepaid vs COD Ratio</p>
          </div>
          <div className="flex flex-col items-center justify-center p-8 bg-brand-ivory rounded-sm text-center">
            <XCircle size={32} className="text-red-500 mb-4" />
            <p className="text-3xl font-black text-brand-charcoal">2.4%</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2">Failed Payment Rate</p>
          </div>
          <div className="flex flex-col items-center justify-center p-8 bg-brand-ivory rounded-sm text-center">
            <Clock size={32} className="text-blue-500 mb-4" />
            <p className="text-3xl font-black text-brand-charcoal">4.2 hrs</p>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2">Avg Fulfillment Time</p>
          </div>
        </div>
      </div>

      {/* SECTION 7: Custom Report Builder */}
      <div className="luxury-card p-10 border-2 border-brand-wine/20 bg-brand-wine/[0.02]">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-3 bg-brand-wine text-white rounded-sm shadow-lg">
            <FileText size={24} />
          </div>
          <div>
            <h3 className="text-xl font-serif font-black text-brand-charcoal">Custom Report Builder</h3>
            <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Select dimensions and metrics to generate a bespoke report.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal mb-4">1. Select Metrics</p>
              <div className="space-y-3">
                {['Revenue', 'Orders', 'AOV', 'Conversion Rate', 'Customers'].map(m => (
                  <label key={m} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 accent-black" defaultChecked={m === 'Revenue'} />
                    <span className="text-xs font-bold text-gray-600 group-hover:text-brand-charcoal transition-colors">{m}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal mb-4">2. Select Dimensions</p>
              <select className="w-full px-4 py-3 bg-white border border-gray-100 text-xs font-bold uppercase tracking-widest focus:border-brand-wine focus:outline-none">
                <option>By Day</option>
                <option>By Week</option>
                <option>By Month</option>
                <option>By Category</option>
                <option>By Product</option>
              </select>
            </div>
            <button className="w-full py-4 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-wine transition-all shadow-xl">
              Generate Report
            </button>
          </div>

          <div className="lg:col-span-3 bg-white border border-gray-100 p-8 flex flex-col items-center justify-center text-center opacity-40">
            <LayoutGrid size={48} className="text-gray-200 mb-6" />
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Report Preview will appear here after generation</p>
            <div className="mt-8 flex gap-4">
              <div className="w-32 h-2 bg-brand-ivory rounded-full"></div>
              <div className="w-20 h-2 bg-brand-ivory rounded-full"></div>
              <div className="w-40 h-2 bg-brand-ivory rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
