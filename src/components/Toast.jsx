import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex items-center gap-3 bg-brand-charcoal text-white px-6 py-4 shadow-2xl animate-in slide-in-from-right-10 duration-300">
      <CheckCircle size={20} className="text-brand-wine" />
      <span className="font-medium tracking-wide text-sm">{message}</span>
      <button onClick={onClose} className="ml-4 text-gray-400 hover:text-white transition-colors">
        <X size={16} />
      </button>
      <div className="absolute bottom-0 left-0 h-1 bg-brand-wine animate-progress-shrink"></div>
    </div>
  );
};

export default Toast;
