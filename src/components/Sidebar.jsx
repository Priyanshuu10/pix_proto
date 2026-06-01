import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ShoppingCart, 
  Users, 
  CreditCard, 
  Ticket, 
  BarChart, 
  Truck, 
  FileText, 
  Settings as LucideSettings 
} from 'lucide-react';

const Sidebar = ({ activePage, onNavigate, darkMode }) => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, id: 'dashboard' },
    { name: 'Products', icon: <ShoppingBag size={20} />, id: 'products' },
    { name: 'Orders', icon: <ShoppingCart size={20} />, id: 'orders' },
    { name: 'Customers', icon: <Users size={20} />, id: 'customers' },
    { name: 'Payments', icon: <CreditCard size={20} />, id: 'payments' },
    { name: 'Coupons', icon: <Ticket size={20} />, id: 'coupons' },
    { name: 'Analytics', icon: <BarChart size={20} />, id: 'analytics' },
    { name: 'Shipping', icon: <Truck size={20} />, id: 'shipping' },
    { name: 'Content', icon: <FileText size={20} />, id: 'content' },
    { name: 'Settings', icon: <LucideSettings size={20} />, id: 'settings' },
  ];

  return (
    <aside className={`w-64 ${darkMode ? 'bg-black' : 'bg-[#2d2525]'} text-white h-screen fixed left-0 top-0 z-40 flex flex-col pt-20 transition-colors duration-300 shadow-2xl`}>
      <nav className="flex-1 overflow-y-auto py-6">
        <ul>
          {menuItems.map((item) => (
            <li key={item.id} className="mb-2 px-4">
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 transition-all duration-200 rounded-lg ${
                  activePage === item.id 
                    ? 'bg-[#67343c] text-white shadow-lg' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.icon}
                <span className="font-bold tracking-wide text-xs uppercase">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className={`p-4 border-t ${darkMode ? 'border-gray-800' : 'border-white/10'} text-xs text-gray-500 text-center`}>
        &copy; 2026 Saurene Luxury
      </div>
    </aside>
  );
};

export default Sidebar;
