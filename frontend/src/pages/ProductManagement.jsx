
import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';
import Toast from '../components/Toast';

const API_URL = 'http://127.0.0.1:8000/api/v1/products';

const ProductManagement = () => {
  const [view, setView] = useState('list');
  const [editingProduct, setEditingProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleAddProduct = () => {
    setEditingProduct(null);
    setView('form');
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setView('form');
  };

  const handleBack = () => {
    setView('list');
    setEditingProduct(null);
  };

  const handleSave = async (productData) => {
    const payload = {
      name: productData.name,
      description: productData.description,
      category: productData.category,
      sub_category: productData.subCategory || null,
      sku: productData.sku,
      url_slug: productData.urlSlug,
      original_price: Number(productData.originalPrice),
      discounted_price: productData.discountedPrice === '' ? null : Number(productData.discountedPrice),
      tax_rate: Number(productData.taxRate),
      gst_included: productData.gstIncluded,
      stock: Number(productData.stock),
      low_stock_threshold: Number(productData.lowStockThreshold),
      status: productData.status,
      tags: productData.tags,
      sizes: productData.sizes,
      colors: productData.colors,
      images: [],
      weight: productData.weight === '' ? null : Number(productData.weight),
      length: productData.length === '' ? null : Number(productData.length),
      width: productData.width === '' ? null : Number(productData.width),
      height: productData.height === '' ? null : Number(productData.height),
      is_fragile: productData.isFragile,
      meta_title: productData.metaTitle || null,
      meta_description: productData.metaDescription || null,
    };

    try {
      const isEditing = Boolean(editingProduct);

      const response = await fetch(
        isEditing ? `${API_URL}/${editingProduct.id}` : `${API_URL}/`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof result.detail === 'string'
            ? result.detail
            : JSON.stringify(result.detail || result)
        );
      }

      setToastMessage(
        `Product ${isEditing ? 'updated' : 'created'} successfully!`
      );
      setEditingProduct(null);
      setView('list');
    } catch (error) {
      setToastMessage(`Error: ${error.message}`);
    }
  };

  return (
    <div className="bg-brand-ivory min-h-screen relative">
      {view === 'list' ? (
        <ProductList
          onAddProduct={handleAddProduct}
          onEditProduct={handleEditProduct}
          onNotify={setToastMessage}
        />
      ) : (
        <ProductForm
          product={editingProduct}
          onBack={handleBack}
          onSave={handleSave}
        />
      )}

      {toastMessage && (
        <Toast
          message={toastMessage}
          onClose={() => setToastMessage('')}
        />
      )}
    </div>
  );
};

export default ProductManagement;