import React, { useState } from 'react';
import CouponList from '../components/CouponList';
import CouponForm from '../components/CouponForm';
import Toast from '../components/Toast';

const CouponManagement = () => {
  const [view, setView] = useState('list'); // 'list' or 'form'
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleCreateNew = () => {
    setSelectedCoupon(null);
    setView('form');
  };

  const handleEdit = (coupon) => {
    setSelectedCoupon(coupon);
    setView('form');
  };

  const handleBack = () => {
    setView('list');
    setSelectedCoupon(null);
  };

  const handleSave = (data) => {
    setToastMessage(`Coupon ${data.code} has been published successfully!`);
    setTimeout(() => {
      setView('list');
    }, 1500);
  };

  return (
    <div className="bg-brand-ivory min-h-screen relative">
      {view === 'list' ? (
        <CouponList onCreateNew={handleCreateNew} onEdit={handleEdit} />
      ) : (
        <CouponForm 
          coupon={selectedCoupon} 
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

export default CouponManagement;
