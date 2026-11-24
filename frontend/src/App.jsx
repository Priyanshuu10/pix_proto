import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import OrdersChart from './components/OrdersChart';
import RecentOrders from './components/RecentOrders';
import LowStockAlerts from './components/LowStockAlerts';
import TopSellingProducts from './components/TopSellingProducts';
import ProductManagement from './pages/ProductManagement';
import OrderManagement from './pages/OrderManagement';
import CustomerManagement from './pages/CustomerManagement';
import Payments from './pages/Payments';
import CouponManagement from './pages/CouponManagement';
import Analytics from './pages/Analytics';
import ShippingManagement from './pages/ShippingManagement';
import ContentManagement from './pages/ContentManagement';
import Settings from './pages/Settings';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  };

  const renderContent = () => {
    if (activePage === 'products') {
      return <ProductManagement />;
    }
    if (activePage === 'orders') {
      return <OrderManagement />;
    }
    if (activePage === 'customers') {
      return <CustomerManagement />;
    }
    if (activePage === 'payments') {
      return <Payments />;
    }
    if (activePage === 'coupons') {
      return <CouponManagement />;
    }
    if (activePage === 'analytics') {
      return <Analytics />;
    }
    if (activePage === 'shipping') {
      return <ShippingManagement />;
    }
    if (activePage === 'content') {
      return <ContentManagement />;
    }
    if (activePage === 'settings') {
      return <Settings />;
    }

    return (
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Dashboard Overview</h2>
          <p className="text-gray-500 mt-1">Welcome back, Alexander. Here's what's happening today.</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Revenue" 
            value="₹12,84,500" 
            change="12.5" 
            isPositive={true} 
          />
          <StatCard 
            title="Total Orders" 
            value="1,284" 
            change="8.2" 
            isPositive={true} 
          />
          <StatCard 
            title="Total Customers" 
            value="842" 
            change="2.4" 
            isPositive={false} 
          />
          <StatCard 
            title="Pending Orders" 
            value="14" 
            isHighlight={14 > 10} 
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <RevenueChart />
          <OrdersChart />
        </div>

        {/* Lower Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          <div className="xl:col-span-2">
            <RecentOrders />
          </div>
          <div className="flex flex-col gap-6">
            <LowStockAlerts />
            <TopSellingProducts />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark-theme' : ''} bg-[#f7f3ed] text-[#2d2525] transition-colors duration-300`}>
      <Sidebar activePage={activePage} onNavigate={setActivePage} darkMode={darkMode} />
      <TopBar darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />
      
      <main className="ml-64 pt-24 p-8">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
