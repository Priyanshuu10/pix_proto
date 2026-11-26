
import React, { useEffect, useState } from 'react';
import {
  Search,
  Edit2,
  Trash2,
} from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000/api/v1/products/';

const ProductList = ({ onAddProduct, onEditProduct, onNotify }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('Newest');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // ==========================================
  // FETCH PRODUCTS
  // ==========================================

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Unable to fetch products from the server.');
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ==========================================
  // SEARCH AND FILTER PRODUCTS
  // ==========================================

  const filteredProducts = products.filter((product) => {
    const search = searchQuery.toLowerCase().trim();

    const matchesSearch =
      (product.name || '').toLowerCase().includes(search) ||
      (product.sku || '').toLowerCase().includes(search);

    const matchesCategory =
      categoryFilter === 'All' ||
      product.category === categoryFilter;

    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Out of Stock'
        ? Number(product.stock) === 0
        : product.status === statusFilter);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // ==========================================
  // SORT PRODUCTS
  // ==========================================

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'Price Low-High':
        return (
          Number(a.original_price) - Number(b.original_price)
        );

      case 'Price High-Low':
        return (
          Number(b.original_price) - Number(a.original_price)
        );

      case 'Oldest':
        return (
          new Date(a.created_at || 0).getTime() -
          new Date(b.created_at || 0).getTime()
        );

      case 'Newest':
      default:
        return (
          new Date(b.created_at || 0).getTime() -
          new Date(a.created_at || 0).getTime()
        );
    }
  });

  // ==========================================
  // SELECT PRODUCTS
  // ==========================================

  const toggleSelectAll = () => {
    const visibleIds = sortedProducts.map((product) => product.id);

    const allSelected =
      visibleIds.length > 0 &&
      visibleIds.every((id) => selectedProducts.includes(id));

    if (allSelected) {
      setSelectedProducts((previous) =>
        previous.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedProducts((previous) =>
        [...new Set([...previous, ...visibleIds])]
      );
    }
  };

  const toggleSelectProduct = (id) => {
    setSelectedProducts((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // ==========================================
  // DELETE PRODUCTS
  // ==========================================

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;

    try {
      const response = await fetch(
        `${API_URL}${productToDelete.id}`,
        {
          method: 'DELETE',
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || 'Could not delete product.'
        );
      }

      setProducts((previous) =>
        previous.filter((p) => p.id !== productToDelete.id)
      );

      setSelectedProducts((previous) =>
        previous.filter((id) => id !== productToDelete.id)
      );

      onNotify?.('Product deleted successfully!');
    } catch (err) {
      onNotify?.(`Error: ${err.message}`);
    } finally {
      setShowDeleteModal(false);
      setProductToDelete(null);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="p-8">

      {/* PAGE HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">
            Product Management
          </h2>
          <p className="text-gray-500 mt-1">
            Manage your luxury inventory and products.
          </p>
        </div>

        <button
          onClick={onAddProduct}
          className="bg-brand-charcoal text-white px-6 py-3 font-semibold uppercase tracking-widest text-sm hover:bg-brand-wine transition-colors flex items-center gap-2"
        >
          Add New Product
        </button>
      </div>

      {/* SEARCH, FILTERS AND SORTING */}
      <div className="luxury-card p-6 mb-6 flex flex-wrap gap-4 items-center justify-between">

        <div className="flex flex-wrap gap-4 items-center flex-1">

          {/* SEARCH */}
          <div className="relative w-72">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine w-full text-sm"
            />
          </div>

          {/* CATEGORY FILTER */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm"
          >
            <option value="All">All Categories</option>
            <option value="Tops">Tops</option>
            <option value="Bottoms">Bottoms</option>
            <option value="Dresses">Dresses</option>
            <option value="Kurtas">Kurtas</option>
            <option value="Accessories">Accessories</option>
            <option value="Co-ords">Co-ords</option>
          </select>

          {/* STATUS FILTER */}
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

        {/* SORT BY */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter">
            Sort By:
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-brand-ivory border border-gray-100 focus:outline-none focus:border-brand-wine text-sm font-medium"
          >
            <option value="Newest">Newest</option>
            <option value="Oldest">Oldest</option>
            <option value="Price Low-High">Price: Low to High</option>
            <option value="Price High-Low">Price: High to Low</option>
          </select>
        </div>

      </div>

      {/* SELECTED PRODUCTS */}
      {selectedProducts.length > 0 && (
        <div className="bg-brand-charcoal text-white p-4 mb-6 flex items-center justify-between">
          <span className="text-sm font-medium tracking-wide">
            {selectedProducts.length} items selected
          </span>

          <button
            onClick={() => setSelectedProducts([])}
            className="text-xs uppercase tracking-widest font-bold hover:text-brand-wine"
          >
            Clear Selection
          </button>
        </div>
      )}

      {/* PRODUCT TABLE */}
      <div className="luxury-card overflow-hidden">

        {loading ? (
          <div className="p-12 text-center text-gray-500">
            Loading products...
          </div>
        ) : error ? (
          <div className="p-12 text-center">
            <p className="text-red-600 mb-4">{error}</p>

            <button
              onClick={fetchProducts}
              className="px-5 py-2 bg-brand-charcoal text-white text-sm"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">

                <thead>
                  <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500">

                    <th className="py-4 px-6 w-10">
                      <input
                        type="checkbox"
                        checked={
                          sortedProducts.length > 0 &&
                          sortedProducts.every((p) =>
                            selectedProducts.includes(p.id)
                          )
                        }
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
                  {sortedProducts.map((product) => {

                    const originalPrice = Number(product.original_price);

                    const discountedPrice =
                      product.discounted_price == null
                        ? originalPrice
                        : Number(product.discounted_price);

                    const status =
                      Number(product.stock) === 0
                        ? 'Out of Stock'
                        : product.status;

                    return (
                      <tr
                        key={product.id}
                        className="table-row-alternate hover:bg-brand-ivory transition-colors group"
                      >

                        {/* CHECKBOX */}
                        <td className="py-4 px-6">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.id)}
                            onChange={() => toggleSelectProduct(product.id)}
                            className="w-4 h-4 accent-black"
                          />
                        </td>

                        {/* PRODUCT */}
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 bg-gray-100 overflow-hidden border border-gray-100">
                              {product.images?.[0] ? (
                                <img
                                  src={product.images[0]}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                                  No image
                                </div>
                              )}
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-brand-charcoal">
                                {product.name}
                              </p>

                              <p className="text-[10px] text-gray-400 uppercase tracking-tighter">
                                SKU: {product.sku}
                              </p>
                            </div>

                          </div>
                        </td>

                        {/* CATEGORY */}
                        <td className="py-4 px-4 text-sm text-gray-600">
                          {product.category}
                        </td>

                        {/* PRICE */}
                        <td className="py-4 px-4">
                          <div className="text-sm font-bold text-brand-charcoal">
                            ₹{discountedPrice.toLocaleString('en-IN')}
                          </div>

                          {discountedPrice < originalPrice && (
                            <div className="text-[10px] text-gray-400 line-through">
                              ₹{originalPrice.toLocaleString('en-IN')}
                            </div>
                          )}
                        </td>

                        {/* STOCK */}
                        <td className="py-4 px-4">
                          <span
                            className={`text-sm font-medium ${
                              product.stock < product.low_stock_threshold
                                ? 'text-red-500 font-bold'
                                : 'text-gray-600'
                            }`}
                          >
                            {product.stock}
                          </span>

                          {product.stock > 0 &&
                            product.stock < product.low_stock_threshold && (
                              <span className="ml-2 px-2 py-0.5 bg-red-50 text-red-500 text-[10px] font-bold uppercase tracking-tighter border border-red-100">
                                Low
                              </span>
                            )}

                          {Number(product.stock) === 0 && (
                            <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-tighter">
                              Out
                            </span>
                          )}
                        </td>

                        {/* STATUS */}
                        <td className="py-4 px-4">
                          <span
                            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                              status === 'Active'
                                ? 'bg-green-50 text-green-700 border border-green-100'
                                : status === 'Draft'
                                  ? 'bg-brand-ivory text-gray-600 border border-gray-100'
                                  : 'bg-red-50 text-red-700 border border-red-100'
                            }`}
                          >
                            {status}
                          </span>
                        </td>

                        {/* ACTIONS */}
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
                    );
                  })}

                  {sortedProducts.length === 0 && (
                    <tr>
                      <td colSpan="7" className="py-12 text-center text-gray-500">
                        No products found.
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>

            {/* TABLE FOOTER */}
            <div className="p-6 border-t border-gray-100 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing {sortedProducts.length} of {products.length} products
              </p>
            </div>
          </>
        )}

      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/60 backdrop-blur-sm px-4">
          <div className="bg-white p-8 max-w-md w-full animate-in zoom-in-95 duration-200 rounded-none shadow-2xl">

            <h3 className="text-xl font-serif font-bold text-brand-charcoal mb-2">
              Delete Product?
            </h3>

            <p className="text-gray-500 mb-8 leading-relaxed">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-brand-charcoal">
                "{productToDelete?.name}"
              </span>
              ? This action cannot be undone.
            </p>

            <div className="flex gap-4">

              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setProductToDelete(null);
                }}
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