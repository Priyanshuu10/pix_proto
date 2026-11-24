import React from 'react';
import { AlertTriangle } from 'lucide-react';

const lowStockItems = [
  { id: 1, name: 'Silk Pocket Square', stock: 4, img: 'https://via.placeholder.com/40' },
  { id: 2, name: 'Gold Cufflinks', stock: 7, img: 'https://via.placeholder.com/40' },
  { id: 3, name: 'Leather Belt', stock: 2, img: 'https://via.placeholder.com/40' },
];

const LowStockAlerts = () => {
  return (
    <div className="luxury-card p-6 h-full">
      <div className="flex items-center gap-2 mb-6">
        <AlertTriangle className="text-orange-500" size={20} />
        <h3 className="text-lg font-semibold">Low Stock Alerts</h3>
      </div>
      
      <div className="space-y-4">
        {lowStockItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-3 border border-gray-50 hover:border-brand-wine transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-sm overflow-hidden border border-gray-200">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover opacity-60" />
              </div>
              <div>
                <p className="text-sm font-medium text-brand-charcoal">{item.name}</p>
                <p className="text-xs text-red-500 font-semibold">{item.stock} units left</p>
              </div>
            </div>
            <button className="px-3 py-1 text-[10px] bg-brand-charcoal text-white uppercase tracking-widest hover:bg-brand-wine transition-colors">
              Restock
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowStockAlerts;
