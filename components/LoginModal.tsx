
import React, { useEffect, useState } from 'react';
import { X, Mail, Lock, Chrome, Shield, User, Building2, ChevronRight } from 'lucide-react';

interface LoginModalProps {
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

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsSignUp(false); // Default to login when opened
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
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
      <div className="relative w-full max-w-[460px] bg-white rounded-[32px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-[#1d1d1f] transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto mb-6 shadow-xl shadow-gray-200 rounded-2xl overflow-hidden">
              <LogoIcon />
            </div>
            <h2 className="text-[28px] font-black tracking-tight text-[#1d1d1f] mb-2">
              {isSignUp ? 'Create your account' : 'Welcome Back'}
            </h2>
            <p className="text-[14px] text-gray-500 font-medium">
              {isSignUp 
                ? 'Join 12,000+ technical leaders auditing AI partners.' 
                : 'Access your personalized AI agency shortlist.'}
            </p>
          </div>

          {/* Social Logins */}
          <div className="space-y-3 mb-8">
            <button onClick={onLoginSuccess} className="w-full flex items-center justify-center gap-3 py-3.5 px-6 border border-gray-200 rounded-2xl font-bold text-[14px] hover:bg-gray-50 transition-all active:scale-[0.98]">
              <Chrome className="w-4 h-4 text-[#4285F4]" />
              {isSignUp ? 'Sign up with Google' : 'Continue with Google'}
            </button>
            <button onClick={onLoginSuccess} className="w-full flex items-center justify-center gap-3 py-3.5 px-6 bg-[#1d1d1f] text-white rounded-2xl font-bold text-[14px] hover:bg-black transition-all active:scale-[0.98] shadow-lg shadow-gray-200">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.54-3.222 1.54-.122 0-.244-.01-.366-.02.012-1.14.536-2.27 1.146-3.04.61-.77 1.956-1.46 3.195-1.46.122.01.244.02.366.02-.122 1.13-.378 1.88-.378 1.88zM19 18.25c.1 0 .2 0 .3 0 .15-.05.35-.15.45-.25 1.05-.7 1.7-2 1.7-3.4 0-2.45-2-4.45-4.45-4.45-.4 0-.75.05-1.1.15-.45-.45-1.1-.75-1.85-.75-2.25 0-4.05 1.8-4.05 4.05 0 2.25 1.8 4.05 4.05 4.05.25 0 .5-.05.75-.1.3.3.75.5 1.25.5.2 0 .4 0 .6-.05.15.15.4.25.65.25z" />
              </svg>
              {isSignUp ? 'Sign up with Apple' : 'Continue with Apple'}
            </button>
          </div>

          <div className="relative mb-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <span className="relative px-4 bg-white text-[11px] font-black text-gray-400 uppercase tracking-widest">
              or use email
            </span>
          </div>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            {isSignUp && (
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    required
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-semibold outline-none transition-all"
                  />
                </div>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    required
                    type="text" 
                    placeholder="Company" 
                    className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-semibold outline-none transition-all"
                  />
                </div>
              </div>
            )}
            
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                required
                type="email" 
                placeholder="Business Email" 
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
            
            {!isSignUp && (
              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-200 text-[#0071e3] focus:ring-[#0071e3]" />
                  <span className="text-[12px] font-bold text-gray-500 group-hover:text-[#1d1d1f] transition-colors">Remember me</span>
                </label>
                <button type="button" className="text-[12px] font-bold text-[#0071e3] hover:underline">Forgot password?</button>
              </div>
            )}

            <button 
              disabled={isSubmitting}
              className="w-full py-4 bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-2xl font-black text-[15px] shadow-xl shadow-blue-500/10 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  {isSignUp ? 'Creating Account...' : 'Signing In...'}
                </>
              ) : (
                <>
                  {isSignUp ? 'Create Buyer Account' : 'Sign In'}
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Link */}
          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-[13px] text-gray-500 font-medium">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"} 
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-[#0071e3] font-black hover:underline ml-1"
              >
                {isSignUp ? 'Sign In' : 'Create Account'}
              </button>
            </p>
          </div>
        </div>

        {/* Security Trust Bar */}
        <div className="bg-gray-50 px-10 py-4 flex items-center justify-center gap-2 border-t border-gray-100">
          <Shield className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            Enterprise Grade Security Verified
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
