import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  Mail, 
  Globe, 
  ExternalLink,
  MessageSquare,
  AlertCircle,
  History,
  Lock,
  ChevronRight,
  Sparkles,
  Zap,
  Target,
  Phone,
  MoreHorizontal
} from 'lucide-react';
import { Provider } from '../types';

interface Props {
  provider: Provider;
  onBack: () => void;
}

const CmsProviderDetail: React.FC<Props> = ({ provider, onBack }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(provider.verified);

  const historyEvents = [
    { type: 'Account', message: 'Profile created by system crawler', date: 'Oct 12, 2023 09:42 AM', icon: <Users className="w-4 h-4" /> },
    { type: 'Verification', message: 'DNS Ownership verification initiated', date: 'Jan 10, 2024 02:15 PM', icon: <Globe className="w-4 h-4" /> },
    { type: 'Verification', message: 'Official Claim by "Jane Smith" (CEO)', date: 'Jan 12, 2024 11:30 AM', icon: <ShieldCheck className="w-4 h-4" /> },
    { type: 'Billing', message: 'Annual Verified Subscription active', date: 'Jan 12, 2024 11:35 AM', icon: <Zap className="w-4 h-4" /> },
    { type: 'Audit', message: 'Technical audit (Code Quality) started', date: 'Feb 01, 2024 04:00 PM', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const listingManagers = [
    { 
      name: 'Jane Smith', 
      role: 'Chief Executive Officer', 
      email: 'jane.smith@' + provider.website.replace('https://', ''), 
      phone: '+1 (555) 012-3456',
      isPrimary: true,
      avatar: 'JS'
    },
    { 
      name: 'Marcus Thorne', 
      role: 'Director of Marketing', 
      email: 'm.thorne@' + provider.website.replace('https://', ''), 
      phone: '+1 (555) 012-7890',
      isPrimary: false,
      avatar: 'MT'
    }
  ];

  const operationalStats = [
    { label: 'Total Inquiries', value: '428', icon: <MessageSquare className="w-5 h-5 text-[#0071e3]" /> },
    { label: 'Profile Traffic', value: '12.4k', icon: <TrendingUp className="w-5 h-5 text-green-500" /> },
    { label: 'Neural Matches', value: '184', icon: <Sparkles className="w-5 h-5 text-purple-500" /> },
    { label: 'Shortlist Rate', value: '14.2%', icon: <Target className="w-5 h-5 text-amber-500" /> }
  ];

  const handleToggleVerification = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setVerificationStatus(!verificationStatus);
      setIsVerifying(false);
    }, 1000);
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen flex flex-col">
      {/* Detail Header */}
      <header className="bg-white border-b border-slate-200 h-16 shrink-0 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-black text-slate-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to List
          </button>
          <div className="w-px h-6 bg-slate-200"></div>
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
               <img src={provider.logo} alt={provider.name} className="w-6 h-6 object-contain" />
             </div>
             <h1 className="text-[16px] font-black text-slate-900 tracking-tight">{provider.name}</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <div className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-widest flex items-center gap-2 ${verificationStatus ? 'bg-blue-50 text-[#0071e3]' : 'bg-slate-100 text-slate-500'}`}>
             <ShieldCheck className="w-3.5 h-3.5" />
             {verificationStatus ? 'Verified Partner' : 'Standard Listing'}
           </div>
           <div className="w-px h-6 bg-slate-200"></div>
           <button className="px-4 py-1.5 bg-[#1d1d1f] text-white rounded-lg text-[12px] font-black hover:bg-black transition-all">
             View on Live Site
           </button>
        </div>
      </header>

      <div className="flex-grow p-8 max-w-[1400px] mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Management & Stats - 8 cols */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {operationalStats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-[24px] font-black text-slate-900">{stat.value}</div>
                  <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Verification Control */}
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm overflow-hidden relative">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071e3] opacity-5 blur-[80px] rounded-full -mr-32 -mt-32"></div>
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                 <div className="max-w-md">
                   <h3 className="text-[20px] font-black text-slate-900 mb-2">Trust Lifecycle Management</h3>
                   <p className="text-[14px] text-slate-500 font-medium leading-relaxed">
                     Control the verification status and technical audit flags for this provider. Revoking verification will immediately hide the badge on the live site.
                   </p>
                 </div>
                 <div className="flex flex-col gap-3 shrink-0">
                    <button 
                      onClick={handleToggleVerification}
                      disabled={isVerifying}
                      className={`px-10 py-4 rounded-2xl font-black text-[15px] transition-all shadow-xl flex items-center justify-center gap-3 ${
                        verificationStatus 
                          ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-amber-500/20' 
                          : 'bg-[#0071e3] text-white hover:bg-[#0077ed] shadow-blue-500/20'
                      }`}
                    >
                      {isVerifying ? (
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        verificationStatus ? 'Revoke Verification' : 'Force Verification'
                      )}
                      {!isVerifying && <ShieldCheck className="w-5 h-5" />}
                    </button>
                    <p className="text-[11px] text-center text-slate-400 font-bold uppercase tracking-widest">
                      Last update: 2 hours ago
                    </p>
                 </div>
               </div>
               
               <div className="grid md:grid-cols-3 gap-6 mt-10 pt-10 border-t border-slate-100">
                  {[
                    { label: 'DNS Verified', status: true },
                    { label: 'CEO Interview', status: true },
                    { label: 'Audit Passed', status: verificationStatus }
                  ].map((check, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                       {check.status ? (
                         <CheckCircle2 className="w-5 h-5 text-green-500" />
                       ) : (
                         <AlertCircle className="w-5 h-5 text-slate-300" />
                       )}
                       <span className={`text-[13px] font-bold ${check.status ? 'text-slate-900' : 'text-slate-400'}`}>{check.label}</span>
                    </div>
                  ))}
               </div>
            </div>

            {/* Listing Managers / Contact Info */}
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-[18px] font-black text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#0071e3]" />
                  Authorized Listing Managers
                </h3>
                <button className="text-[12px] font-black text-[#0071e3] uppercase tracking-widest hover:underline">
                  Invite Member
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {listingManagers.map((user, i) => (
                  <div key={i} className="group p-6 bg-slate-50/50 border border-slate-100 rounded-3xl hover:bg-white hover:shadow-lg transition-all relative">
                    {user.isPrimary && (
                      <div className="absolute top-4 right-4 bg-blue-100 text-[#0071e3] px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest">
                        Primary
                      </div>
                    )}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 font-black text-sm border border-slate-100 shadow-sm group-hover:bg-[#0071e3] group-hover:text-white group-hover:border-[#0071e3] transition-all">
                        {user.avatar}
                      </div>
                      <div>
                        <h4 className="text-[15px] font-black text-slate-900">{user.name}</h4>
                        <p className="text-[12px] text-slate-400 font-bold uppercase tracking-widest">{user.role}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-[13px] font-medium text-slate-600">
                        <Mail className="w-4 h-4 text-slate-400" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-3 text-[13px] font-medium text-slate-600">
                        <Phone className="w-4 h-4 text-slate-400" />
                        {user.phone}
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                      <button className="text-[12px] font-black text-[#0071e3] flex items-center gap-1.5 hover:underline">
                        Send Direct Email
                        <ExternalLink className="w-3 h-3" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Overview / Snapshot */}
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
               <h3 className="text-[18px] font-black text-slate-900 mb-6">Operational Data</h3>
               <div className="grid md:grid-cols-2 gap-10">
                 <div className="space-y-6">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Technical Focus</span>
                      <div className="flex flex-wrap gap-2">
                        {provider.useCases.map(uc => (
                          <span key={uc} className="px-3 py-1 bg-slate-50 rounded-lg text-[12px] font-bold text-slate-600">{uc}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Industry Depth</span>
                      <div className="flex flex-wrap gap-2">
                        {provider.industries.map(ind => (
                          <span key={ind} className="px-3 py-1 bg-slate-50 rounded-lg text-[12px] font-bold text-slate-600">{ind}</span>
                        ))}
                      </div>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <div className="p-5 bg-slate-50 rounded-2xl">
                       <div className="flex justify-between items-end mb-2">
                         <span className="text-[12px] font-bold text-slate-500">Global Match Velocity</span>
                         <span className="text-[14px] font-black text-[#0071e3]">92/100</span>
                       </div>
                       <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-slate-100">
                         <div className="h-full bg-[#0071e3] transition-all duration-1000" style={{ width: '92%' }}></div>
                       </div>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-2xl">
                       <div className="flex justify-between items-end mb-2">
                         <span className="text-[12px] font-bold text-slate-500">Admin Quality Score</span>
                         <span className="text-[14px] font-black text-green-600">Elite</span>
                       </div>
                       <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-slate-100">
                         <div className="h-full bg-green-500 transition-all duration-1000" style={{ width: '100%' }}></div>
                       </div>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column: History & Metadata - 4 cols */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
               <h3 className="text-[18px] font-black text-slate-900 mb-8 flex items-center gap-2">
                 <History className="w-5 h-5 text-slate-400" />
                 Event Timeline
               </h3>
               
               <div className="relative space-y-8">
                  <div className="absolute left-5 top-2 bottom-2 w-px bg-slate-100"></div>
                  {historyEvents.map((event, i) => (
                    <div key={i} className="relative flex gap-4">
                       <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 relative z-10 text-slate-400">
                         {event.icon}
                       </div>
                       <div>
                         <div className="text-[13px] font-black text-slate-900">{event.type}</div>
                         <p className="text-[13px] text-slate-500 font-medium leading-snug">{event.message}</p>
                         <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{event.date}</div>
                       </div>
                    </div>
                  ))}
               </div>
               
               <button className="w-full mt-10 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-[12px] font-bold text-slate-500 transition-all flex items-center justify-center gap-2 group">
                 View Full Audit Logs
                 <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-all" />
               </button>
            </div>

            <div className="bg-slate-900 text-white rounded-[32px] p-8 relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                 <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[60%] bg-[#0071e3] blur-[120px] rounded-full"></div>
               </div>
               
               <div className="relative z-10">
                 <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                   <Lock className="w-6 h-6 text-[#0071e3]" />
                 </div>
                 <h4 className="text-[18px] font-black mb-4">Admin Permissions</h4>
                 <p className="text-[13px] text-slate-400 font-medium leading-relaxed mb-8">
                   You are currently editing this provider as a Super Admin. All changes are logged and visible to the technical integrity council.
                 </p>
                 <div className="space-y-4">
                   <button className="w-full py-3 border border-white/10 rounded-xl text-[12px] font-black hover:bg-white/5 transition-all">Export JSON Snapshot</button>
                   <button className="w-full py-3 border border-red-500/30 text-red-400 rounded-xl text-[12px] font-black hover:bg-red-500/10 transition-all">Nuke from Directory</button>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CmsProviderDetail;