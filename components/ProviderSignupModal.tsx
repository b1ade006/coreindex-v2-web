import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, Building2, Globe, Sparkles, ChevronRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { USE_CASES } from '../constants';

interface ProviderSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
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

const ProviderSignupModal: React.FC<ProviderSignupModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStep(1);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API registration
    setTimeout(() => {
      setIsSubmitting(false);
      // Pass 'provider' to the success callback if it supports it
      if (onSuccess) onSuccess();
      onClose();
    }, 1500);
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
      <div className="relative w-full max-w-[480px] bg-white rounded-[32px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-[#1d1d1f] transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-14 h-14 mx-auto mb-6 shadow-xl shadow-gray-200 rounded-2xl overflow-hidden animate-float">
              <LogoIcon />
            </div>
            <h2 className="text-[28px] font-black tracking-tight text-[#1d1d1f] mb-2">Claim Your Profile</h2>
            <p className="text-[14px] text-gray-500 font-medium">Join 1,800+ elite AI agencies on the Global Index.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                required
                type="text" 
                placeholder="Agency Name" 
                className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-semibold outline-none transition-all"
              />
            </div>
            
            <div className="relative">
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                required
                type="url" 
                placeholder="Agency Website (https://...)" 
                className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-semibold outline-none transition-all"
              />
            </div>

            <div className="relative">
              <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0071e3]" />
              <select className="w-full pl-11 pr-10 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-semibold outline-none transition-all appearance-none">
                <option value="">Select Primary AI Capability</option>
                {USE_CASES.map(uc => (
                  <option key={uc.id} value={uc.name}>{uc.name}</option>
                ))}
              </select>
            </div>

            <div className="h-px bg-gray-100 my-4" />

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                required
                type="email" 
                placeholder="Work Email" 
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

            <div className="bg-blue-50/50 p-4 rounded-2xl flex items-start gap-3 mt-6">
              <ShieldCheck className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
              <p className="text-[11px] text-[#0071e3] font-bold leading-relaxed uppercase tracking-wider">
                Registration initiates our 12-point technical vetting protocol.
              </p>
            </div>

            <button 
              disabled={isSubmitting}
              className="w-full py-4 bg-[#1d1d1f] hover:bg-black text-white rounded-2xl font-black text-[15px] shadow-xl shadow-gray-200 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-70 animate-shine"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Processing Claim...
                </>
              ) : (
                <>
                  Create Provider Profile
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-[12px] text-gray-400 font-medium">
            By continuing, you agree to our <button className="text-[#1d1d1f] font-bold hover:underline">Provider Terms</button> and <button className="text-[#1d1d1f] font-bold hover:underline">Verification Guidelines</button>.
          </p>
        </div>

        {/* Security Trust Bar */}
        <div className="bg-gray-50 px-10 py-5 flex items-center justify-center gap-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">SSL SECURE</span>
          </div>
          <div className="w-px h-3 bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0071e3]" />
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">VETTING PROTOCOL</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderSignupModal;