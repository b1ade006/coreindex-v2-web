
import React, { useState, useEffect } from 'react';
import { Provider, Inquiry } from '../types';
import { MOCK_PROVIDERS, USE_CASES } from '../constants';
import { 
  Bookmark, 
  Trash2, 
  Mail, 
  ChevronRight, 
  Download, 
  Sparkles, 
  LayoutGrid,
  History as HistoryIcon,
  Settings,
  ShieldCheck,
  Star,
  User,
  Linkedin,
  Lock,
  Bell,
  Eye,
  CheckCircle2,
  RefreshCw,
  Cpu,
  Globe,
  Briefcase,
  Trophy,
  Zap,
  X,
  Target,
  MessageSquare,
  Clock,
  ArrowUpRight,
  FileText,
  ArrowLeft,
  ChevronDown,
  Calendar,
  DollarSign,
  AlertCircle,
  Users,
  Building2
} from 'lucide-react';

interface Props {
  initialTab?: 'shortlist' | 'profile' | 'settings' | 'reviews' | 'inquiries';
  shortlist: Provider[];
  inquiries?: Inquiry[];
  onViewProfile: (provider: Provider) => void;
  onRemoveFromShortlist: (id: string) => void;
}

const AccountDashboard: React.FC<Props> = ({ 
  initialTab = 'shortlist', 
  shortlist, 
  inquiries = [], 
  onViewProfile, 
  onRemoveFromShortlist 
}) => {
  const [activeTab, setActiveTab] = useState<'shortlist' | 'profile' | 'settings' | 'reviews' | 'inquiries'>(initialTab);
  const [marketingOptIn, setMarketingOptIn] = useState(true);
  const [isImporting, setIsImporting] = useState(false);
  const [profileStrength, setProfileStrength] = useState(65);
  const [isTierModalOpen, setIsTierModalOpen] = useState(false);
  const [viewingInquiryId, setViewingInquiryId] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const viewingInquiry = inquiries.find(inq => inq.id === viewingInquiryId);

  // Status management options
  const statusOptions = [
    { label: 'Awaiting Response', color: 'bg-blue-50 text-blue-600 border-blue-100', icon: <Clock className="w-3.5 h-3.5" /> },
    { label: 'Interviewing', color: 'bg-purple-50 text-purple-600 border-purple-100', icon: <Users className="w-3.5 h-3.5" /> },
    { label: 'Negotiating', color: 'bg-amber-50 text-amber-600 border-amber-100', icon: <DollarSign className="w-3.5 h-3.5" /> },
    { label: 'Hired', color: 'bg-green-50 text-green-700 border-green-200', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { label: 'Declined', color: 'bg-gray-50 text-gray-500 border-gray-100', icon: <X className="w-3.5 h-3.5" /> },
  ];

  // Mock data for reviews submitted by the user
  const myReviews = [
    {
      id: 'ur1',
      provider: MOCK_PROVIDERS[1],
      rating: 5,
      status: 'Verified',
      date: 'Jan 15, 2024',
      comment: "Outstanding technical depth on our computer vision project. Their team was highly responsive and delivered ahead of schedule.",
      project: "Retail Inventory AI"
    },
    {
      id: 'ur2',
      provider: MOCK_PROVIDERS[0],
      rating: 4,
      status: 'Under Review',
      date: 'Feb 02, 2024',
      comment: "Impressive LLM fine-tuning capabilities. Security protocols were top-notch, though initial setup took longer than expected.",
      project: "Enterprise Knowledge Base"
    }
  ];

  const recommendations = MOCK_PROVIDERS.filter(p => !shortlist.find(s => s.id === p.id)).slice(0, 2);

  const getBusinessScreenshot = (id: string) => {
    const photos: Record<string, string> = {
      'p1': '1460925895917-afdab827c52f',
      'p2': '1551288049-bbbda536339a',
      'p3': '1581091226825-a6a2a5aee158',
      'p4': '1451187580459-43490279c0fa',
    };
    const baseId = id.split(' ')[0];
    const photoId = photos[baseId] || '1486312338219-ce68d2c6f44d';
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80';
  };

  const handleLinkedInImport = () => {
    setIsImporting(true);
    setTimeout(() => {
      setIsImporting(false);
      setProfileStrength(85);
    }, 2000);
  };

  return (
    <div className="bg-[#fbfcfd] min-h-screen relative">
      {/* Dashboard Header */}
      <section className="bg-white border-b border-gray-100 pt-12 pb-10">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-20 h-20 bg-[#1d1d1f] rounded-[28px] flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-gray-200">
                  A
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-50 border-4 border-white rounded-full"></div>
              </div>
              <div>
                <h1 className="text-[32px] font-black text-[#1d1d1f] tracking-tight">Welcome back, Alex</h1>
                <p className="text-gray-500 font-medium flex items-center gap-2">
                  Enterprise Buyer Account • 
                  <button 
                    onClick={() => setIsTierModalOpen(true)}
                    className="text-[#0071e3] font-bold hover:underline flex items-center gap-1 group"
                  >
                    Core Strategist [PRO]
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-6 py-3 bg-[#f5f5f7] rounded-xl text-[14px] font-bold hover:bg-gray-200 transition-all">
                <Download className="w-4 h-4" />
                Export Shortlist
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-[#0071e3] text-white rounded-xl text-[14px] font-black shadow-lg shadow-blue-500/10 hover:bg-[#0077ed] transition-all">
                <Mail className="w-4 h-4" />
                Contact Selected
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Tiers Modal */}
      {isTierModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsTierModalOpen(false)}
          />
          <div className="relative w-full max-w-[700px] bg-white rounded-[40px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] overflow-hidden animate-in zoom-in-95 fade-in duration-300 flex flex-col max-h-[90vh]">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">CoreIndex Karma</h2>
                <p className="text-[13px] text-gray-500 font-medium">Your platform influence and membership status.</p>
              </div>
              <button onClick={() => setIsTierModalOpen(false)} className="p-2 hover:bg-gray-50 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-8 space-y-10 custom-scrollbar">
              {/* Progress Tracker */}
              <div className="bg-[#fbfcfd] border border-gray-100 rounded-[32px] p-8">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <span className="text-[11px] font-black text-[#0071e3] uppercase tracking-widest block mb-1">Current Level</span>
                    <h3 className="text-[20px] font-black text-[#1d1d1f] flex items-center gap-2">
                      <Trophy className="w-5 h-5 text-amber-500" />
                      Core Strategist [PRO]
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-1">Karma Points</span>
                    <span className="text-[20px] font-black text-[#1d1d1f]">840 / 1000</span>
                  </div>
                </div>
                
                <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden mb-4">
                  <div className="absolute left-0 top-0 h-full bg-[#0071e3] rounded-full transition-all duration-1000" style={{ width: '84%' }}></div>
                  <div className="absolute left-[25%] top-0 w-px h-full bg-white/30"></div>
                  <div className="absolute left-[50%] top-0 w-px h-full bg-white/30"></div>
                  <div className="absolute left-[75%] top-0 w-px h-full bg-white/30"></div>
                </div>
                
                <p className="text-[13px] text-gray-500 font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#0071e3]" />
                  160 Karma points until <strong>Neural Visionary</strong> status.
                </p>
              </div>

              {/* Tiers Grid */}
              <div className="grid gap-4">
                {[
                  {
                    name: "Explorer",
                    karma: "0+",
                    icon: <Globe className="w-5 h-5" />,
                    benefits: ["Public Shortlist", "Basic Search", "Standard Inquiries"],
                    status: "completed",
                    color: "text-gray-400"
                  },
                  {
                    name: "Validator",
                    karma: "250+",
                    icon: <CheckCircle2 className="w-5 h-5" />,
                    benefits: ["Verified Reviewer Badge", "Detailed Vendor Analytics", "Priority Support"],
                    status: "completed",
                    color: "text-green-500"
                  },
                  {
                    name: "Core Strategist",
                    karma: "750+",
                    icon: <Target className="w-5 h-5" />,
                    benefits: ["Neural Match Priority", "Exportable PDF Shortlists", "RFP Template Engine"],
                    status: "current",
                    color: "text-[#0071e3]"
                  },
                  {
                    name: "Neural Visionary",
                    karma: "1000+",
                    icon: <Zap className="w-5 h-5" />,
                    benefits: ["Early Beta Access", "Dedicated Analyst Support", "Industry Leadership Index"],
                    status: "locked",
                    color: "text-purple-500"
                  }
                ].map((tier, idx) => (
                  <div 
                    key={idx} 
                    className={`p-6 rounded-[24px] border transition-all flex flex-col sm:flex-row items-center gap-6 ${
                      tier.status === 'current' ? 'bg-blue-50/50 border-[#0071e3]/30 ring-1 ring-[#0071e3]/10' : 
                      tier.status === 'locked' ? 'bg-white border-gray-100 opacity-60' : 'bg-white border-gray-100'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                      tier.status === 'current' ? 'bg-[#0071e3] text-white shadow-lg shadow-blue-500/20' : 
                      tier.status === 'locked' ? 'bg-gray-50 text-gray-300' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {tier.icon}
                    </div>
                    
                    <div className="flex-grow text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                        <h4 className="text-[17px] font-black text-[#1d1d1f]">{tier.name}</h4>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                          tier.status === 'current' ? 'bg-blue-100 text-[#0071e3]' : 'bg-gray-100 text-gray-400'
                        }`}>
                          {tier.karma} Karma
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1">
                        {tier.benefits.map((benefit, bIdx) => (
                          <div key={bIdx} className="flex items-center gap-1.5 text-[12px] font-medium text-gray-500">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gray-300" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0">
                      {tier.status === 'completed' && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                      {tier.status === 'current' && <span className="text-[11px] font-black text-[#0071e3] uppercase">Current Level</span>}
                      {tier.status === 'locked' && <Lock className="w-5 h-5 text-gray-300" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-8 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-gray-200 shadow-sm text-[#0071e3]">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[13px] font-black text-[#1d1d1f]">Increase your Karma</div>
                  <p className="text-[11px] text-gray-500 font-medium">Verified reviews grant 50 points each.</p>
                </div>
              </div>
              <button className="bg-[#1d1d1f] text-white px-8 py-3 rounded-xl font-black text-[13px] hover:bg-black transition-all">
                Write a Review
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Persistent Sidebar Navigation */}
          <div className="lg:w-64 shrink-0 space-y-2">
            <button 
              onClick={() => { setActiveTab('shortlist'); setViewingInquiryId(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${
                activeTab === 'shortlist' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-transparent text-gray-500 hover:bg-gray-50'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              My Shortlist
            </button>
            <button 
              onClick={() => { setActiveTab('inquiries'); setViewingInquiryId(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all relative ${
                activeTab === 'inquiries' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-transparent text-gray-500 hover:bg-gray-50'
              }`}
            >
              <Mail className="w-4 h-4" />
              My Inquiries
              {inquiries.length > 0 && (
                <span className={`absolute right-3 px-2 py-0.5 rounded-full text-[10px] font-black transition-all ${
                  activeTab === 'inquiries' ? 'bg-[#0071e3] text-white' : 'bg-blue-100 text-[#0071e3]'
                }`}>
                  {inquiries.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => { setActiveTab('reviews'); setViewingInquiryId(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${
                activeTab === 'reviews' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-transparent text-gray-500 hover:bg-gray-50'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              My Reviews
            </button>
            <button 
              onClick={() => { setActiveTab('profile'); setViewingInquiryId(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${
                activeTab === 'profile' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-transparent text-gray-500 hover:bg-gray-50'
              }`}
            >
              <User className="w-4 h-4" />
              Public Profile
            </button>
            <button 
              onClick={() => { setActiveTab('settings'); setViewingInquiryId(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${
                activeTab === 'settings' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-transparent text-gray-500 hover:bg-gray-50'
              }`}
            >
              <Settings className="w-4 h-4" />
              Account Settings
            </button>
            
            <div className="pt-8 mt-8 border-t border-gray-100">
               <div className="bg-blue-50/50 p-5 rounded-2xl">
                 <h4 className="text-[11px] font-black text-[#0071e3] uppercase tracking-widest mb-2">Shortlist Status</h4>
                 <div className="flex items-center justify-between text-[13px] font-bold text-[#1d1d1f]">
                   <span>Saved Providers</span>
                   <span className="bg-[#0071e3] text-white px-2 py-0.5 rounded-full text-[10px]">{shortlist.length}</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-grow min-w-0">
            {activeTab === 'shortlist' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center justify-between">
                  <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">Saved Providers</h2>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-400 hover:text-[#0071e3]">
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-400">
                      <HistoryIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {shortlist.length > 0 ? (
                  <div className="grid gap-6">
                    {shortlist.map((provider) => (
                      <div key={provider.id} className="bg-white border border-gray-100 rounded-[24px] p-6 hover:shadow-xl transition-all group relative">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="w-full md:w-48 aspect-video bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                            <img 
                              src={getBusinessScreenshot(provider.id)}
                              className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all"
                              alt={provider.name}
                              onError={handleImageError}
                            />
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="text-[18px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] cursor-pointer" onClick={() => onViewProfile(provider)}>
                                  {provider.name}
                                </h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <div className="flex text-[#ffb33e]">
                                    {[...Array(5)].map((_, i) => <Star key={i} className={`w-3 h-3 ${i < Math.floor(provider.rating) ? 'fill-current' : 'text-gray-200'}`} />)}
                                  </div>
                                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{provider.reviewsCount} Reviews</span>
                                </div>
                              </div>
                              <button 
                                onClick={() => onRemoveFromShortlist(provider.id)}
                                className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-[14px] text-gray-500 font-medium leading-relaxed mb-4 line-clamp-2">
                              {provider.description}
                            </p>
                            <div className="flex items-center gap-6">
                              <div>
                                <span className="text-[10px] font-black text-gray-300 uppercase block mb-0.5">Min Project</span>
                                <span className="text-[14px] font-black text-[#1d1d1f]">{provider.minProjectSize}</span>
                              </div>
                              <button className="ml-auto text-[13px] font-black text-[#0071e3] hover:underline flex items-center gap-1">
                                Contact Sales
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border-2 border-dashed border-gray-100 rounded-[32px] py-20 text-center">
                    <Bookmark className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <h3 className="text-[18px] font-black text-[#1d1d1f] mb-2">Your shortlist is empty</h3>
                    <p className="text-gray-400 font-medium mb-8">Save agencies as you browse to compare them here.</p>
                    <button className="bg-[#1d1d1f] text-white px-8 py-3 rounded-xl font-bold text-[14px]">
                      Browse Top Agencies
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'inquiries' && !viewingInquiryId && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">Active Inquiries ({inquiries.length})</h2>
                    <p className="text-gray-500 font-medium">Track responses and project approvals from AI partners.</p>
                  </div>
                  <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-[12px] font-black flex items-center gap-2 border border-green-100 shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    Priority Lead Network
                  </div>
                </div>

                {inquiries.length > 0 ? (
                  <div className="grid gap-6">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="bg-white border border-gray-100 rounded-[32px] p-8 hover:shadow-xl transition-all group">
                         <div className="flex flex-col md:flex-row gap-8">
                           <div className="w-20 h-20 bg-gray-50 border border-gray-100 rounded-2xl p-3 flex items-center justify-center shrink-0">
                              <img src={inq.providerLogo} alt={inq.providerName} className="w-full h-full object-contain" />
                           </div>
                           <div className="flex-grow">
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                <div>
                                  <h3 className="text-[18px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">{inq.project}</h3>
                                  <div className="flex items-center gap-2 text-[12px] font-bold text-gray-400">
                                     <span>Recipient: {inq.providerName}</span>
                                     <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                                     <span>Sent {inq.date}</span>
                                  </div>
                                </div>
                                <div className="px-4 py-1.5 bg-blue-50 text-[#0071e3] rounded-full text-[11px] font-black uppercase tracking-wider flex items-center gap-2 self-start md:self-center border border-blue-100 shadow-sm">
                                   <Clock className="w-3.5 h-3.5 animate-pulse" />
                                   {inq.status}
                                </div>
                             </div>
                             
                             <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-gray-50 mb-6">
                                <div>
                                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Status</span>
                                  <span className="text-[14px] font-bold text-[#1d1d1f]">Analyzing Brief</span>
                                </div>
                                <div>
                                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Budget</span>
                                  <span className="text-[14px] font-bold text-[#1d1d1f]">{inq.budget}</span>
                                </div>
                                <div>
                                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Encrypted</span>
                                  <span className="text-[14px] font-bold text-green-600 flex items-center gap-1"><Lock className="w-3 h-3" /> Yes</span>
                                </div>
                                <div>
                                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Priority</span>
                                  <span className="text-[14px] font-bold text-[#0071e3]">Enterprise</span>
                                </div>
                             </div>

                             <div className="flex items-center justify-between">
                                <p className="text-[13px] text-gray-500 font-medium italic line-clamp-1">"{inq.brief}"</p>
                                <button 
                                  onClick={() => setViewingInquiryId(inq.id)}
                                  className="flex items-center gap-1.5 text-[13px] font-black text-[#0071e3] hover:underline whitespace-nowrap ml-4 group"
                                >
                                  Full History 
                                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </button>
                             </div>
                           </div>
                         </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border-2 border-dashed border-gray-100 rounded-[32px] py-20 text-center">
                    <Mail className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <h3 className="text-[18px] font-black text-[#1d1d1f] mb-2">No active inquiries</h3>
                    <p className="text-gray-400 font-medium mb-8">Select providers and request a quote to see them here.</p>
                  </div>
                )}
              </div>
            )}

            {/* NEW: Inquiry History Detail Page */}
            {activeTab === 'inquiries' && viewingInquiry && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center justify-between">
                   <button 
                    onClick={() => setViewingInquiryId(null)}
                    className="flex items-center gap-2 text-[12px] font-black text-gray-400 uppercase tracking-widest hover:text-[#1d1d1f] transition-colors group"
                   >
                     <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                     Back to Inquiries
                   </button>
                   <div className="flex gap-2">
                     <button className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-[12px] font-bold hover:bg-gray-50 transition-all flex items-center gap-2 shadow-sm">
                       <Download className="w-4 h-4" />
                       Export PDF Audit
                     </button>
                   </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[40px] overflow-hidden shadow-xl">
                   {/* Inquiry Detail Header */}
                   <div className="p-8 lg:p-12 border-b border-gray-100 bg-gradient-to-br from-white to-slate-50/50">
                      <div className="flex flex-col lg:flex-row justify-between gap-10">
                        <div className="flex gap-8 items-start">
                          <div className="w-20 h-20 bg-white border border-gray-100 rounded-2xl p-4 flex items-center justify-center shrink-0 shadow-sm">
                            <img src={viewingInquiry.providerLogo} alt={viewingInquiry.providerName} className="w-full h-full object-contain" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight leading-none">{viewingInquiry.project}</h2>
                              <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
                              <span className="text-[12px] font-bold text-gray-400">ID: {viewingInquiry.id.split('-')[2]}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-6">
                               <div className="flex items-center gap-2 text-[14px] font-bold text-gray-500">
                                  <Building2 className="w-4 h-4 text-[#0071e3]" />
                                  Recipient: <span className="text-[#1d1d1f]">{viewingInquiry.providerName}</span>
                               </div>
                               <div className="flex items-center gap-2 text-[14px] font-bold text-gray-500">
                                  <Calendar className="w-4 h-4 text-[#0071e3]" />
                                  Sent: <span className="text-[#1d1d1f]">{viewingInquiry.date}</span>
                               </div>
                               <div className="flex items-center gap-2 text-[14px] font-bold text-gray-500">
                                  <Lock className="w-4 h-4 text-green-500" />
                                  <span className="text-green-600">Enterprise Encrypted</span>
                               </div>
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0 flex flex-col items-end gap-3">
                           <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Inquiry Pipeline Status</div>
                           <div className="relative group">
                              <button className="px-6 py-3 bg-white border border-gray-200 rounded-2xl text-[14px] font-black text-[#1d1d1f] flex items-center gap-3 shadow-md hover:border-[#0071e3] transition-all min-w-[200px] justify-between">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-[#0071e3]" />
                                  {viewingInquiry.status}
                                </div>
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                              </button>
                              {/* Status Dropdown Mock */}
                              <div className="absolute top-full right-0 mt-2 w-full bg-white border border-gray-100 rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all z-20 py-2">
                                {statusOptions.map((opt, i) => (
                                  <button key={i} className="w-full text-left px-5 py-3 hover:bg-gray-50 flex items-center gap-3 transition-colors">
                                    <span className={`p-1.5 rounded-lg ${opt.color.split(' ')[0]}`}>
                                      {React.cloneElement(opt.icon as React.ReactElement, { className: "w-3.5 h-3.5" })}
                                    </span>
                                    <span className="text-[13px] font-bold text-[#1d1d1f]">{opt.label}</span>
                                  </button>
                                ))}
                              </div>
                           </div>
                        </div>
                      </div>
                   </div>

                   {/* Inquiry Details Body */}
                   <div className="p-8 lg:p-12 grid lg:grid-cols-12 gap-12">
                      <div className="lg:col-span-8 space-y-12">
                         <section>
                            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-50 pb-2">Technical Brief Submitted</h3>
                            <div className="bg-gray-50 rounded-3xl p-8 relative">
                               <MessageSquare className="absolute top-8 right-8 w-12 h-12 text-gray-100" />
                               <p className="text-[17px] text-gray-600 font-medium leading-relaxed relative z-10 italic">
                                 "{viewingInquiry.brief}"
                               </p>
                            </div>
                         </section>

                         <section>
                            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-50 pb-2">Project Vitals</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                               <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Target Budget</div>
                                  <div className="text-[18px] font-black text-[#1d1d1f]">{viewingInquiry.budget}</div>
                               </div>
                               <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Timeline</div>
                                  <div className="text-[18px] font-black text-[#1d1d1f]">{viewingInquiry.timeline}</div>
                               </div>
                               <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Match Precision</div>
                                  <div className="text-[18px] font-black text-blue-600">92% Node Logic</div>
                               </div>
                            </div>
                         </section>

                         <section>
                            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-50 pb-2">Event Timeline</h3>
                            <div className="space-y-6 relative ml-4">
                               <div className="absolute left-[-17px] top-4 bottom-4 w-0.5 bg-gray-100"></div>
                               {[
                                 { label: 'Inquiry Sent', desc: 'Brief encrypted and dispatched to provider dashboard.', date: 'Today, 10:42 AM', status: 'completed' },
                                 { label: 'Analyst FE Review', desc: 'CoreIndex technical analyst verified project feasibility.', date: 'Today, 11:15 AM', status: 'completed' },
                                 { label: 'Provider Receipt', desc: 'NeuralNexus Systems executive team notified of inquiry.', date: 'Today, 11:20 AM', status: 'completed' },
                                 { label: 'Response Pending', desc: 'Waiting for provider to initialize communication channel.', date: 'Awaiting...', status: 'pending' },
                               ].map((step, i) => (
                                 <div key={i} className="relative pl-8">
                                    <div className={`absolute left-[-26px] top-1.5 w-5 h-5 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${step.status === 'completed' ? 'bg-green-500' : 'bg-blue-100 animate-pulse'}`}>
                                      {step.status === 'completed' && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                                    </div>
                                    <div className="flex flex-col sm:flex-row justify-between gap-2">
                                       <h4 className={`text-[15px] font-black ${step.status === 'completed' ? 'text-[#1d1d1f]' : 'text-[#0071e3]'}`}>{step.label}</h4>
                                       <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{step.date}</span>
                                    </div>
                                    <p className="text-[13px] text-gray-500 font-medium mt-1 leading-relaxed">{step.desc}</p>
                                 </div>
                               ))}
                            </div>
                         </section>
                      </div>

                      {/* Detail Sidebar */}
                      <div className="lg:col-span-4 space-y-8">
                         <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                            <h4 className="text-[14px] font-black text-[#1d1d1f] mb-6 flex items-center gap-2">
                               <AlertCircle className="w-4 h-4 text-amber-500" />
                               Manage Status
                            </h4>
                            <p className="text-[12px] text-gray-500 font-medium leading-relaxed mb-8">
                               Manually updating the project status helps CoreIndex maintain accuracy in the provider's performance index.
                            </p>
                            
                            <div className="space-y-3">
                               {statusOptions.slice(1).map((opt, i) => (
                                 <button 
                                  key={i} 
                                  className={`w-full py-4 px-6 rounded-2xl border-2 transition-all text-left flex items-center justify-between group bg-white hover:shadow-lg hover:border-[#0071e3] border-gray-100`}
                                 >
                                    <div className="flex items-center gap-3">
                                      <span className={`p-2 rounded-xl transition-colors group-hover:bg-[#0071e3] group-hover:text-white ${opt.color.split(' ')[0]}`}>
                                        {opt.icon}
                                      </span>
                                      <span className="text-[14px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">{opt.label}</span>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#0071e3] transition-colors" />
                                 </button>
                               ))}
                            </div>
                         </div>

                         <div className="bg-[#1d1d1f] rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-20 blur-[60px] rounded-full"></div>
                            <h4 className="text-[18px] font-black mb-4 relative z-10">Neural Take</h4>
                            <p className="text-[13px] text-gray-400 font-medium leading-relaxed mb-6 relative z-10">
                               This provider has a 92% match score for your brief. Their last 3 RAG projects were delivered <span className="text-white font-bold">ahead of schedule</span>.
                            </p>
                            <button 
                              onClick={() => onViewProfile(MOCK_PROVIDERS.find(p => p.id === viewingInquiry.providerId)!)}
                              className="w-full py-3 bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-xl font-black text-[12px] uppercase tracking-widest transition-all"
                            >
                               Re-audit Provider
                            </button>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">My Reviews</h2>
                    <p className="text-gray-500 font-medium">Tracking your contributions to the AI marketplace integrity.</p>
                  </div>
                  <div className="bg-blue-50 text-[#0071e3] px-4 py-2 rounded-xl text-[12px] font-black flex items-center gap-2">
                    <Trophy className="w-4 h-4" />
                    +100 Karma earned
                  </div>
                </div>

                <div className="grid gap-6">
                  {myReviews.map((review) => (
                    <div key={review.id} className="bg-white border border-gray-100 rounded-[32px] p-8 hover:shadow-lg transition-all">
                      <div className="flex flex-col sm:flex-row gap-6">
                        <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-2xl p-2 flex items-center justify-center shrink-0">
                          <img src={review.provider.logo} alt={review.provider.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-grow">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                            <div>
                              <h3 className="text-[18px] font-black text-[#1d1d1f] hover:text-[#0071e3] cursor-pointer mb-1" onClick={() => onViewProfile(review.provider)}>
                                {review.provider.name}
                              </h3>
                              <div className="flex items-center gap-3">
                                <div className="flex text-[#ffb33e]">
                                  {[...Array(5)].map((_, i) => <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />)}
                                </div>
                                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{review.date}</span>
                              </div>
                            </div>
                            <div className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider flex items-center gap-2 ${
                              review.status === 'Verified' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                              {review.status === 'Verified' ? <ShieldCheck className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                              {review.status}
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-1">Project Audited</span>
                            <div className="text-[14px] font-bold text-[#1d1d1f] flex items-center gap-2">
                              <Briefcase className="w-4 h-4 text-[#0071e3]" />
                              {review.project}
                            </div>
                          </div>

                          <blockquote className="text-[15px] font-medium text-gray-600 leading-relaxed bg-[#fbfcfd] p-5 rounded-2xl border border-gray-50 italic">
                            "{review.comment}"
                          </blockquote>

                          <div className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between">
                            <div className="flex gap-4">
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Quality</span>
                                <span className="text-[14px] font-black text-green-600">5.0</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Schedule</span>
                                <span className="text-[14px] font-black text-green-600">5.0</span>
                              </div>
                            </div>
                            <button className="text-[13px] font-black text-gray-400 hover:text-[#0071e3] transition-colors">Edit Audit</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[28px] font-black text-[#1d1d1f] tracking-tight">Public Profile</h2>
                    <p className="text-gray-500 font-medium">Manage how agencies and providers see you during inquiries.</p>
                  </div>
                  <div className="hidden md:block text-right">
                    <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1">Profile Strength</div>
                    <div className="w-40 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#0071e3] transition-all duration-1000" 
                        style={{ width: `${profileStrength}%` }}
                      ></div>
                    </div>
                    <div className="text-[12px] font-black text-[#0071e3] mt-1">{profileStrength}% Complete</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Left Column: Basic Info */}
                  <div className="md:col-span-2 space-y-8">
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <div className="flex items-center gap-2 mb-6">
                        <User className="w-5 h-5 text-[#0071e3]" />
                        <h3 className="text-[18px] font-black text-[#1d1d1f]">Identity & Role</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Display Name</label>
                          <input 
                            type="text"
                            defaultValue="Alex Johnson"
                            className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Professional Title</label>
                          <div className="relative">
                            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input 
                              type="text"
                              defaultValue="Director of Innovation"
                              className="w-full pl-11 pr-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Company</label>
                          <input 
                            type="text"
                            defaultValue="Global FinTech Corp"
                            className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Primary Industry</label>
                          <div className="relative">
                            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <select className="w-full pl-11 pr-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all appearance-none">
                              <option>Fintech</option>
                              <option>Healthcare</option>
                              <option>Manufacturing</option>
                              <option>Retail</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-8">
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Professional Bio</label>
                        <textarea 
                          rows={4}
                          placeholder="Tell agencies about your project needs and leadership focus..."
                          className="w-full px-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-medium outline-none transition-all resize-none"
                          defaultValue="Leading AI transformation for enterprise financial systems. Interested in LLM security, high-frequency predictive modeling, and agentic workflows."
                        />
                      </div>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <div className="flex items-center gap-2 mb-6">
                        <Cpu className="w-5 h-5 text-[#0071e3]" />
                        <h3 className="text-[18px] font-black text-[#1d1d1f]">AI Interest Tags</h3>
                      </div>
                      <p className="text-[13px] text-gray-400 font-medium mb-4">Select the areas of AI you are currently auditing for your organization.</p>
                      
                      <div className="flex flex-wrap gap-2">
                        {USE_CASES.map(uc => (
                          <button 
                            key={uc.id}
                            className="px-4 py-2 bg-[#f5f5f7] hover:bg-[#0071e3] hover:text-white rounded-full text-[13px] font-bold transition-all"
                          >
                            {uc.name}
                          </button>
                        ))}
                        <button className="px-4 py-2 border border-dashed border-gray-300 text-gray-400 rounded-full text-[13px] font-bold hover:border-[#0071e3] hover:text-[#0071e3] transition-all">
                          + Add Custom
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Profile Actions */}
                  <div className="space-y-8">
                    <div className="bg-[#0077b5] rounded-[32px] p-8 text-white relative overflow-hidden shadow-lg group">
                      <Linkedin className="absolute -bottom-6 -right-6 w-32 h-32 opacity-10 group-hover:scale-110 transition-transform duration-700" />
                      <h3 className="text-[18px] font-black mb-2 flex items-center gap-2">
                        <Linkedin className="w-5 h-5" />
                        LinkedIn Sync
                      </h3>
                      <p className="text-[13px] text-white/80 font-medium mb-6">
                        Keep your role, company, and bio updated automatically from your professional profile.
                      </p>
                      
                      <button 
                        onClick={handleLinkedInImport}
                        disabled={isImporting}
                        className="w-full bg-white text-[#0077b5] py-4 rounded-xl font-black text-[13px] flex items-center justify-center gap-2 hover:bg-[#f0f9ff] transition-all disabled:opacity-70"
                      >
                        {isImporting ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <RefreshCw className="w-4 h-4" />
                        )}
                        {isImporting ? 'Syncing...' : 'Refresh Data'}
                      </button>
                      
                      <div className="mt-4 flex items-center justify-center gap-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Last synced 2 hours ago</span>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <div className="flex items-center gap-2 mb-6">
                        <Eye className="w-5 h-5 text-[#0071e3]" />
                        <h3 className="text-[18px] font-black text-[#1d1d1f]">Privacy Controls</h3>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                          <div>
                            <div className="text-[14px] font-bold text-[#1d1d1f]">Public Name</div>
                            <div className="text-[11px] text-gray-400 font-medium">Show full name on reviews</div>
                          </div>
                          <button className="w-10 h-6 bg-green-500 rounded-full relative transition-colors">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                          </button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                          <div>
                            <div className="text-[14px] font-bold text-[#1d1d1f]">Work Email</div>
                            <div className="text-[11px] text-gray-400 font-medium">Allow agencies to see email</div>
                          </div>
                          <button className="w-10 h-6 bg-gray-200 rounded-full relative transition-colors">
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                          </button>
                        </div>
                      </div>
                    </div>

                    <button className="w-full bg-[#1d1d1f] text-white py-5 rounded-2xl font-black text-[15px] hover:bg-black transition-all shadow-xl active:scale-[0.98]">
                      Save Profile Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <h2 className="text-[28px] font-black text-[#1d1d1f] tracking-tight">Account Settings</h2>
                  <p className="text-gray-500 font-medium">Manage your security preferences and communication options.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Security Column */}
                  <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                    <h3 className="text-[18px] font-black text-[#1d1d1f] mb-6 flex items-center gap-2">
                      <Lock className="w-5 h-5 text-[#0071e3]" />
                      Security Information
                    </h3>
                    
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                      <div>
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Current Password</label>
                        <input 
                          type="password"
                          className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">New Password</label>
                        <input 
                          type="password"
                          className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Confirm New Password</label>
                        <input 
                          type="password"
                          className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium outline-none transition-all"
                        />
                      </div>
                      
                      <button className="w-full bg-[#1d1d1f] text-white py-3.5 rounded-xl font-black text-[13px] hover:bg-black transition-all mt-4">
                        Update Password
                      </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-[14px] font-black text-[#1d1d1f]">Two-Factor Authentication</h4>
                          <p className="text-[12px] text-gray-400 font-medium">Add an extra layer of protection</p>
                        </div>
                        <button className="text-[12px] font-black text-[#0071e3] hover:underline">Enable</button>
                      </div>
                    </div>
                  </div>

                  {/* Communications Column */}
                  <div className="space-y-8">
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <h3 className="text-[18px] font-black text-[#1d1d1f] mb-6 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-[#0071e3]" />
                        Marketing & Notifications
                      </h3>

                      <div className="space-y-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="text-[14px] font-black text-[#1d1d1f]">Marketing Emails</h4>
                            <p className="text-[12px] text-gray-400 font-medium leading-relaxed">
                              Receive the weekly "CoreIndex Elite" report featuring new vetted agencies and trending AI use cases.
                            </p>
                          </div>
                          <button 
                            onClick={() => setMarketingOptIn(!marketingOptIn)}
                            className={`shrink-0 w-12 h-6 rounded-full relative transition-colors ${marketingOptIn ? 'bg-green-500' : 'bg-gray-200'}`}
                          >
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${marketingOptIn ? 'right-1' : 'left-1'}`}></div>
                          </button>
                        </div>

                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="text-[14px] font-black text-[#1d1d1f]">Direct Messages</h4>
                            <p className="text-[12px] text-gray-400 font-medium leading-relaxed">
                              Get notified when an agency responds to your inquiry or shortlist request.
                            </p>
                          </div>
                          <div className="shrink-0 w-12 h-6 bg-green-50 rounded-full relative">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-red-50 border border-red-100 rounded-[32px] p-8">
                      <h3 className="text-[16px] font-black text-red-600 mb-2 tracking-tight">Danger Zone</h3>
                      <p className="text-[13px] text-red-400 font-medium mb-6">Once you delete your account, there is no going back. All shortlist data will be erased.</p>
                      <button className="w-full bg-white border border-red-200 text-red-500 py-3.5 rounded-xl font-black text-[13px] hover:bg-red-100 transition-all">
                        Deactivate Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Smart Insights */}
          {(activeTab === 'shortlist' || activeTab === 'reviews' || activeTab === 'inquiries') && !viewingInquiryId && (
            <div className="lg:w-80 shrink-0 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="bg-[#1d1d1f] rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#0071e3] opacity-20 blur-[60px] rounded-full"></div>
                <div className="relative z-10">
                  <div className="w-10 h-10 bg-[#0071e3] rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="text-[20px] font-black mb-3">Neural Match</h3>
                  <p className="text-[13px] text-gray-400 font-medium leading-relaxed mb-6">
                    Based on your recent <span className="text-white">Inquiry</span>, we've identified 2 other elite partners with similar technical depth.
                  </p>
                  
                  <div className="space-y-4">
                    {recommendations.map(rec => (
                      <div key={rec.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 cursor-pointer transition-all" onClick={() => onViewProfile(rec)}>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-white rounded-lg p-1.5 flex items-center justify-center overflow-hidden">
                            <img 
                              src={rec.logo} 
                              alt={rec.name} 
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://picsum.photos/seed/ai/200/200';
                              }}
                            />
                          </div>
                          <span className="text-[13px] font-black text-white">{rec.name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-[#0071e3] uppercase">98% Match</span>
                          <ChevronRight className="w-3 h-3 text-gray-500" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-[32px] p-8">
                <h3 className="text-[16px] font-black text-[#1d1d1f] mb-6 flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-400" />
                  Inquiry Tools
                </h3>
                <div className="space-y-4">
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-[13px] font-bold text-gray-600 transition-all flex items-center justify-between group">
                    RFP Template Generator
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-[13px] font-bold text-gray-600 transition-all flex items-center justify-between group">
                    NDA Framework Library
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-[13px] font-bold text-gray-600 transition-all flex items-center justify-between group">
                    Benchmark ROI Guide
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountDashboard;
