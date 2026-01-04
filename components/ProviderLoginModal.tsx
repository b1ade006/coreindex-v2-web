import React, { useEffect, useState } from 'react';
import { X, Mail, Lock, Shield, Building2, ChevronRight } from 'lucide-react';

interface ProviderLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
}

const LogoIcon = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="50" fill="#0052FF"/>
    <path 
      fillRule="evenodd" 
      clipRule="evenodd" 
      d="M30 30H70V41H41V59H70V70H30V30Z" 
      fill="white"
    />
    <rect x="59" y="59" width="11" height="11" fill="white"/>
  </svg>
);

const ProviderLoginModal: React.FC<ProviderLoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate agency authentication
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess?.();
      onClose();
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-[440px] bg-white rounded-[32px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-[#1d1d1f] transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-10">
          <div className="text-center mb-10">
            <div className="w-14 h-14 mx-auto mb-6 shadow-xl shadow-gray-200 rounded-2xl overflow-hidden animate-float">
              <LogoIcon />
            </div>
            <h2 className="text-[28px] font-black tracking-tight text-[#1d1d1f] mb-2">Agency Login</h2>
            <p className="text-[14px] text-gray-500 font-medium">Manage your verified AI provider listing.</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                required
                type="email" 
                placeholder="Agency Work Email" 
                className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-semibold outline-none transition-all"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                required
                type="password" 
                placeholder="Password" 
                className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-semibold outline-none transition-all"
              />
            </div>
            
            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-200 text-[#0071e3] focus:ring-[#0071e3]" />
                <span className="text-[12px] font-bold text-gray-500 group-hover:text-[#1d1d1f] transition-colors">Keep me signed in</span>
              </label>
              <button type="button" className="text-[12px] font-bold text-[#0071e3] hover:underline">Forgot password?</button>
            </div>

            <button 
              disabled={isSubmitting}
              className="w-full py-4 bg-[#1d1d1f] hover:bg-black text-white rounded-2xl font-black text-[15px] shadow-xl shadow-gray-200 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-70 animate-shine"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Enter Dashboard
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-[13px] text-gray-500 font-medium">
              Not listed yet? <button className="text-[#0071e3] font-black hover:underline">Apply for Verification</button>
            </p>
          </div>
        </div>

        <div className="bg-gray-50 px-10 py-4 flex items-center justify-center gap-2 border-t border-gray-100">
          <Shield className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            Authorized Provider Access Only
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProviderLoginModal;