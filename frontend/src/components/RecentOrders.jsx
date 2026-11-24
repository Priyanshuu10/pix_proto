import React from 'react';

const orders = [
  { id: '#ORD-7721', customer: 'Sophia Loren', product: 'Silk Evening Gown', amount: '₹42,500', status: 'Delivered', date: 'Oct 12, 2023' },
  { id: '#ORD-7722', customer: 'James Vane', product: 'Leather Chelsea Boots', amount: '₹12,800', status: 'Pending', date: 'Oct 13, 2023' },
  { id: '#ORD-7723', customer: 'Isabella Ross', product: 'Cashmere Scarf', amount: '₹8,900', status: 'Shipped', date: 'Oct 13, 2023' },
  { id: '#ORD-7724', customer: 'Marcus Aurelius', product: 'Tailored Blazer', amount: '₹24,500', status: 'Confirmed', date: 'Oct 14, 2023' },
  { id: '#ORD-7725', customer: 'Elena Gilbert', product: 'Velvet Clutch', amount: '₹6,200', status: 'Cancelled', date: 'Oct 14, 2023' },
];

const getStatusStyles = (status) => {
  switch (status) {
    case 'Pending': return 'bg-yellow-100 text-yellow-700';
    case 'Confirmed': return 'bg-blue-100 text-blue-700';
    case 'Shipped': return 'bg-purple-100 text-purple-700';
    case 'Delivered': return 'bg-green-100 text-green-700';
    case 'Cancelled': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const RecentOrders = () => {
  return (
    <div className="luxury-card p-6 overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Recent Orders</h3>
        <button className="text-brand-wine text-sm font-medium hover:underline">View All</button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500">
              <th className="py-4 px-4 font-semibold">Order ID</th>
              <th className="py-4 px-4 font-semibold">Customer</th>
              <th className="py-4 px-4 font-semibold">Product</th>
              <th className="py-4 px-4 font-semibold">Amount</th>
              <th className="py-4 px-4 font-semibold">Status</th>
              <th className="py-4 px-4 font-semibold">Date</th>
              <th className="py-4 px-4 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="table-row-alternate hover:bg-brand-ivory transition-colors group">
                <td className="py-4 px-4 text-sm font-medium text-brand-charcoal">{order.id}</td>
                <td className="py-4 px-4 text-sm text-gray-600">{order.customer}</td>
                <td className="py-4 px-4 text-sm text-gray-600">{order.product}</td>
                <td className="py-4 px-4 text-sm font-semibold text-brand-charcoal">{order.amount}</td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${getStatusStyles(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-sm text-gray-500">{order.date}</td>
                <td className="py-4 px-4">
                  <button className="px-4 py-1 text-xs border border-black hover:bg-brand-charcoal hover:text-white transition-all uppercase tracking-widest">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
