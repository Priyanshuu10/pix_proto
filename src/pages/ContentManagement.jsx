import React, { useState } from 'react';
import { 
  Layout, 
  Image as ImageIcon, 
  Megaphone, 
  BookOpen, 
  FileText, 
  Search as SearchIcon, 
  Plus, 
  GripVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  Clock, 
  Globe, 
  BarChart, 
  Smartphone, 
  Save, 
  ArrowRight,
  Info,
  X,
  Type,
  Maximize2,
  Bold,
  Italic,
  List as ListIcon
} from 'lucide-react';
import Toast from '../components/Toast';

const ContentManagement = () => {
  const [activeTab, setActiveTab] = useState('Banners & Homepage');
  const [toastMessage, setToastMessage] = useState('');
  const [showBannerModal, setShowBannerModal] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);

  const tabs = ['Banners & Homepage', 'Announcements', 'Blog / Lookbook', 'Pages', 'SEO Settings'];

  // Dummy Data
  const banners = [
    { id: 1, title: 'Summer Collection 2026', subtitle: 'Elevate your style with our latest linens', image: 'B1', status: 'Active' },
    { id: 2, title: 'Wedding Season Edit', subtitle: 'Exquisite hand-woven silks for your big day', image: 'B2', status: 'Active' },
    { id: 3, title: 'Mid-Season Flash Sale', subtitle: 'Flat 50% Off on selected accessories', image: 'B3', status: 'Inactive' },
  ];

  const announcements = [
    { id: 1, title: 'End of Season Sale Live', type: 'Sale', dates: 'May 10 - May 20', status: 'Active' },
    { id: 2, title: 'New Arrival: Luxury Footwear', type: 'Launch', dates: 'May 15 - May 30', status: 'Scheduled' },
    { id: 3, title: 'Mumbai Store Opening Soon', type: 'Info', dates: 'June 01 - June 10', status: 'Draft' },
  ];

  const blogPosts = [
    { id: 1, title: 'The Art of Saree Draping', category: 'Style Tips', author: 'Ananya Rao', date: 'May 10, 2026', views: '2.4k', status: 'Published' },
    { id: 2, title: 'Behind the Scenes: Summer Shoot', category: 'Behind the Scenes', author: 'Vikram Singh', date: 'May 08, 2026', views: '1.1k', status: 'Published' },
    { id: 3, title: 'Top 5 Lookbooks for Spring', category: 'Lookbook', author: 'Priya Mehta', date: 'May 05, 2026', views: '850', status: 'Draft' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Active':
      case 'Published': return 'bg-green-50 text-green-700 border-green-100';
      case 'Draft':
      case 'Inactive': return 'bg-brand-ivory text-gray-400 border-gray-100';
      case 'Scheduled': return 'bg-blue-50 text-blue-700 border-blue-100';
      default: return 'bg-brand-ivory text-gray-700 border-gray-100';
    }
  };

  const SectionTitle = ({ title, subtitle, actions }) => (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h3 className="text-sm font-black uppercase tracking-widest text-brand-charcoal flex items-center gap-2">
          <div className="w-1.5 h-4 bg-brand-wine"></div>
          {title}
        </h3>
        {subtitle && <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1 font-bold">{subtitle}</p>}
      </div>
      <div className="flex gap-3">{actions}</div>
    </div>
  );

  return (
    <div className="p-8 bg-brand-ivory min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 border-b border-gray-100 pb-8">
        <div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">Content Management</h2>
          <p className="text-gray-500 mt-1">Design your storefront and manage brand storytelling.</p>
        </div>
        <div className="flex flex-wrap gap-2 overflow-x-auto scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all border-b-2 whitespace-nowrap ${
                activeTab === tab ? 'border-brand-wine text-brand-charcoal bg-white shadow-sm' : 'border-transparent text-gray-400 hover:text-brand-charcoal'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
        {/* TAB 1: Banners & Homepage */}
        {activeTab === 'Banners & Homepage' && (
          <div className="space-y-12">
            <div>
              <SectionTitle 
                title="Hero Banners" 
                subtitle="Drag to reorder high-impact storefront banners"
                actions={<button onClick={() => setShowBannerModal(true)} className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-wine transition-all shadow-xl"><Plus size={16} /> Add New Banner</button>} 
              />
              <div className="space-y-4">
                {banners.map(banner => (
                  <div key={banner.id} className="luxury-card p-6 flex items-center gap-6 group">
                    <div className="text-gray-300 cursor-grab"><GripVertical size={20} /></div>
                    <div className="w-40 h-20 bg-gray-100 flex items-center justify-center font-black text-xs text-gray-300 border border-gray-100 shadow-inner">
                      {banner.image} PREVIEW
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-brand-charcoal uppercase tracking-widest">{banner.title}</h4>
                      <p className="text-[10px] text-gray-400 uppercase mt-1 italic">{banner.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(banner.status)}`}>
                        {banner.status}
                      </span>
                      <div className="flex gap-1">
                        <button className="p-2 text-gray-400 hover:text-brand-charcoal hover:bg-gray-100 transition-all"><Edit2 size={16} /></button>
                        <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"><Trash2 size={16} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="luxury-card p-8">
                <SectionTitle title="Promotional Strip" subtitle="Manage the urgent top-bar messages" />
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Message Text</label>
                    <input type="text" defaultValue="Free shipping on orders above ₹4,999 • Shop Now" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Background Color</label>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-brand-charcoal border border-gray-200"></div>
                        <input type="text" defaultValue="#000000" className="flex-1 px-3 py-2 bg-brand-ivory border border-gray-100 text-[10px] font-mono" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Text Color</label>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-white border border-gray-200"></div>
                        <input type="text" defaultValue="#FFFFFF" className="flex-1 px-3 py-2 bg-brand-ivory border border-gray-100 text-[10px] font-mono" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-brand-ivory border border-gray-100">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Live on Storefront</span>
                    <div className="w-10 h-5 bg-brand-wine rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <button onClick={() => setToastMessage('Homepage strip updated successfully!')} className="w-full py-4 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-wine transition-all shadow-xl">Update Strip</button>
                </div>
              </div>

              <div className="luxury-card p-8">
                <SectionTitle title="Featured Categories" subtitle="Select categories to showcase on homepage" />
                <div className="grid grid-cols-2 gap-4">
                  {['Dresses', 'Kurtas', 'Accessories', 'Sarees'].map((cat, idx) => (
                    <div key={idx} className="relative group overflow-hidden border border-gray-100 aspect-video flex items-center justify-center bg-brand-ivory text-[10px] font-black uppercase tracking-widest text-gray-400">
                      {cat}
                      <button className="absolute top-2 right-2 p-1.5 bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity"><Edit2 size={12} className="text-brand-charcoal" /></button>
                    </div>
                  ))}
                </div>
                <button className="w-full py-3 mt-6 border border-dashed border-gray-200 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:border-brand-wine hover:text-brand-wine transition-all">+ Add Category Slot</button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Announcements */}
        {activeTab === 'Announcements' && (
          <div className="space-y-8">
            <SectionTitle 
              title="Site Announcements" 
              actions={<button className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-wine transition-all shadow-xl"><Plus size={16} /> New Announcement</button>} 
            />
            <div className="luxury-card overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-400 font-black">
                    <th className="py-4 px-6">Announcement Title</th>
                    <th className="py-4 px-4">Type</th>
                    <th className="py-4 px-4">Validity</th>
                    <th className="py-4 px-4">Status</th>
                    <th className="py-4 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {announcements.map((ann) => (
                    <tr key={ann.id} className="border-b border-gray-50 hover:bg-brand-ivory/50 transition-colors">
                      <td className="py-4 px-6 font-bold text-xs text-brand-charcoal uppercase tracking-widest">{ann.title}</td>
                      <td className="py-4 px-4">
                        <span className="px-2 py-1 bg-brand-ivory text-[9px] font-black uppercase tracking-widest text-gray-500 border border-gray-100">{ann.type}</span>
                      </td>
                      <td className="py-4 px-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">{ann.dates}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(ann.status)}`}>
                          {ann.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex justify-end gap-2 text-gray-300">
                          <button className="p-2 hover:text-brand-charcoal hover:bg-gray-100 transition-all"><Edit2 size={16} /></button>
                          <button className="p-2 hover:text-red-500 hover:bg-red-50 transition-all"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Blog / Lookbook */}
        {activeTab === 'Blog / Lookbook' && (
          <div className="space-y-8">
            <SectionTitle 
              title="Editorial Content" 
              subtitle="Manage blogs, style tips, and seasonal lookbooks"
              actions={<button onClick={() => setShowPostModal(true)} className="flex items-center gap-2 px-6 py-3 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-wine transition-all shadow-xl"><Plus size={16} /> Create New Post</button>} 
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map(post => (
                <div key={post.id} className="luxury-card p-6 group hover:border-black transition-all flex flex-col justify-between h-72">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <span className="px-2 py-1 bg-brand-wine/5 text-brand-wine text-[9px] font-black uppercase tracking-widest border border-brand-wine/10">{post.category}</span>
                      <span className={`px-2 py-1 text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(post.status)}`}>{post.status}</span>
                    </div>
                    <h4 className="text-lg font-serif font-bold text-brand-charcoal group-hover:text-brand-wine transition-colors">{post.title}</h4>
                    <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-widest flex items-center gap-2">
                      <Clock size={12} /> {post.date} • {post.views} Views
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <p className="text-[10px] text-brand-charcoal font-black uppercase tracking-tighter">By {post.author}</p>
                    <div className="flex gap-1">
                      <button className="p-2 text-gray-300 hover:text-brand-charcoal transition-all"><Edit2 size={16} /></button>
                      <button className="p-2 text-gray-300 hover:text-brand-charcoal transition-all"><Eye size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Pages */}
        {activeTab === 'Pages' && (
          <div className="space-y-8 max-w-4xl">
            <SectionTitle title="Static Pages" subtitle="Legal and informational storefront pages" />
            <div className="luxury-card divide-y divide-gray-50">
              {['About Us', 'Shipping Policy', 'Returns & Refunds', 'Privacy Policy', 'Terms of Service'].map(page => (
                <div key={page} className="p-6 flex items-center justify-between group hover:bg-brand-ivory/50 transition-all">
                  <div>
                    <h4 className="text-sm font-bold text-brand-charcoal uppercase tracking-widest">{page}</h4>
                    <p className="text-[9px] text-gray-400 uppercase mt-1">Last updated: 12 days ago</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-2 py-0.5 border border-green-100 bg-green-50 text-[9px] font-black text-green-700 uppercase tracking-widest">Active</span>
                    <button className="p-2 text-gray-300 group-hover:text-brand-wine transition-all"><ArrowRight size={18} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SEO Settings */}
        {activeTab === 'SEO Settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-10">
              <div className="luxury-card p-8">
                <SectionTitle title="Global Meta Tags" />
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Default Meta Title</label>
                    <input type="text" defaultValue="Saurene | Luxury Fashion & Sustainable Silks" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Default Meta Description</label>
                    <textarea rows={4} className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-medium" defaultValue="Discover Saurene's exclusive collection of handcrafted silks, sustainable luxury dresses, and artisanal accessories. Shop the best of Indian craftsmanship." />
                  </div>
                  <button className="px-8 py-3 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-wine transition-all shadow-xl">Save SEO Config</button>
                </div>
              </div>

              <div className="luxury-card p-8">
                <SectionTitle title="Tracking & Analytics" />
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 flex items-center justify-between">
                      Google Analytics ID
                      <Info size={12} className="text-brand-wine" />
                    </label>
                    <input type="text" defaultValue="G-98234127-1" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-mono font-bold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Facebook Pixel ID</label>
                    <input type="text" defaultValue="PX-8234128" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-mono font-bold" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <div className="luxury-card p-8">
                <SectionTitle title="Technical SEO" />
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Robots.txt Editor</label>
                    <textarea rows={6} className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-[10px] font-mono leading-relaxed" defaultValue={"User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /checkout/\n\nSitemap: https://saurene.com/sitemap.xml"} />
                  </div>
                  <div className="p-6 bg-brand-wine/[0.03] border border-brand-wine/10">
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal">XML Sitemap</p>
                      <span className="text-[9px] text-gray-400 font-bold uppercase italic">Last Gen: 2 hrs ago</span>
                    </div>
                    <button className="w-full py-3 bg-white border border-brand-wine text-brand-wine text-[10px] font-black uppercase tracking-widest hover:bg-brand-wine hover:text-white transition-all shadow-sm">Regenerate Sitemap</button>
                  </div>
                </div>
              </div>

              <div className="luxury-card p-8">
                <SectionTitle title="Social Sharing (OG)" />
                <div className="border-2 border-dashed border-gray-100 aspect-video flex flex-col items-center justify-center bg-brand-ivory p-6 text-center">
                  <ImageIcon size={32} className="text-gray-200 mb-4" />
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Upload Default OG Image</p>
                  <p className="text-[8px] text-gray-300 mt-2 italic uppercase">Recommended size: 1200 x 630 px</p>
                  <button className="mt-6 px-4 py-2 bg-white border border-gray-200 text-[9px] font-black uppercase tracking-widest hover:border-black transition-all">Select Image</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showBannerModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-charcoal/60 backdrop-blur-sm px-4">
          <div className="bg-white p-10 max-w-2xl w-full animate-in zoom-in-95 duration-200 shadow-2xl relative">
            <SectionTitle title="Add New Hero Banner" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="md:col-span-2 aspect-video bg-brand-ivory border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-gray-300">
                <ImageIcon size={48} />
                <p className="text-[10px] font-black uppercase tracking-widest mt-4">Drop Banner Image Here</p>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Banner Title</label>
                <input type="text" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">CTA Link</label>
                <input type="text" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" placeholder="https://" />
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setShowBannerModal(false)} className="flex-1 py-3 border border-gray-200 text-[10px] font-black uppercase tracking-widest hover:border-black transition-colors uppercase">Cancel</button>
              <button onClick={() => {setShowBannerModal(false); setToastMessage('New banner added successfully!')}} className="flex-1 py-3 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-widest hover:bg-brand-wine transition-colors shadow-lg">Upload Banner</button>
            </div>
          </div>
        </div>
      )}

      {showPostModal && (
        <div className="fixed inset-0 z-[100] flex flex-col items-end bg-brand-charcoal/60 backdrop-blur-sm">
          <div className="bg-white h-full max-w-4xl w-full animate-in slide-in-from-right duration-300 shadow-2xl flex flex-col">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-serif font-black text-brand-charcoal uppercase tracking-tighter">New Editorial Post</h3>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Storytelling & Lookbook Editor</p>
              </div>
              <button onClick={() => setShowPostModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all text-gray-400 hover:text-brand-charcoal">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Post Title</label>
                  <input type="text" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-sm font-bold" placeholder="Enter headline..." />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Category</label>
                  <select className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold uppercase tracking-widest outline-none">
                    <option>Style Tips</option>
                    <option>New Arrivals</option>
                    <option>Behind the Scenes</option>
                    <option>Lookbook</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Author</label>
                  <input type="text" className="w-full px-4 py-3 bg-brand-ivory border border-gray-100 text-xs font-bold" defaultValue="Admin" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Post Content</label>
                <div className="border border-gray-100">
                  <div className="bg-brand-ivory p-2 border-b border-gray-100 flex gap-2">
                    <button className="p-2 hover:bg-white transition-colors text-gray-400 hover:text-brand-charcoal"><Bold size={14} /></button>
                    <button className="p-2 hover:bg-white transition-colors text-gray-400 hover:text-brand-charcoal"><Italic size={14} /></button>
                    <button className="p-2 hover:bg-white transition-colors text-gray-400 hover:text-brand-charcoal"><ListIcon size={14} /></button>
                    <div className="w-[1px] h-4 bg-gray-200 self-center mx-2"></div>
                    <button className="p-2 hover:bg-white transition-colors text-gray-400 hover:text-brand-charcoal"><Maximize2 size={14} /></button>
                  </div>
                  <textarea rows={12} className="w-full p-6 text-sm leading-relaxed outline-none focus:bg-brand-ivory/30 transition-all" placeholder="Start writing the story..." />
                </div>
              </div>

              <div className="luxury-card p-8 bg-brand-ivory/50">
                <SectionTitle title="Post SEO Settings" />
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Meta Title</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-gray-100 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Meta Description</label>
                    <textarea rows={3} className="w-full px-4 py-3 bg-white border border-gray-100 text-xs" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100 bg-brand-ivory flex justify-end gap-4">
              <button onClick={() => setShowPostModal(false)} className="px-8 py-3 border border-gray-200 text-[10px] font-black uppercase tracking-widest hover:border-black transition-all">Save Draft</button>
              <button onClick={() => {setShowPostModal(false); setToastMessage('Editorial post published successfully!')}} className="px-10 py-3 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-wine transition-all shadow-xl">Publish Post</button>
            </div>
          </div>
        </div>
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

export default ContentManagement;
