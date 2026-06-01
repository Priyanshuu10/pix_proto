import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';
import Toast from '../components/Toast';

const ProductManagement = () => {
  const [view, setView] = useState('list'); // 'list' or 'form'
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

  const handleSave = (productData) => {
    console.log('Saving product:', productData);
    setToastMessage(`Product ${editingProduct ? 'updated' : 'published'} successfully!`);
    setView('list');
    setEditingProduct(null);
  };

  return (
    <div className="bg-brand-ivory min-h-screen relative">
      {view === 'list' ? (
        <ProductList 
          onAddProduct={handleAddProduct} 
          onEditProduct={handleEditProduct} 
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
