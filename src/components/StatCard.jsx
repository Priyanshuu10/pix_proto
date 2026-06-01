import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, isHighlight }) => {
  return (
    <div className={`p-6 luxury-card ${isHighlight ? 'border-brand-sand bg-brand-sand/10' : ''}`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-gray-500 text-xs font-black uppercase tracking-widest">{title}</h3>
      </div>
      
      <div className="flex items-end gap-3">
        <span className="text-3xl font-serif font-bold text-brand-charcoal dark:text-white">{value}</span>
        {change && (
          <div className={`flex items-center text-xs font-semibold mb-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            <span>{change}%</span>
          </div>
        )}
      </div>
      
      <div className="mt-4 w-full h-[2px] bg-gray-100 dark:bg-gray-800">
        <div 
          className={`h-full ${isHighlight ? 'bg-brand-sand' : 'bg-brand-wine'}`} 
          style={{ width: '65%' }}
        ></div>
      </div>
    </div>
  );
};

export default StatCard;
