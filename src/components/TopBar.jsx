import React from 'react';
import { Bell, User, Search } from 'lucide-react';

const TopBar = ({ darkMode, onToggleDarkMode }) => {
  return (
    <header className={`h-20 ${darkMode ? 'bg-brand-charcoal border-gray-800' : 'bg-white border-gray-100'} border-b fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-8 transition-colors duration-300`}>
      <div className="flex items-center gap-12">
        <div className="w-48">
          <img 
            src="/logo-saurene.png" 
            alt="Saurene" 
            className={`h-10 w-auto object-contain ${darkMode ? 'brightness-0 invert' : ''}`}
          />
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className={`pl-10 pr-4 py-2 ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-[#f7f3ed] border-gray-100 text-[#2d2525]'} border focus:outline-none focus:border-[#67343c] w-64 transition-all`}
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={onToggleDarkMode}
          className={`p-2 rounded-lg transition-colors ${darkMode ? 'text-brand-wine-light hover:bg-gray-800' : 'text-brand-wine hover:bg-brand-ivory'}`}
        >
          {darkMode ? '🌙' : '☀️'}
        </button>

        <button className={`relative p-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'} hover:text-brand-wine transition-colors`}>
          <Bell size={22} />
          <span className="absolute top-1 right-1 bg-brand-wine text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
            3
          </span>
        </button>
        
        <div className={`h-8 w-[1px] ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
        
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-brand-charcoal'}`}>Alexander Pierce</p>
            <p className="text-[11px] text-gray-500 uppercase tracking-tighter">Chief Administrator</p>
          </div>
          <div className={`h-10 w-10 ${darkMode ? 'bg-gray-800' : 'bg-brand-charcoal'} rounded-full flex items-center justify-center text-brand-wine border border-brand-wine overflow-hidden`}>
            <User size={24} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
