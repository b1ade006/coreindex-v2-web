
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Building2, 
  Globe, 
  Mail, 
  User, 
  // Added missing Users icon import
  Users,
  CheckCircle2, 
  ChevronRight, 
  ShieldCheck, 
  Target, 
  Zap, 
  Handshake,
  MessageSquare,
  Lock,
  ArrowRight
} from 'lucide-react';

interface Props {
  onBack: () => void;
}

const PartnershipApplication: React.FC<Props> = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    website: '',
    contactName: '',
    email: '',
    partnerType: 'Solution Partner',
    technicalFocus: '',
    message: ''
  });

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-green-50 rounded-[40px] flex items-center justify-center text-green-500 mb-8 shadow-inner border border-green-100">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-[36px] font-black text-[#1d1d1f] tracking-tight mb-4">Application Received.</h2>
        <p className="text-[18px] text-gray-500 font-medium max-w-md mx-auto mb-12 leading-relaxed">
          Our Strategic Partnerships team has received your application for the <span className="text-[#0071e3] font-bold">{formData.partnerType}</span> program. Expect a response within 48 business hours.
        </p>
        <button 
          onClick={onBack}
          className="px-12 py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] hover:bg-black transition-all shadow-xl shadow-gray-200"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-24">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 h-20 sticky top-0 z-[100] px-8 flex items-center justify-between">
        <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-[#0071e3] transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-px h-6 bg-gray-100"></div>
            <h1 className="text-[15px] font-black tracking-tight text-[#1d1d1f]">Partnership Application</h1>
          </div>

          <div className="flex items-center gap-10">
            <div className="hidden md:flex items-center gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${
                    step >= i ? 'bg-[#0071e3] text-white' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {i}
                  </div>
                  {i < 3 && <div className={`w-8 h-0.5 rounded-full ${step > i ? 'bg-[#0071e3]' : 'bg-gray-100'}`}></div>}
                </div>
              ))}
            </div>
            <div className="bg-blue-50 px-3 py-1 rounded-full text-[10px] font-black text-[#0071e3] uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Secure Portal
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[800px] mx-auto px-6 pt-16">
        <div className="text-center mb-16">
           <Handshake className="w-12 h-12 text-[#0071e3] mx-auto mb-6" />
           <h2 className="text-[42px] font-black text-[#1d1d1f] tracking-tighter leading-tight mb-4">
             Join the <span className="text-[#0071e3]">CoreIndex Network.</span>
           </h2>
           <p className="text-[18px] text-gray-500 font-medium">Provision your node in the global intelligence ecosystem.</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-[48px] p-8 md:p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 opacity-50 blur-[80px] rounded-full -mr-32 -mt-32"></div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-10">
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest px-1">Company Name</label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        required
                        type="text" 
                        className="w-full pl-11 pr-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                        placeholder="e.g. Acme AI"
                        value={formData.companyName}
                        onChange={e => setFormData({...formData, companyName: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest px-1">Corporate Website</label>
                    <div className="relative">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        required
                        type="url" 
                        className="w-full pl-11 pr-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                        placeholder="https://acme.ai"
                        value={formData.website}
                        onChange={e => setFormData({...formData, website: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest px-1">Point of Contact</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        required
                        type="text" 
                        className="w-full pl-11 pr-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                        placeholder="Full Name"
                        value={formData.contactName}
                        onChange={e => setFormData({...formData, contactName: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest px-1">Work Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        required
                        type="email" 
                        className="w-full pl-11 pr-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                        placeholder="name@acme.ai"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest px-1">Partnership Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {['Solution Partner', 'Technology Partner', 'Strategic Partner'].map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({...formData, partnerType: type})}
                        className={`p-6 rounded-[28px] border-2 transition-all text-left ${
                          formData.partnerType === type 
                            ? 'bg-blue-50 border-[#0071e3] ring-4 ring-blue-100 shadow-md' 
                            : 'bg-white border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg mb-4 flex items-center justify-center ${formData.partnerType === type ? 'bg-[#0071e3] text-white' : 'bg-gray-100 text-gray-400'}`}>
                           {/* Fix: Users icon now correctly imported */}
                           {type === 'Solution Partner' ? <Users className="w-4 h-4" /> : type === 'Technology Partner' ? <Zap className="w-4 h-4" /> : <Target className="w-4 h-4" />}
                        </div>
                        <div className="text-[14px] font-black text-[#1d1d1f] mb-1">{type}</div>
                        <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Select tier</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest px-1">Technical Specialization</label>
                  <select 
                    required
                    className="w-full px-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all appearance-none"
                    value={formData.technicalFocus}
                    onChange={e => setFormData({...formData, technicalFocus: e.target.value})}
                  >
                    <option value="">Select Primary Tech</option>
                    <option>Generative AI / LLM</option>
                    <option>Machine Learning Ops</option>
                    <option>Computer Vision</option>
                    <option>Infrastructure & GPU Cloud</option>
                    <option>Data Engineering</option>
                  </select>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest px-1">Proposal / Objectives</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-5 top-5 w-4 h-4 text-gray-300" />
                    <textarea 
                      rows={5}
                      className="w-full pl-13 pr-5 py-5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-3xl text-[14px] font-medium outline-none transition-all resize-none leading-relaxed"
                      placeholder="Describe how a partnership with CoreIndex aligns with your growth strategy..."
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border border-slate-100 rounded-[32px] flex items-start gap-4">
                  <Lock className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[13px] font-black text-[#1d1d1f]">NDA Protocol Enabled</h4>
                    <p className="text-[12px] text-gray-500 font-medium leading-relaxed">
                      Submission initiates our standard partner confidentiality protocol. All proposal data is stored in a zero-knowledge administrative vault.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-10 border-t border-gray-50">
              <button 
                type="button"
                onClick={step === 1 ? onBack : handlePrev}
                className="text-[13px] font-black uppercase tracking-widest text-gray-400 hover:text-[#1d1d1f] transition-colors"
              >
                {step === 1 ? 'Cancel' : 'Previous'}
              </button>

              <button 
                type={step === 3 ? 'submit' : 'button'}
                onClick={step === 3 ? undefined : handleNext}
                disabled={isSubmitting}
                className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {step === 3 ? 'Submit Application' : 'Next Step'}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <p className="mt-12 text-center text-[12px] text-gray-400 font-medium max-w-md mx-auto leading-relaxed">
          By submitting, you acknowledge that you have read and agree to the <button className="text-gray-900 font-bold hover:underline">Partner Program Agreement</button> and <button className="text-gray-900 font-bold hover:underline">Technical Vetting Standards</button>.
        </p>
      </div>
    </div>
  );
};

export default PartnershipApplication;
