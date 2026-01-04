
import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ChevronRight, 
  CheckCircle2, 
  Target, 
  Calendar, 
  DollarSign, 
  Sparkles, 
  Megaphone, 
  Search,
  Zap,
  Globe,
  Layout,
  Mail,
  Building2,
  ShieldCheck,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { MOCK_PROVIDERS, INDUSTRIES, USE_CASES } from '../constants';

interface Props {
  onBack: () => void;
}

const CmsAddPlacement: React.FC<Props> = ({ onBack }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    providerId: '',
    campaignName: '',
    type: 'Category Takeover',
    target: '',
    budget: '$2,500',
    startDate: '',
    endDate: '',
    notes: ''
  });

  const placementTypes = [
    { id: 'ct', name: 'Category Takeover', desc: 'Top spot in a specific sector or capability grid.', icon: <Layout className="w-5 h-5" /> },
    { id: 'kw', name: 'Keyword Sponsorship', desc: 'Bid on high-intent search terms.', icon: <Search className="w-5 h-5" /> },
    { id: 'nm', name: 'Neural Match Priority', desc: 'Rank #1 in selection algorithm results.', icon: <Zap className="w-5 h-5" /> },
    { id: 'ns', name: 'Newsletter Feature', desc: 'Sponsorship in The Intelligence Report.', icon: <Mail className="w-5 h-5" /> }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="p-12 flex flex-col items-center justify-center min-h-[80vh] text-center animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-[#0071e3] mb-8 shadow-inner border border-blue-100">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-[32px] font-black text-slate-900 tracking-tight mb-4">Ad Placement Deployed.</h2>
        <p className="text-[16px] text-slate-500 font-medium max-w-md mx-auto mb-10 leading-relaxed">
          The new campaign is now indexed and will begin serving impressions across the network within 15 minutes.
        </p>
        <div className="flex gap-4">
          <button 
            onClick={onBack}
            className="px-8 py-3.5 bg-slate-900 text-white rounded-xl font-black text-[14px] hover:bg-black transition-all"
          >
            Manage Campaigns
          </button>
          <button 
            onClick={() => { setIsSuccess(false); setFormData({ ...formData, campaignName: '' }); }}
            className="px-8 py-3.5 bg-white border border-slate-200 rounded-xl font-black text-[14px] hover:bg-slate-50 transition-all"
          >
            Add Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-[1000px] mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="mb-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[12px] font-black text-slate-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Cancel & Exit
        </button>
        <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Configure New Placement</h2>
        <p className="text-slate-500 font-medium">Provision sponsored inventory for a verified agency.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 pb-20">
        {/* Section 1: Entity & Identity */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                <Building2 className="w-5 h-5" />
             </div>
             <h3 className="text-[18px] font-black text-slate-900">Advertiser Identity</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Verified Provider</label>
              <select 
                required
                className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all appearance-none"
                value={formData.providerId}
                onChange={e => setFormData({...formData, providerId: e.target.value})}
              >
                <option value="">Select a Provider</option>
                {MOCK_PROVIDERS.filter(p => p.verified).map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Internal Campaign Name</label>
              <input 
                required
                type="text" 
                className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                value={formData.campaignName}
                onChange={e => setFormData({...formData, campaignName: e.target.value})}
                placeholder="e.g. Q1 Healthcare Focus"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Placement Type */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                <Target className="w-5 h-5" />
             </div>
             <h3 className="text-[18px] font-black text-slate-900">Inventory Type</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {placementTypes.map((t) => (
              <div 
                key={t.id}
                onClick={() => setFormData({...formData, type: t.name})}
                className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                  formData.type === t.name 
                    ? 'bg-blue-50 border-[#0071e3] shadow-md ring-1 ring-blue-100' 
                    : 'bg-white border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.type === t.name ? 'bg-[#0071e3] text-white' : 'bg-slate-100 text-slate-400'}`}>
                      {t.icon}
                   </div>
                   <h4 className={`text-[15px] font-black ${formData.type === t.name ? 'text-slate-900' : 'text-slate-600'}`}>{t.name}</h4>
                </div>
                <p className="text-[12px] text-slate-500 font-medium leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Targeting & Budget */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                <DollarSign className="w-5 h-5" />
             </div>
             <h3 className="text-[18px] font-black text-slate-900">Budget & Target</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Placement Target</label>
                  <div className="flex items-center gap-1.5 text-[10px] font-black text-blue-600 uppercase">
                    <RefreshCw className="w-3" /> Synced from Taxonomy
                  </div>
                </div>
                <select 
                  required
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all appearance-none"
                  value={formData.target}
                  onChange={e => setFormData({...formData, target: e.target.value})}
                >
                  <option value="">Select Category / Skill</option>
                  <optgroup label="Industries">
                    {/* Fixed typo: INDUSTITIES -> INDUSTRIES */}
                    {INDUSTRIES.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                  </optgroup>
                  <optgroup label="Capabilities">
                    {USE_CASES.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
                  </optgroup>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Monthly Billing Cap</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    required
                    type="text" 
                    className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                    value={formData.budget}
                    onChange={e => setFormData({...formData, budget: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      required
                      type="date" 
                      className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                      value={formData.startDate}
                      onChange={e => setFormData({...formData, startDate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">End Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      required
                      type="date" 
                      className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                      value={formData.endDate}
                      onChange={e => setFormData({...formData, endDate: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-1">Billing Notes (Internal)</label>
                <input 
                  type="text" 
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                  placeholder="PO number or special discounts..."
                />
              </div>
            </div>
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
             disabled={isSubmitting || !formData.providerId}
             className="px-12 py-4 bg-[#1d1d1f] hover:bg-black text-white rounded-2xl font-black text-[15px] shadow-2xl shadow-slate-900/20 transition-all active:scale-[0.98] flex items-center gap-2 disabled:opacity-50"
           >
             {isSubmitting ? (
               <>
                 <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                 Deploying Campaign...
               </>
             ) : (
               <>
                 Launch Ad Placement
                 <ChevronRight className="w-5 h-5" />
               </>
             )}
           </button>
        </div>
      </form>
    </div>
  );
};

export default CmsAddPlacement;
