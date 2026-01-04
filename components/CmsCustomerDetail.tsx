import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Users, 
  CheckCircle2, 
  BarChart3, 
  TrendingUp, 
  Mail, 
  MapPin, 
  History, 
  Lock, 
  ChevronRight, 
  MessageSquare, 
  Bookmark, 
  ShieldCheck, 
  Zap, 
  Target, 
  XCircle, 
  ExternalLink,
  Briefcase
} from 'lucide-react';
import { Customer } from '../types';

interface Props {
  customer: Customer;
  onBack: () => void;
}

const CmsCustomerDetail: React.FC<Props> = ({ customer, onBack }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [customerStatus, setCustomerStatus] = useState(customer.status);

  const activityEvents = [
    { type: 'Auth', message: 'Account created via LinkedIn OAuth', date: 'Jan 04, 2024 10:15 AM', icon: <Zap className="w-4 h-4" /> },
    { type: 'Engagement', message: 'Added "NeuralNexus Systems" to shortlist', date: 'Jan 05, 2024 02:40 PM', icon: <Bookmark className="w-4 h-4" /> },
    { type: 'Karma', message: '+50 pts earned (Verified Review submitted)', date: 'Jan 15, 2024 11:00 AM', icon: <TrendingUp className="w-4 h-4" /> },
    { type: 'Inquiry', message: 'Sent project brief to "Visionary AI Lab"', date: 'Jan 22, 2024 09:30 AM', icon: <Mail className="w-4 h-4" /> },
    { type: 'Audit', message: 'Neutral matching algorithm processed (3 matches)', date: 'Feb 02, 2024 03:22 PM', icon: <Target className="w-4 h-4" /> },
  ];

  const engagementStats = [
    { label: 'Total Inquiries', value: '12', icon: <MessageSquare className="w-5 h-5 text-[#0071e3]" /> },
    { label: 'Shortlist Size', value: '8', icon: <Bookmark className="w-5 h-5 text-purple-500" /> },
    { label: 'Karma Points', value: customer.karma.toString(), icon: <TrendingUp className="w-5 h-5 text-green-500" /> },
    { label: 'Matching Runs', value: '4', icon: <Target className="w-5 h-5 text-amber-500" /> }
  ];

  const handleToggleStatus = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setCustomerStatus(customerStatus === 'Active' ? 'Suspended' : 'Active');
      setIsUpdating(false);
    }, 800);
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
             <div className="w-8 h-8 bg-[#1d1d1f] rounded-lg flex items-center justify-center text-white text-[12px] font-black">
               {customer.name.charAt(0)}
             </div>
             <h1 className="text-[16px] font-black text-slate-900 tracking-tight">{customer.name}</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <div className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-widest flex items-center gap-2 ${customerStatus === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
             {customerStatus === 'Active' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
             {customerStatus}
           </div>
           <div className="w-px h-6 bg-slate-200"></div>
           <button className="text-[12px] font-black text-[#0071e3] hover:underline flex items-center gap-1">
             Send System Notification <ChevronRight className="w-3 h-3" />
           </button>
        </div>
      </header>

      <div className="flex-grow p-8 max-w-[1400px] mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Management & Stats - 8 cols */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {engagementStats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-[24px] font-black text-slate-900">{stat.value}</div>
                  <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Account Controls */}
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm overflow-hidden relative">
               <div className="absolute top-0 right-0 w-64 h-64 bg-slate-100 opacity-30 blur-[80px] rounded-full -mr-32 -mt-32"></div>
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                 <div className="max-w-md">
                   <h3 className="text-[20px] font-black text-slate-900 mb-2">User Access Management</h3>
                   <p className="text-[14px] text-slate-500 font-medium leading-relaxed">
                     Control this user's ability to search the directory and send inquiries. Suspended users can still view their data but cannot perform new actions.
                   </p>
                 </div>
                 <div className="flex flex-col gap-3 shrink-0">
                    <button 
                      onClick={handleToggleStatus}
                      disabled={isUpdating}
                      className={`px-10 py-4 rounded-2xl font-black text-[15px] transition-all shadow-xl flex items-center justify-center gap-3 ${
                        customerStatus === 'Active' 
                          ? 'bg-red-500 text-white hover:bg-red-600 shadow-red-500/20' 
                          : 'bg-green-600 text-white hover:bg-green-700 shadow-green-500/20'
                      }`}
                    >
                      {isUpdating ? (
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        customerStatus === 'Active' ? 'Suspend User' : 'Reactivate User'
                      )}
                    </button>
                    <p className="text-[11px] text-center text-slate-400 font-bold uppercase tracking-widest">
                      Last access: 2 hours ago
                    </p>
                 </div>
               </div>
            </div>

            {/* Profile Overview */}
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
               <div className="flex items-center justify-between mb-8">
                  <h3 className="text-[18px] font-black text-slate-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#0071e3]" />
                    User Identity Profile
                  </h3>
                  <button className="text-[12px] font-black text-[#0071e3] uppercase tracking-widest hover:underline">
                    Edit Profile
                  </button>
               </div>
               
               <div className="grid md:grid-cols-2 gap-12">
                 <div className="space-y-6">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Full Name</span>
                      <div className="text-[15px] font-bold text-slate-900">{customer.name}</div>
                    </div>
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Professional Title</span>
                      <div className="text-[15px] font-bold text-slate-900">{customer.role}</div>
                    </div>
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Company Entity</span>
                      <div className="text-[15px] font-bold text-slate-900 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        {customer.company}
                      </div>
                    </div>
                 </div>
                 <div className="space-y-6">
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Primary Email</span>
                      <div className="text-[15px] font-bold text-[#0071e3] flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {customer.email}
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Location Context</span>
                      <div className="text-[15px] font-bold text-slate-900 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        {customer.location || 'Not Provided'}
                      </div>
                    </div>
                    <div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2">Professional Bio</span>
                      <div className="text-[14px] font-medium text-slate-500 leading-relaxed italic">
                        "{customer.bio || 'No bio provided.'}"
                      </div>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column: History & Actions - 4 cols */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
               <h3 className="text-[18px] font-black text-slate-900 mb-8 flex items-center gap-2">
                 <History className="w-5 h-5 text-slate-400" />
                 Activity Log
               </h3>
               
               <div className="relative space-y-8">
                  <div className="absolute left-5 top-2 bottom-2 w-px bg-slate-100"></div>
                  {activityEvents.map((event, i) => (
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
                 View All Session Data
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
                 <h4 className="text-[18px] font-black mb-4">Admin Override</h4>
                 <p className="text-[13px] text-slate-400 font-medium leading-relaxed mb-8">
                   Administrative actions for this account are tracked. You can manually adjust karma points or trigger a password reset from here.
                 </p>
                 <div className="space-y-4">
                   <button className="w-full py-3 border border-white/10 rounded-xl text-[12px] font-black hover:bg-white/5 transition-all">Manually Grant Karma</button>
                   <button className="w-full py-3 border border-white/10 rounded-xl text-[12px] font-black hover:bg-white/5 transition-all">Force Password Reset</button>
                   <button className="w-full py-3 border border-red-500/30 text-red-400 rounded-xl text-[12px] font-black hover:bg-red-500/10 transition-all">Delete Account Forever</button>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CmsCustomerDetail;