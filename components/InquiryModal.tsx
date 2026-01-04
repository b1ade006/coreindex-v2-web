
import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck, Mail, Lock, Briefcase, Target, Clock, Zap, UserPlus, Users } from 'lucide-react';
import { Provider } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  providers: Provider[];
  isLoggedIn: boolean;
  onSuccess: (projectData: any) => void;
}

const InquiryModal: React.FC<Props> = ({ isOpen, onClose, providers, isLoggedIn, onSuccess }) => {
  const [step, setStep] = useState<1 | 2 | 3>(isLoggedIn ? 2 : 1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    projectName: '',
    projectBrief: '',
    budget: '',
    timeline: ''
  });

  useEffect(() => {
    if (isOpen) {
      setStep(isLoggedIn ? 2 : 1);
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
      setStep(2);
      setIsSubmitting(false);
    }, 1200);
  };

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulation logic before moving to success screen
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
    }, 1500);
  };

  const handleFinalize = () => {
    onSuccess(formData);
    onClose();
  };

  if (!isOpen || providers.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-[540px] bg-white rounded-[32px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden animate-in zoom-in-95 fade-in duration-300 flex flex-col max-h-[90vh]">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
          <div 
            className="h-full bg-[#0071e3] transition-all duration-500"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Header */}
        <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10 pt-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl p-2 flex items-center justify-center shrink-0">
              {providers.length === 1 ? (
                <img src={providers[0].logo} alt={providers[0].name} className="w-full h-full object-contain" />
              ) : (
                <Users className="w-6 h-6 text-[#0071e3]" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="text-[18px] font-black text-[#1d1d1f] tracking-tight truncate">
                {providers.length === 1 ? 'Project Inquiry' : `Bulk Inquiry (${providers.length})`}
              </h2>
              <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest truncate">
                To: {providers.map(p => p.name).join(', ')}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto custom-scrollbar bg-white">
          {step === 1 && (
            <div className="p-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0071e3] mx-auto mb-6">
                  <UserPlus className="w-8 h-8" />
                </div>
                <h3 className="text-[24px] font-black text-[#1d1d1f] mb-2 tracking-tight">Create Buyer Account</h3>
                <p className="text-gray-500 font-medium leading-relaxed">
                  Start your inquiry process and track responses in your private workspace.
                </p>
              </div>
              
              <form onSubmit={handleAuthSubmit} className="space-y-4 p-6 bg-gray-50 rounded-[28px] border border-gray-100">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0071e3]" />
                  <input 
                    required 
                    type="email" 
                    placeholder="Work Email" 
                    className="w-full pl-11 pr-6 py-4 bg-white border border-gray-200 focus:border-[#0071e3] focus:ring-4 focus:ring-blue-100 rounded-2xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all placeholder:text-gray-400" 
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0071e3]" />
                  <input 
                    required 
                    type="password" 
                    placeholder="Create Password" 
                    className="w-full pl-11 pr-6 py-4 bg-white border border-gray-200 focus:border-[#0071e3] focus:ring-4 focus:ring-blue-100 rounded-2xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all placeholder:text-gray-400" 
                  />
                </div>
                
                <button 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] hover:bg-black transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 mt-2"
                >
                  {isSubmitting ? <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <>Continue to Project Brief <ArrowRight className="w-5 h-5" /></>}
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                Secured by CoreIndex Protocol
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleProjectSubmit} className="p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="space-y-6 p-7 bg-gray-50 rounded-[32px] border border-gray-100">
                <div>
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Project Name</label>
                  <div className="relative">
                    <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0071e3]" />
                    <input 
                      required
                      placeholder="e.g. Healthcare RAG Pipeline 2.0" 
                      className="w-full pl-11 pr-4 py-4 bg-white border border-gray-200 focus:border-[#0071e3] focus:ring-4 focus:ring-blue-100 rounded-2xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all placeholder:text-gray-400"
                      value={formData.projectName}
                      onChange={e => setFormData({...formData, projectName: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Technical Brief</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Describe your requirements, core technical stack, and expected outcomes..." 
                    className="w-full px-5 py-4 bg-white border border-gray-200 focus:border-[#0071e3] focus:ring-4 focus:ring-blue-100 rounded-2xl text-[14px] font-medium text-[#1d1d1f] outline-none transition-all resize-none placeholder:text-gray-400"
                    value={formData.projectBrief}
                    onChange={e => setFormData({...formData, projectBrief: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Target Budget</label>
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0071e3]" />
                      <select 
                        required
                        className="w-full pl-11 pr-4 py-4 bg-white border border-gray-200 focus:border-[#0071e3] focus:ring-4 focus:ring-blue-100 rounded-2xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all appearance-none"
                        value={formData.budget}
                        onChange={e => setFormData({...formData, budget: e.target.value})}
                      >
                        <option value="">Select range</option>
                        <option>$10k - $25k</option>
                        <option>$25k - $50k</option>
                        <option>$50k - $100k</option>
                        <option>$100k+</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2 px-1">Desired Timeline</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0071e3]" />
                      <select 
                        required
                        className="w-full pl-11 pr-4 py-4 bg-white border border-gray-200 focus:border-[#0071e3] focus:ring-4 focus:ring-blue-100 rounded-2xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all appearance-none"
                        value={formData.timeline}
                        onChange={e => setFormData({...formData, timeline: e.target.value})}
                      >
                        <option value="">Select range</option>
                        <option>&lt; 1 Month</option>
                        <option>1 - 3 Months</option>
                        <option>3 - 6 Months</option>
                        <option>6+ Months</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0071e3]/5 border border-blue-200 p-5 rounded-2xl flex items-start gap-4">
                <Zap className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5 fill-[#0071e3]" />
                <p className="text-[12px] text-[#0071e3] font-bold leading-relaxed uppercase tracking-wide">
                  Enterprise Priority Channel: <span className="font-black text-slate-900 underline underline-offset-2">Avg. Response 4-6h</span>
                </p>
              </div>

              <button 
                disabled={isSubmitting || !formData.projectName || !formData.projectBrief}
                className="w-full py-5 bg-[#0071e3] text-white rounded-2xl font-black text-[16px] hover:bg-[#0077ed] transition-all shadow-xl shadow-blue-500/10 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 animate-shine"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Send Brief to {providers.length} Agencies <ArrowRight className="w-5 h-5" /></>
                )}
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="p-12 text-center animate-in zoom-in-95 duration-500">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto mb-8 shadow-inner relative border border-green-100">
                <CheckCircle2 className="w-12 h-12" />
                <div className="absolute inset-0 bg-green-200 rounded-full animate-ping opacity-20"></div>
              </div>
              <h3 className="text-[32px] font-black text-[#1d1d1f] mb-4 tracking-tighter leading-none">Inquiries Dispatched.</h3>
              <p className="text-gray-500 font-medium mb-10 text-[17px] leading-relaxed max-w-sm mx-auto">
                Your project brief has been encrypted and sent to the executive teams of <span className="text-[#1d1d1f] font-bold">{providers.length} providers</span>.
              </p>
              
              <div className="bg-gray-50 rounded-2xl p-7 mb-10 text-left border border-gray-100">
                 <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Pipeline Status</div>
                 <ul className="space-y-4">
                   {[
                     "The providers review your technical requirements",
                     "An analyst confirms project feasibility across nodes",
                     "You'll be notified as each agency responds"
                   ].map((t, i) => (
                     <li key={i} className="flex gap-4 text-[13px] font-bold text-[#1d1d1f]">
                       <div className="w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[10px] text-[#0071e3] shrink-0 font-black shadow-sm">{i+1}</div>
                       <span className="leading-tight">{t}</span>
                     </li>
                   ))}
                 </ul>
              </div>

              <button 
                onClick={handleFinalize}
                className="w-full py-5 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] hover:bg-black transition-all active:scale-95 shadow-2xl group flex items-center justify-center gap-2"
              >
                Go to My Dashboard
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InquiryModal;
