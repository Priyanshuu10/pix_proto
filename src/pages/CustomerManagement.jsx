import React, { useState } from 'react';
import CustomerList from '../components/CustomerList';
import CustomerProfile from '../components/CustomerProfile';
import Toast from '../components/Toast';

const CustomerManagement = () => {
  const [view, setView] = useState('list'); // 'list' or 'profile'
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleViewProfile = (customer) => {
    setSelectedCustomer(customer);
    setView('profile');
  };

  const handleBack = () => {
    setView('list');
    setSelectedCustomer(null);
  };

  const handleBlock = () => {
    setToastMessage(`Customer ${selectedCustomer?.name} has been ${selectedCustomer?.status === 'Active' ? 'blocked' : 'unblocked'} successfully.`);
  };

  const handleSendEmail = () => {
    setToastMessage(`Draft email prepared for ${selectedCustomer?.email}`);
  };

  return (
    <div className="bg-brand-ivory min-h-screen relative">
      {view === 'list' ? (
        <CustomerList onViewProfile={handleViewProfile} />
      ) : (
        <CustomerProfile 
          customer={selectedCustomer} 
          onBack={handleBack} 
          onBlock={handleBlock}
          onSendEmail={handleSendEmail}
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

export default CustomerManagement;
