import React, { useState } from 'react';
import { Search, Filter, Edit2, Trash2, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

const dummyProducts = [
  { id: 1, name: 'Midnight Velvet Suit', category: 'Co-ords', price: 15500, discountedPrice: 12500, stock: 24, status: 'Active', image: 'https://via.placeholder.com/40' },
  { id: 2, name: 'Silk Slip Dress', category: 'Dresses', price: 8900, discountedPrice: 7200, stock: 8, status: 'Active', image: 'https://via.placeholder.com/40' },
  { id: 3, name: 'Crystal Clutch', category: 'Accessories', price: 4500, discountedPrice: 4500, stock: 15, status: 'Draft', image: 'https://via.placeholder.com/40' },
  { id: 4, name: 'Leather Chelsea Boots', category: 'Accessories', price: 12800, discountedPrice: 9900, stock: 0, status: 'Out of Stock', image: 'https://via.placeholder.com/40' },
  { id: 5, name: 'Tailored Blazer', category: 'Tops', price: 18500, discountedPrice: 16500, stock: 12, status: 'Active', image: 'https://via.placeholder.com/40' },
  { id: 6, name: 'Lace Evening Gown', category: 'Dresses', price: 25000, discountedPrice: 22000, stock: 5, status: 'Active', image: 'https://via.placeholder.com/40' },
  { id: 7, name: 'Cashmere Scarf', category: 'Accessories', price: 6500, discountedPrice: 5800, stock: 45, status: 'Active', image: 'https://via.placeholder.com/40' },
  { id: 8, name: 'Satin Trousers', category: 'Bottoms', price: 7500, discountedPrice: 6200, stock: 18, status: 'Active', image: 'https://via.placeholder.com/40' },
  { id: 9, name: 'Gold Cufflinks', category: 'Accessories', price: 3200, discountedPrice: 3200, stock: 3, status: 'Active', image: 'https://via.placeholder.com/40' },
  { id: 10, name: 'Velvet Headband', category: 'Accessories', price: 1800, discountedPrice: 1500, stock: 60, status: 'Draft', image: 'https://via.placeholder.com/40' },
];

const ProductList = ({ onAddProduct, onEditProduct }) => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const toggleSelectAll = () => {
    if (selectedProducts.length === dummyProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(dummyProducts.map(p => p.id));
    }
  };

  const toggleSelectProduct = (id) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts(selectedProducts.filter(item => item !== id));
    } else {
      setSelectedProducts([...selectedProducts, id]);
    }
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    // In a real app, delete logic here
    setShowDeleteModal(false);
    setProductToDelete(null);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Product Management</h2>
          <p className="text-gray-500 mt-1">Manage your luxury inventory and products.</p>
        </div>
        <button 
          onClick={onAddProduct}
          className="bg-brand-charcoal text-white px-6 py-3 font-semibold uppercase tracking-widest text-sm hover:bg-brand-wine transition-colors flex items-center gap-2"
        >
          Add New Product
        </button>
      </div>

      {/* Filters & Search */}
      <div className="luxury-card p-6 mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center flex-1">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine w-full text-sm"
            />
          </div>
          
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
          >
            <option value="All">All Categories</option>
            <option value="Tops">Tops</option>
            <option value="Bottoms">Bottoms</option>
            <option value="Dresses">Dresses</option>
            <option value="Accessories">Accessories</option>
            <option value="Co-ords">Co-ords</option>
          </select>

          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Sort By:</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm font-medium"
          >
            <option value="Newest">Newest</option>
            <option value="Price Low-High">Price Low-High</option>
            <option value="Price High-Low">Price High-Low</option>
            <option value="Most Sold">Most Sold</option>
          </select>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedProducts.length > 0 && (
        <div className="bg-brand-charcoal text-white p-4 mb-6 flex items-center justify-between animate-in fade-in slide-in-from-top-4">
          <span className="text-sm font-medium tracking-wide">
            {selectedProducts.length} items selected
          </span>
          <div className="flex gap-4">
            <button className="text-xs uppercase tracking-widest font-bold hover:text-brand-wine transition-colors">Mark as Active</button>
            <button className="text-xs uppercase tracking-widest font-bold hover:text-brand-wine transition-colors">Mark as Draft</button>
            <button className="text-xs uppercase tracking-widest font-bold text-red-400 hover:text-red-500 transition-colors">Delete Selected</button>
          </div>
        </div>
      )}

      {/* Product Table */}
      <div className="luxury-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500">
              <th className="py-4 px-6 w-10">
                <input 
                  type="checkbox" 
                  checked={selectedProducts.length === dummyProducts.length}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 accent-black" 
                />
              </th>
              <th className="py-4 px-4 font-semibold">Product</th>
              <th className="py-4 px-4 font-semibold">Category</th>
              <th className="py-4 px-4 font-semibold">Price</th>
              <th className="py-4 px-4 font-semibold">Stock</th>
              <th className="py-4 px-4 font-semibold">Status</th>
              <th className="py-4 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dummyProducts.map((product) => (
              <tr key={product.id} className="table-row-alternate hover:bg-brand-ivory transition-colors group">
                <td className="py-4 px-6">
                  <input 
                    type="checkbox" 
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => toggleSelectProduct(product.id)}
                    className="w-4 h-4 accent-black" 
                  />
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 overflow-hidden border border-gray-100">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-60" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-charcoal">{product.name}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-tighter">SKU: SAU-{1000 + product.id}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-gray-600">{product.category}</td>
                <td className="py-4 px-4">
                  <div className="text-sm font-bold text-brand-charcoal">₹{product.discountedPrice.toLocaleString()}</div>
                  {product.discountedPrice < product.price && (
                    <div className="text-[10px] text-gray-400 line-through">₹{product.price.toLocaleString()}</div>
                  )}
                </td>
                <td className="py-4 px-4">
                  <span className={`text-sm font-medium ${product.stock < 10 ? 'text-red-500 font-bold' : 'text-gray-600'}`}>
                    {product.stock}
                  </span>
                  {product.stock < 10 && product.stock > 0 && (
                    <span className="ml-2 px-2 py-0.5 bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-tighter border border-red-100">
                      Low
                    </span>
                  )}
                  {product.stock === 0 && (
                    <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-tighter">
                      Out
                    </span>
                  )}
                </td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                    product.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-100' : 
                    product.status === 'Draft' ? 'bg-brand-ivory text-gray-600 border border-gray-100' :
                    'bg-red-50 text-red-700 border border-red-100'
                  }`}>
                    {product.status}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => onEditProduct(product)}
                      className="p-2 text-gray-400 hover:text-brand-charcoal hover:bg-gray-100 transition-all"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteClick(product)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="p-6 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1 to 10 of 124 products</p>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-100 text-gray-400 hover:border-black hover:text-brand-charcoal transition-all">
              <ChevronLeft size={18} />
            </button>
            <button className="px-4 py-2 border border-black bg-brand-charcoal text-white text-xs font-bold">1</button>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">2</button>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">3</button>
            <span className="px-2 text-gray-400">...</span>
            <button className="px-4 py-2 border border-gray-100 hover:border-black text-xs font-bold">13</button>
            <button className="p-2 border border-gray-100 text-gray-400 hover:border-black hover:text-brand-charcoal transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/60 backdrop-blur-sm px-4">
          <div className="bg-white p-8 max-w-md w-full animate-in zoom-in-95 duration-200 rounded-none shadow-2xl">
            <h3 className="text-xl font-serif font-bold text-brand-charcoal mb-2">Delete Product?</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Are you sure you want to delete <span className="font-semibold text-brand-charcoal">"{productToDelete?.name}"</span>? 
              This action cannot be undone and will remove the product from the store.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 border border-gray-200 text-xs uppercase tracking-widest font-bold hover:border-black transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="flex-1 py-3 bg-red-600 text-white text-xs uppercase tracking-widest font-bold hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
