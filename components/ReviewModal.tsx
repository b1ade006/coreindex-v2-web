import React, { useState, useEffect } from 'react';
import { X, Star, ShieldCheck, ArrowRight, Lock, CheckCircle2, MessageSquare, Briefcase, Award } from 'lucide-react';
import { Provider } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  provider: Provider | null;
  isLoggedIn: boolean;
  onLoginSuccess: () => void;
}

const ReviewModal: React.FC<Props> = ({ isOpen, onClose, provider, isLoggedIn, onLoginSuccess }) => {
  const [step, setStep] = useState<'auth' | 'form' | 'success'>(isLoggedIn ? 'form' : 'auth');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ratings, setRatings] = useState({ quality: 0, schedule: 0, cost: 0 });
  const [hoveredRating, setHoveredRating] = useState({ quality: 0, schedule: 0, cost: 0 });

  useEffect(() => {
    if (isOpen) {
      setStep(isLoggedIn ? 'form' : 'auth');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen, isLoggedIn]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      onLoginSuccess();
      setStep('form');
      setIsSubmitting(false);
    }, 1200);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setStep('success');
      setIsSubmitting(false);
    }, 1500);
  };

  if (!isOpen || !provider) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-[540px] bg-white rounded-[32px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden animate-in zoom-in-95 fade-in duration-300 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl p-2 flex items-center justify-center shrink-0">
              <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
            </div>
            <div>
              <h2 className="text-[18px] font-black text-[#1d1d1f] tracking-tight">Audit {provider.name}</h2>
              <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest">Client Project Review</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto custom-scrollbar">
          {step === 'auth' && (
            <div className="p-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0071e3] mx-auto mb-6">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-[24px] font-black text-[#1d1d1f] mb-2 tracking-tight">Identity Verification Required</h3>
              <p className="text-gray-500 font-medium mb-8">To maintain the integrity of CoreIndex rankings, all reviewers must have a verified business account.</p>
              
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <input 
                  required
                  type="email" 
                  placeholder="Business Email" 
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                />
                <input 
                  required
                  type="password" 
                  placeholder="Password" 
                  className="w-full px-6 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                />
                <button 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] hover:bg-black transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  ) : 'Sign In to Review'}
                </button>
              </form>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-[12px] font-bold text-gray-400">
                <ShieldCheck className="w-4 h-4" />
                Enterprise-grade Review Protection
              </div>
            </div>
          )}

          {step === 'form' && (
            <form onSubmit={handleReviewSubmit} className="p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              {/* Ratings Section */}
              <div className="grid gap-6">
                {(['quality', 'schedule', 'cost'] as const).map((key) => (
                  <div key={key} className="flex items-center justify-between p-4 bg-gray-50/50 border border-gray-100 rounded-2xl">
                    <div>
                      <h4 className="text-[14px] font-black text-[#1d1d1f] capitalize">{key} Rating</h4>
                      <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Technical Performance</p>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoveredRating({ ...hoveredRating, [key]: star })}
                          onMouseLeave={() => setHoveredRating({ ...hoveredRating, [key]: 0 })}
                          onClick={() => setRatings({ ...ratings, [key]: star })}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star 
                            className={`w-6 h-6 transition-colors ${
                              star <= (hoveredRating[key] || ratings[key]) 
                                ? 'text-[#ffb33e] fill-current' 
                                : 'text-gray-200'
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Text Area */}
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Project Overview</label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-4 w-4 h-4 text-gray-300" />
                    <input 
                      required
                      placeholder="e.g. LLM Fine-tuning for Medical Diagnostics" 
                      className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Technical Outcome</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-gray-300" />
                    <textarea 
                      required
                      rows={4}
                      placeholder="Describe the technical solution, the impact on your business, and the quality of delivery..." 
                      className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-medium outline-none transition-all resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Security/Trust Notice */}
              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-start gap-3">
                <Award className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
                <p className="text-[12px] text-[#0071e3] font-medium leading-relaxed">
                  Your review will undergo a 48-hour manual verification process by our analysts before being factored into the provider's score.
                </p>
              </div>

              <button 
                disabled={isSubmitting || !ratings.quality || !ratings.schedule || !ratings.cost}
                className="w-full py-5 bg-[#0071e3] text-white rounded-2xl font-black text-[16px] hover:bg-[#0077ed] transition-all shadow-xl shadow-blue-500/10 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Submit Audit <ArrowRight className="w-5 h-5" /></>
                )}
              </button>
            </form>
          )}

          {step === 'success' && (
            <div className="p-12 text-center animate-in zoom-in-95 duration-500">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-[28px] font-black text-[#1d1d1f] mb-3 tracking-tight">Audit Received</h3>
              <p className="text-gray-500 font-medium mb-10 text-[16px] leading-relaxed">
                Thank you for contributing to the integrity of the AI marketplace. Our team will verify your project details and notify you once published.
              </p>
              <button 
                onClick={onClose}
                className="px-10 py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] hover:bg-black transition-all active:scale-95 shadow-xl"
              >
                Return to Directory
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;