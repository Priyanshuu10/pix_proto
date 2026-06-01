import React, { useState } from 'react';
import OrdersList from '../components/OrdersList';
import OrderDetail from '../components/OrderDetail';
import Toast from '../components/Toast';

const OrderManagement = () => {
  const [view, setView] = useState('list'); // 'list' or 'detail'
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setView('detail');
  };

  const handleBack = () => {
    setView('list');
    setSelectedOrder(null);
  };

  const handleUpdateStatus = (newStatus) => {
    setToastMessage(`Order status updated to ${newStatus} successfully!`);
  };

  const handleSendTracking = () => {
    setToastMessage('Tracking information sent to customer via SMS & Email!');
  };

  return (
    <div className="bg-brand-ivory min-h-screen relative">
      {view === 'list' ? (
        <OrdersList onViewOrder={handleViewOrder} />
      ) : (
        <OrderDetail 
          order={selectedOrder} 
          onBack={handleBack} 
          onUpdateStatus={handleUpdateStatus}
          onSendTracking={handleSendTracking}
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

export default OrderManagement;
