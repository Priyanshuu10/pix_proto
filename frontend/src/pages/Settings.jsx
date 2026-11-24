import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Store, 
  Percent, 
  Bell, 
  Users, 
  Shield, 
  LayoutGrid, 
  Mail, 
  Globe, 
  Phone, 
  MapPin, 
  Camera, 
  CheckCircle, 
  AlertTriangle, 
  Lock, 
  Eye, 
  EyeOff, 
  Smartphone, 
  Monitor, 
  LogOut, 
  Trash2, 
  Plus, 
  ChevronRight, 
  X,
  Info,
  Edit2
} from 'lucide-react';
import Toast from '../components/Toast';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('General');
  const [toastMessage, setToastMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const menuItems = [
    { name: 'General', icon: <Globe size={18} /> },
    { name: 'Store Profile', icon: <Store size={18} /> },
    { name: 'Tax Configuration', icon: <Percent size={18} /> },
    { name: 'Notifications', icon: <Bell size={18} /> },
    { name: 'User Roles', icon: <Users size={18} /> },
    { name: 'Security', icon: <Shield size={18} /> },
    { name: 'Integrations', icon: <LayoutGrid size={18} /> },
    { name: 'Email Templates', icon: <Mail size={18} /> },
  ];

  const SectionTitle = ({ title, subtitle }) => (
    <div className="mb-10 border-b border-gray-100 pb-6">
      <h2 className="text-2xl font-serif font-black text-brand-charcoal uppercase tracking-tight">{title}</h2>
      {subtitle && <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-bold">{subtitle}</p>}
    </div>
  );

  const SectionHeader = ({ title }) => (
    <div className="flex items-center gap-4 mb-6 mt-10">
      <div className="h-[1px] flex-1 bg-gray-100"></div>
      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">{title}</h4>
      <div className="h-[1px] flex-1 bg-gray-100"></div>
    </div>
  );

  const FormLabel = ({ children, required }) => (
    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  );

  return (
    <div className="p-8 bg-brand-ivory min-h-screen">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Settings Sidebar */}
        <div className="w-full lg:w-72 space-y-2">
          <div className="luxury-card p-6 mb-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-brand-charcoal mb-1">Store Settings</h3>
            <p className="text-[10px] text-gray-400 uppercase">Fulfillment ID: SR-98234</p>
          </div>
          {menuItems.map(item => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center justify-between p-4 transition-all duration-300 ${
                activeTab === item.name 
                  ? 'bg-brand-charcoal text-white shadow-xl translate-x-2' 
                  : 'bg-white text-gray-400 hover:bg-brand-ivory hover:text-brand-charcoal'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={activeTab === item.name ? 'text-brand-wine' : ''}>{item.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest">{item.name}</span>
              </div>
              <ChevronRight size={14} className={activeTab === item.name ? 'opacity-100' : 'opacity-0'} />
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="flex-1 bg-white p-10 shadow-sm border border-gray-100 min-h-[800px]">
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            {/* GENERAL SETTINGS */}
            {activeTab === 'General' && (
              <div className="max-w-3xl">
                <SectionTitle title="General Settings" subtitle="Basic store information and global configurations" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="md:col-span-2 flex items-center gap-8 mb-4">
                    <div className="w-24 h-24 bg-white border border-gray-100 flex items-center justify-center group cursor-pointer relative overflow-hidden shadow-inner">
                      <img src="/logo-saurene.png" alt="Current Logo" className="w-16 h-16 object-contain" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white">
                        <Camera size={16} />
                        <p className="text-[6px] font-black uppercase mt-1">Change</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-brand-charcoal uppercase tracking-widest">Store Identity</h4>
                      <p className="text-[10px] text-gray-400 mt-1">Recommended: SVG or PNG (512x512)</p>
                    </div>
                  </div>
                  <div>
                    <FormLabel required>Store Name</FormLabel>
                    <input type="text" defaultValue="Saurene Luxury" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                  </div>
                  <div>
                    <FormLabel>Store Tagline</FormLabel>
                    <input type="text" defaultValue="Handcrafted Sustainable Silks" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                  </div>
                  <div>
                    <FormLabel required>Store Email</FormLabel>
                    <input type="email" defaultValue="concierge@saurene.com" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                  </div>
                  <div>
                    <FormLabel required>Store Phone</FormLabel>
                    <input type="text" defaultValue="+91 98234 12701" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                  </div>
                  <div className="md:col-span-2">
                    <FormLabel>Store Address</FormLabel>
                    <textarea rows={3} defaultValue="12th Floor, Oberoi Splendor, JVLR, Mumbai - 400060" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                  </div>
                  <div>
                    <FormLabel>Currency</FormLabel>
                    <select className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold outline-none">
                      <option>INR (₹)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                    </select>
                  </div>
                  <div>
                    <FormLabel>Timezone</FormLabel>
                    <select className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold outline-none">
                      <option>(GMT+05:30) Mumbai, Kolkata</option>
                      <option>(GMT+00:00) London</option>
                    </select>
                  </div>
                </div>

                <div className="p-6 bg-red-50 border border-red-100 mb-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="text-red-500" size={20} />
                      <div>
                        <p className="text-xs font-black text-red-900 uppercase">Maintenance Mode</p>
                        <p className="text-[10px] text-red-600 font-bold uppercase mt-1">Make storefront inaccessible to customers</p>
                      </div>
                    </div>
                    <div 
                      onClick={() => setMaintenanceMode(!maintenanceMode)}
                      className={`w-12 h-6 rounded-full relative cursor-pointer transition-all ${maintenanceMode ? 'bg-red-500' : 'bg-gray-200'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${maintenanceMode ? 'right-1' : 'left-1'}`}></div>
                    </div>
                  </div>
                </div>

                <button onClick={() => setToastMessage('General settings updated successfully!')} className="px-10 py-4 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-wine transition-all shadow-xl">Save Changes</button>
              </div>
            )}

            {/* TAX CONFIGURATION */}
            {activeTab === 'Tax Configuration' && (
              <div className="max-w-4xl">
                <SectionTitle title="Tax Configuration" subtitle="Manage GST rates and tax rules for various categories" />
                <div className="space-y-8">
                  <div className="flex flex-wrap gap-8 items-center p-6 bg-brand-ivory border border-gray-100">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 accent-black" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal">Enable GST Calculation</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-black" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal">Prices are Tax Inclusive</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <FormLabel required>Business GSTIN</FormLabel>
                      <input type="text" defaultValue="27AAAAA0000A1Z5" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-mono font-bold uppercase" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-xs font-black uppercase tracking-widest text-brand-charcoal">Category-wise Tax Rates</h4>
                      <button className="flex items-center gap-2 px-4 py-2 border border-black text-[9px] font-black uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all"><Plus size={14} /> Add Tax Rule</button>
                    </div>
                    <div className="border border-gray-100 overflow-hidden">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-brand-ivory text-[10px] uppercase font-black tracking-widest text-gray-400">
                          <tr>
                            <th className="py-4 px-6">Category</th>
                            <th className="py-4 px-4">HSN Code</th>
                            <th className="py-4 px-4">GST Rate</th>
                            <th className="py-4 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="text-xs font-bold">
                          <tr className="border-b border-gray-50">
                            <td className="py-4 px-6">Apparel / Dresses</td>
                            <td className="py-4 px-4 font-mono">6204</td>
                            <td className="py-4 px-4 text-brand-wine">12%</td>
                            <td className="py-4 px-4 text-right"><button className="text-gray-300 hover:text-brand-charcoal"><Trash2 size={16} /></button></td>
                          </tr>
                          <tr className="border-b border-gray-50">
                            <td className="py-4 px-6">Accessories / Jewelry</td>
                            <td className="py-4 px-4 font-mono">7117</td>
                            <td className="py-4 px-4 text-brand-wine">3%</td>
                            <td className="py-4 px-4 text-right"><button className="text-gray-300 hover:text-brand-charcoal"><Trash2 size={16} /></button></td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* USER ROLES */}
            {activeTab === 'User Roles' && (
              <div className="space-y-12">
                <div>
                  <SectionTitle title="Admin Users" subtitle="Manage your team and their access levels" />
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[
                      { name: 'Rajesh Kumar', email: 'rajesh@saurene.com', role: 'Super Admin', status: 'Active' },
                      { name: 'Ananya Sharma', email: 'ananya@saurene.com', role: 'Manager', status: 'Active' },
                      { name: 'Karan Patel', email: 'karan@saurene.com', role: 'Support', status: 'Inactive' },
                    ].map(user => (
                      <div key={user.email} className="luxury-card p-6 flex flex-col justify-between h-48 border-t-2 border-t-black">
                        <div className="flex justify-between items-start">
                          <div className="w-10 h-10 bg-brand-wine text-white flex items-center justify-center font-bold">{user.name[0]}</div>
                          <span className={`px-2 py-0.5 text-[9px] font-black uppercase tracking-widest border ${user.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-brand-ivory text-gray-400 border-gray-100'}`}>{user.status}</span>
                        </div>
                        <div className="mt-4">
                          <h4 className="text-xs font-black text-brand-charcoal uppercase tracking-widest">{user.name}</h4>
                          <p className="text-[10px] text-gray-400 font-bold lowercase">{user.email}</p>
                        </div>
                        <div className="flex justify-between items-center mt-6">
                          <span className="text-[9px] font-black uppercase tracking-widest text-brand-wine">{user.role}</span>
                          <button className="text-gray-300 hover:text-brand-charcoal"><Edit2 size={16} /></button>
                        </div>
                      </div>
                    ))}
                    <button className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-100 hover:border-black transition-all group">
                      <Plus className="text-gray-300 group-hover:text-brand-charcoal" size={32} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-2">Invite New Admin</span>
                    </button>
                  </div>
                </div>

                <div>
                  <SectionHeader title="Permission Matrix" />
                  <div className="border border-gray-100 overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                      <thead className="bg-brand-ivory text-[10px] uppercase font-black tracking-widest text-gray-400">
                        <tr>
                          <th className="py-4 px-6">Module</th>
                          <th className="py-4 px-4 text-center">Super Admin</th>
                          <th className="py-4 px-4 text-center">Manager</th>
                          <th className="py-4 px-4 text-center">Support</th>
                        </tr>
                      </thead>
                      <tbody className="text-[10px] font-black uppercase tracking-widest text-gray-600">
                        {['Products', 'Orders', 'Customers', 'Payments', 'Settings'].map(mod => (
                          <tr key={mod} className="border-b border-gray-50">
                            <td className="py-4 px-6 font-bold text-brand-charcoal">{mod}</td>
                            <td className="py-4 px-4 text-center text-green-600">Full Access</td>
                            <td className="py-4 px-4 text-center text-green-600">{mod === 'Settings' ? 'No Access' : 'Full Access'}</td>
                            <td className="py-4 px-4 text-center text-gray-400">{mod === 'Orders' ? 'Read Only' : 'No Access'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* SECURITY */}
            {activeTab === 'Security' && (
              <div className="max-w-4xl space-y-12">
                <div className="luxury-card p-10 border-t-4 border-t-black">
                  <SectionTitle title="Change Password" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="md:col-span-2">
                      <FormLabel required>Current Password</FormLabel>
                      <div className="relative">
                        <input type={showPassword ? 'text' : 'password'} className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs" />
                        <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                      </div>
                    </div>
                    <div>
                      <FormLabel required>New Password</FormLabel>
                      <input type="password" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs" />
                    </div>
                    <div>
                      <FormLabel required>Confirm New Password</FormLabel>
                      <input type="password" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs" />
                    </div>
                  </div>
                  <button className="mt-8 px-10 py-4 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-wine transition-all shadow-xl">Update Password</button>
                </div>

                <div>
                  <SectionHeader title="Active Sessions" />
                  <div className="space-y-4">
                    {[
                      { device: 'MacBook Pro 16"', browser: 'Chrome', ip: '192.168.1.45', location: 'Mumbai, IN', current: true },
                      { device: 'iPhone 15 Pro', browser: 'Safari', ip: '103.42.127.1', location: 'Delhi, IN', current: false },
                    ].map((session, idx) => (
                      <div key={idx} className="luxury-card p-6 flex items-center justify-between group">
                        <div className="flex items-center gap-6">
                          <div className="p-3 bg-brand-ivory rounded-full">{session.device.includes('iPhone') ? <Smartphone size={20} /> : <Monitor size={20} />}</div>
                          <div>
                            <div className="flex items-center gap-3">
                              <h4 className="text-xs font-black text-brand-charcoal uppercase tracking-widest">{session.device} • {session.browser}</h4>
                              {session.current && <span className="text-[8px] font-black px-1.5 py-0.5 bg-brand-wine text-white uppercase tracking-widest">Current</span>}
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-tighter">{session.ip} • {session.location}</p>
                          </div>
                        </div>
                        {!session.current && <button className="p-2 text-gray-300 hover:text-red-500 transition-all"><LogOut size={18} /></button>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* INTEGRATIONS */}
            {activeTab === 'Integrations' && (
              <div className="space-y-12">
                <SectionTitle title="Partner Ecosystem" subtitle="Connect and configure your business infrastructure" />
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {[
                    { name: 'Razorpay', desc: 'Secure payment gateway for cards and UPI.', status: 'Connected' },
                    { name: 'Shiprocket', desc: 'Aggregated shipping and tracking across India.', status: 'Connected' },
                    { name: 'WhatsApp Business', desc: 'Direct order updates and marketing alerts.', status: 'Not Connected' },
                    { name: 'Google Analytics', desc: 'In-depth traffic and behavior reporting.', status: 'Connected' },
                    { name: 'Mailchimp', desc: 'Email marketing automation and newsletters.', status: 'Not Connected' },
                    { name: 'Twilio', desc: 'SMS infrastructure for delivery updates.', status: 'Connected' },
                  ].map(partner => (
                    <div key={partner.name} className="luxury-card p-8 group hover:border-black transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-12 h-12 bg-brand-ivory border border-gray-100 flex items-center justify-center font-serif font-black text-xl text-gray-200 group-hover:text-brand-wine transition-colors">{partner.name[0]}</div>
                          <span className={`px-2 py-0.5 text-[8px] font-black uppercase tracking-widest border ${partner.status === 'Connected' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-brand-ivory text-gray-400 border-gray-100'}`}>{partner.status}</span>
                        </div>
                        <h4 className="text-sm font-black text-brand-charcoal uppercase tracking-widest mb-2">{partner.name}</h4>
                        <p className="text-[10px] text-gray-400 leading-relaxed uppercase font-bold tracking-tighter mb-8">{partner.desc}</p>
                      </div>
                      <div className="flex gap-4">
                        <button className="flex-1 py-3 bg-brand-charcoal text-white text-[9px] font-black uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-lg">{partner.status === 'Connected' ? 'Configure' : 'Connect'}</button>
                        {partner.status === 'Connected' && <button className="p-3 border border-gray-100 text-gray-300 hover:text-red-500 transition-all"><Trash2 size={16} /></button>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {toastMessage && (
        <Toast 
          message={toastMessage} 
          onClose={() => setToastMessage('')} 
        />
      )}
    </div>
  );
};

export default Settings;
