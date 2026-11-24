import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Mon', orders: 120 },
  { name: 'Tue', orders: 150 },
  { name: 'Wed', orders: 140 },
  { name: 'Thu', orders: 190 },
  { name: 'Fri', orders: 170 },
  { name: 'Sat', orders: 210 },
  { name: 'Sun', orders: 230 },
];

const OrdersChart = () => {
  return (
    <div className="h-[400px] w-full p-6 luxury-card">
      <h3 className="text-lg font-semibold mb-6">Orders Per Day</h3>
      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <Tooltip 
            cursor={{ fill: '#fafafa' }}
            contentStyle={{ borderRadius: '0', border: '1px solid #f0f0f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend iconType="rect" wrapperStyle={{ paddingTop: '20px' }} />
          <Bar 
            dataKey="orders" 
            fill="#000000" 
            radius={[2, 2, 0, 0]} 
            name="Daily Orders"
            barSize={30}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default OrdersChart;
