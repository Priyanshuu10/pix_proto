import React from 'react';

const products = [
  { rank: 1, name: 'Midnight Velvet Suit', sold: 452, revenue: '₹5,42,400' },
  { rank: 2, name: 'Crystal Evening Clutch', sold: 389, revenue: '₹3,89,000' },
  { rank: 3, name: 'Satin Slip Dress', sold: 320, revenue: '₹2,56,000' },
  { rank: 4, name: 'Merino Wool Coat', sold: 215, revenue: '₹4,30,000' },
  { rank: 5, name: 'Oxford Leather Shoes', sold: 198, revenue: '₹2,37,600' },
];

const TopSellingProducts = () => {
  return (
    <div className="luxury-card p-6 h-full">
      <h3 className="text-lg font-semibold mb-6">Top Selling Products</h3>
      
      <div className="space-y-4">
        {products.map((product) => (
          <div key={product.rank} className="flex items-center gap-4">
            <div className="text-lg font-serif italic text-brand-wine w-6">
              #{product.rank}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-brand-charcoal">{product.name}</p>
              <p className="text-xs text-gray-500">{product.sold} units sold</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-brand-charcoal">{product.revenue}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 pt-4 border-t border-gray-100">
        <button className="w-full py-2 text-xs border border-gray-200 hover:border-black transition-all uppercase tracking-widest font-medium">
          Detailed Report
        </button>
      </div>
    </div>
  );
};

export default TopSellingProducts;
