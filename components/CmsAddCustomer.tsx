
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Users, 
  CheckCircle2, 
  Mail, 
  MapPin, 
  Briefcase, 
  ChevronRight, 
  Info,
  Zap,
  Building2,
  X,
  Plus
} from 'lucide-react';

interface Props {
  onBack: () => void;
}

const CmsAddCustomer: React.FC<Props> = ({ onBack }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    location: '',
    bio: '',
    initialKarma: '0',
    status: 'Active'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulation of data processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  if (isSuccess) {
    return (
      <div className="p-12 flex flex-col items-center justify-center min-h-[80vh] text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-8 shadow-inner border border-green-100">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-[32px] font-black text-slate-900 tracking-tight mb-4">Customer Account Provisioned.</h2>
        <p className="text-[16px] text-slate-500 font-medium max-w-md mx-auto mb-10 leading-relaxed">
          The new enterprise buyer profile has been indexed and an invitation has been dispatched to the provided email.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={onBack}
            className="px-8 py-3.5 bg-slate-900 text-white rounded-xl font-black text-[14px] hover:bg-black transition-all"
          >
            Manage Customers
          </button>
          <button 
            onClick={() => { setIsSuccess(false); setFormData({ ...formData, name: '', email: '' }); }}
            className="px-8 py-3.5 bg-white border border-slate-200 rounded-xl font-black text-[14px] hover:bg-slate-50 transition-all"
          >
            Add Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[800px] mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="mb-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[12px] font-black text-slate-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Cancel & Exit
        </button>
        <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Provision New Customer</h2>
        <p className="text-slate-500 font-medium">Create a new enterprise buyer account manually.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 pb-20">
        {/* Section 1: Basic Identity */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                <Users className="w-5 h-5" />
             </div>
             <h3 className="text-[18px] font-black text-slate-900">User Identity</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="e.g. Robert Oppenheimer"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  required
                  type="email" 
                  className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  placeholder="name@company.com"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Professional Details */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                <Briefcase className="w-5 h-5" />
             </div>
             <h3 className="text-[18px] font-black text-slate-900">Professional Context</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Company / Organization</label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  required
                  type="text" 
                  className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.company}
                  onChange={e => setFormData({...formData, company: e.target.value})}
                  placeholder="Global AI Labs"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Job Role / Title</label>
              <input 
                required
                type="text" 
                className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                placeholder="CTO"
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Location</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                  placeholder="Austin, TX"
                />
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block px-1">Professional Bio / Notes</label>
              <textarea 
                rows={4} 
                className="w-full px-5 py-4 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-medium leading-relaxed outline-none transition-all resize-none"
                value={formData.bio}
                onChange={e => setFormData({...formData, bio: e.target.value})}
                placeholder="Describe project needs or background..."
              />
            </div>
          </div>
        </div>

        {/* Section 3: Administrative Control */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
           <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                 <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-black text-slate-900">System Parameters</h3>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Initial Karma Balance</label>
                 <input 
                   type="number" 
                   className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                   value={formData.initialKarma}
                   onChange={e => setFormData({...formData, initialKarma: e.target.value})}
                 />
                 <p className="text-[10px] text-slate-400 font-bold px-1 uppercase">750+ grants Core Strategist status</p>
              </div>
              <div className="space-y-2">
                 <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Account Status</label>
                 <select 
                   className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all appearance-none"
                   value={formData.status}
                   onChange={e => setFormData({...formData, status: e.target.value})}
                 >
                   <option value="Active">Active (Default)</option>
                   <option value="Pending">Pending Audit</option>
                   <option value="Suspended">Suspended</option>
                 </select>
              </div>
           </div>

           <div className="mt-10 p-6 bg-blue-50 border border-blue-100 rounded-3xl flex items-start gap-4">
              <Info className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
              <p className="text-[12px] text-[#0071e3] font-medium leading-relaxed">
                Manually adding a customer bypasses the standard registration friction. The user will receive an automated email to set their password and verify their identity via LinkedIn.
              </p>
           </div>
        </div>

        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
           <button 
             type="button" 
             onClick={onBack}
             className="px-8 py-4 bg-white border border-slate-200 rounded-2xl font-black text-[15px] text-slate-500 hover:bg-slate-50 transition-all"
           >
             Cancel
           </button>
           <button 
             disabled={isSubmitting}
             className="px-12 py-4 bg-[#1d1d1f] hover:bg-black text-white rounded-2xl font-black text-[15px] shadow-2xl shadow-slate-900/20 transition-all active:scale-[0.98] flex items-center gap-2"
           >
             {isSubmitting ? (
               <>
                 <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                 Provisioning...
               </>
             ) : (
               <>
                 Activate Account
                 <ChevronRight className="w-5 h-5" />
               </>
             )}
           </button>
        </div>
      </form>
    </div>
  );
};

export default CmsAddCustomer;
