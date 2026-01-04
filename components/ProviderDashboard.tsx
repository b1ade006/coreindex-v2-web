
import React, { useState, useRef } from 'react';
import { 
  BarChart3, 
  Users, 
  Eye, 
  MessageSquare, 
  ShieldCheck, 
  Edit3, 
  Plus, 
  ExternalLink, 
  TrendingUp, 
  Settings, 
  ChevronRight,
  Globe,
  Briefcase,
  Zap,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  LayoutDashboard,
  FileText,
  Trophy,
  CreditCard,
  Receipt,
  Package,
  Download,
  AlertCircle,
  Camera,
  ImageIcon,
  Upload,
  RefreshCw,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  Lock,
  Target,
  Search,
  Activity,
  MousePointer2
} from 'lucide-react';
import { USE_CASES, INDUSTRIES } from '../constants';

interface ProviderDashboardProps {
  onUpgrade?: () => void;
  onManageSponsorship?: () => void;
  verified?: boolean;
}

const ProviderDashboard: React.FC<ProviderDashboardProps> = ({ onUpgrade, onManageSponsorship, verified = false }) => {
  const [activeTab, setActiveTab] = useState<'insights' | 'listing' | 'leads' | 'vetting' | 'billing' | 'seo' | 'sponsorship'>('insights');
  const isVerified = verified; 
  const fileInputRef = useRef<HTMLInputElement>(null);
  const screenshotInputRef = useRef<HTMLInputElement>(null);

  // Mock data for the provider's listing
  const [listing, setListing] = useState({
    name: "NeuralNexus Systems",
    tagline: "Empowering Enterprise with Sovereign Intelligence",
    website: "https://neuralnexus.ai",
    logo: "https://picsum.photos/seed/neural/200/200",
    screenshot: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    location: "San Francisco, CA",
    description: "NeuralNexus Systems is a boutique AI agency specializing in large language model fine-tuning for high-security enterprise environments.",
    slug: "neuralnexus-systems",
    metaTitle: "NeuralNexus Systems | Enterprise AI & LLM Specialists",
    metaDescription: "Verified AI partner specializing in RAG architectures and custom LLM fine-tuning for the Global 2000.",
    keywords: "Generative AI, Enterprise RAG, LLM Fine-tuning, Sovereign AI"
  });

  const stats = [
    { label: "Profile Views", value: "1,284", change: "+12%", icon: <Eye className="w-5 h-5" />, color: "text-blue-500" },
    { label: "Direct Inquiries", value: "42", change: "+5%", icon: <MessageSquare className="w-5 h-5" />, color: "text-green-500" },
    { label: "Shortlist Adds", value: "156", change: "+18%", icon: <Users className="w-5 h-5" />, color: "text-purple-500" },
    { label: "Search Rank", value: "#4", change: "Unchanged", icon: <TrendingUp className="w-5 h-5" />, color: "text-amber-500" }
  ];

  const vettingSteps = [
    { name: "Business Registration", status: "completed", date: "Jan 12, 2024" },
    { name: "Website Ownership", status: "completed", date: "Jan 12, 2024" },
    { name: "Identity Verification", status: "completed", date: "Jan 13, 2024" },
    { name: "First Client Interview", status: "completed", date: "Jan 20, 2024" },
    { name: "Technical Audit", status: "in-progress", date: "Est. Feb 15" },
    { name: "Verified Badge Issued", status: "pending", date: "Pending Audit" }
  ];

  const invoices = [
    { id: "INV-2024-001", date: "Jan 12, 2024", amount: "$499.00", status: "Paid", plan: "Verified Annual" },
    { id: "INV-2023-084", date: "Jan 12, 2023", amount: "$499.00", status: "Paid", plan: "Verified Annual" }
  ];

  const handleAssetUpdate = (type: 'logo' | 'screenshot') => {
    const randomId = Math.floor(Math.random() * 1000);
    if (type === 'logo') {
      setListing(prev => ({ ...prev, logo: `https://picsum.photos/seed/${randomId}/200/200` }));
    } else {
      setListing(prev => ({ ...prev, screenshot: `https://images.unsplash.com/photo-${1551288049 + randomId}?auto=format&fit=crop&w=1200&q=80` }));
    }
  };

  const allLeads = [
    { from: "Director of AI", company: "Goldman Sachs", subject: "LLM Fine-tuning Project", budget: "$100k+", date: "2h ago", unread: true },
    { from: "CTO", company: "UnitedHealth", subject: "Medical Image Diagnostics", budget: "$50k+", date: "5h ago", unread: true },
    { from: "Head of Data", company: "SpaceX", subject: "Predictive Analytics Architecture", budget: "$250k+", date: "1d ago", unread: false },
    { from: "VP Engineering", company: "Morgan Stanley", subject: "Enterprise RAG Audit", budget: "$75k+", date: "1d ago", unread: true },
    { from: "Innovation Lead", company: "Nike", subject: "Supply Chain Demand Prediction", budget: "$120k+", date: "2d ago", unread: true },
    { from: "Chief Data Officer", company: "Walmart", subject: "Retail Agentic Workflows", budget: "$500k+", date: "2d ago", unread: false },
    { from: "Technical Director", company: "Shell", subject: "Predictive Maintenance for Grids", budget: "$300k+", date: "3d ago", unread: false },
    { from: "Product Manager", company: "Netflix", subject: "Recommendation System Fine-tuning", budget: "$150k+", date: "4d ago", unread: false }
  ];

  const displayedLeads = isVerified ? allLeads : allLeads.slice(0, 5);

  return (
    <div className="bg-[#fbfcfd] min-h-screen">
      {/* Dashboard Top Nav */}
      <div className="bg-white border-b border-gray-100 pt-12 pb-8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center shadow-sm overflow-hidden">
                <img src={listing.logo} className="w-10 h-10 object-contain rounded-lg" alt="Logo" />
              </div>
              <div>
                <h1 className="text-[28px] font-black text-[#1d1d1f] tracking-tight">{listing.name}</h1>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Provider Dashboard</span>
                  <div className="h-3 w-px bg-gray-200"></div>
                  {isVerified ? (
                    <div className="flex items-center gap-1.5 text-[#0071e3] font-black text-[11px] uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Intelligence
                    </div>
                  ) : (
                    <button 
                      onClick={() => setActiveTab('billing')}
                      className="flex items-center gap-1.5 text-amber-600 font-black text-[11px] uppercase tracking-wider hover:text-amber-700 transition-colors"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Free Plan • Get Verified
                    </button>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-white border border-gray-200 rounded-xl text-[14px] font-bold text-[#1d1d1f] hover:border-[#0071e3] transition-all flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Preview Public Profile
              </button>
              <button className="px-6 py-3 bg-[#0071e3] text-white rounded-xl text-[14px] font-black shadow-lg shadow-blue-500/10 hover:bg-[#0077ed] transition-all flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" />
                Go Live
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar Tabs */}
          <div className="lg:w-64 shrink-0 space-y-1.5">
            {[
              { id: 'insights', label: 'Analytics & Insights', icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: 'listing', label: 'Manage Listing', icon: <Edit3 className="w-4 h-4" /> },
              ...(isVerified ? [{ id: 'sponsorship', label: 'Manage Sponsorship', icon: <Target className="w-4 h-4" /> }] : []),
              { id: 'seo', label: 'SEO Management', icon: <Search className="w-4 h-4" /> },
              { id: 'leads', label: 'Inquiries & Leads', icon: <MessageSquare className="w-4 h-4" /> },
              { id: 'vetting', label: 'Vetting Roadmap', icon: <Trophy className="w-4 h-4" /> },
              { id: 'billing', label: 'Plans & Billing', icon: <CreditCard className="w-4 h-4" /> }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'sponsorship') {
                    onManageSponsorship?.();
                  } else {
                    setActiveTab(tab.id as any);
                  }
                }}
                className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3.5 rounded-xl text-[14px] font-bold transition-all relative ${
                  activeTab === tab.id ? 'bg-[#1d1d1f] text-white shadow-xl' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                {tab.label}
                {tab.id === 'billing' && !isVerified && (
                  <span className="absolute right-3 w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                )}
                {tab.id === 'seo' && isVerified && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                )}
              </button>
            ))}
            <div className="h-px bg-gray-100 my-4" />
            <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-[14px] font-bold text-gray-400 hover:text-[#1d1d1f] transition-all">
              <Settings className="w-4 h-4" />
              Store Settings
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-grow min-w-0">
            {/* Global Upgrade Nudge if not verified */}
            {!isVerified && activeTab !== 'billing' && (
              <div className="mb-8 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-black text-amber-900 tracking-tight">Unlock 4x More Enterprise Visibility</h4>
                    <p className="text-[13px] text-amber-700 font-medium">Your current "Free" listing is hidden from top-tier search results.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('billing')}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-xl font-black text-[13px] transition-all whitespace-nowrap shadow-xl shadow-amber-600/10 flex items-center gap-2"
                >
                  Get Verified Now
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {activeTab === 'insights' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {/* Sponsorship Quick Link (Special Card for Verified) */}
                {isVerified && (
                  <div className="bg-[#1d1d1f] rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl group cursor-pointer" onClick={onManageSponsorship}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071e3] opacity-20 blur-[80px] rounded-full -mr-32 -mt-32"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-[#0071e3] rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20">
                          <Target className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h3 className="text-[20px] font-black tracking-tight leading-tight mb-1">Search Result Sponsorship</h3>
                          <p className="text-[14px] text-gray-400 font-medium">Capture high-intent traffic by bidding on elite AI keywords.</p>
                        </div>
                      </div>
                      <button className="bg-white text-[#1d1d1f] px-8 py-3 rounded-xl font-black text-[14px] flex items-center gap-2 group-hover:bg-[#0071e3] group-hover:text-white transition-all">
                        Manage Bids
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm relative group">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center ${stat.color}`}>
                          {stat.icon}
                        </div>
                        <span className={`text-[11px] font-black ${stat.change.includes('+') ? 'text-green-500' : 'text-gray-400'}`}>
                          {stat.change}
                        </span>
                      </div>
                      <div className="text-[24px] font-black text-[#1d1d1f]">{stat.value}</div>
                      <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</div>
                      
                      {!isVerified && (stat.label === 'Search Rank' || stat.label === 'Profile Views') && (
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity rounded-[24px] flex items-center justify-center p-4 text-center">
                          <button onClick={() => setActiveTab('billing')} className="text-[10px] font-black text-[#0071e3] uppercase bg-white border border-blue-100 px-3 py-1.5 rounded-lg shadow-sm">
                            Unlock Full Analytics
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Performance Chart Placeholder */}
                <div className="bg-white border border-gray-100 rounded-[32px] p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-[18px] font-black text-[#1d1d1f]">Intent Velocity</h3>
                      <p className="text-[13px] text-gray-400 font-medium">Daily profile views vs. inquiries.</p>
                    </div>
                    <select className="bg-gray-50 border-none rounded-lg px-3 py-1.5 text-[12px] font-bold outline-none">
                      <option>Last 30 Days</option>
                      <option>Last 90 Days</option>
                    </select>
                  </div>
                  <div className="h-64 w-full bg-gray-50 rounded-2xl flex items-end p-6 gap-2 relative">
                    {!isVerified && (
                      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] rounded-2xl">
                        <div className="bg-[#1d1d1f] text-white p-6 rounded-3xl shadow-2xl max-w-xs text-center border border-gray-700">
                          <Lock className="w-8 h-8 text-[#0071e3] mx-auto mb-3" />
                          <h4 className="font-black text-[16px] mb-2 tracking-tight">Enterprise Intelligence Locked</h4>
                          <p className="text-[12px] text-gray-400 font-medium leading-relaxed mb-6">
                            Verified partners get access to granular intent data, including specific company names viewing your profile.
                          </p>
                          <button 
                            onClick={() => setActiveTab('billing')}
                            className="bg-[#0071e3] text-white px-8 py-2.5 rounded-xl font-black text-[12px] hover:bg-[#0077ed] transition-all"
                          >
                            Upgrade to Unlock
                          </button>
                        </div>
                      </div>
                    )}
                    {[40, 60, 45, 90, 65, 80, 50, 70, 85, 40, 60, 95].map((h, i) => (
                      <div key={i} className="flex-grow bg-[#0071e3]/20 rounded-t-sm relative group cursor-pointer hover:bg-[#0071e3] transition-all" style={{ height: `${h}%` }}>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1d1d1f] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {h*12}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4 text-[10px] font-black text-gray-300 uppercase tracking-widest px-2">
                    <span>Jan 01</span>
                    <span>Jan 15</span>
                    <span>Jan 30</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'seo' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">SEO & Discoverability</h2>
                    <p className="text-[14px] text-gray-500 font-medium leading-relaxed">Optimize how your agency appears in CoreIndex search results and external engines.</p>
                  </div>
                  {isVerified && (
                    <div className="px-4 py-2 bg-blue-50 text-[#0071e3] rounded-xl text-[12px] font-black uppercase tracking-wider flex items-center gap-2 border border-blue-100">
                      <ShieldCheck className="w-4 h-4" />
                      Premium SEO Tools Active
                    </div>
                  )}
                </div>

                {isVerified ? (
                  <div className="grid gap-8">
                    {/* Custom Slug */}
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                          <MousePointer2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-[18px] font-black text-[#1d1d1f]">Custom Profile Slug</h3>
                          <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest">Brand Authority</p>
                        </div>
                      </div>
                      <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex-grow w-full">
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-[14px]">coreindex.ai/p/</span>
                            <input 
                              type="text" 
                              value={listing.slug} 
                              onChange={(e) => setListing({...listing, slug: e.target.value})}
                              className="w-full pl-32 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                            />
                          </div>
                        </div>
                        <button className="w-full md:w-auto px-8 py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[14px] whitespace-nowrap">
                          Update Slug
                        </button>
                      </div>
                      <p className="mt-4 text-[12px] text-gray-400 font-medium">Changing your slug will redirect your old URL for 30 days. High-trust agencies use clean, recognizable brand slugs.</p>
                    </div>

                    {/* Meta Tags */}
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
                          <Globe className="w-5 h-5" />
                        </div>
                        <h3 className="text-[18px] font-black text-slate-900">External Search Optimization</h3>
                      </div>
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block px-1">Meta Title Tag</label>
                          <input 
                            type="text" 
                            value={listing.metaTitle} 
                            onChange={(e) => setListing({...listing, metaTitle: e.target.value})}
                            className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                            placeholder="Agency Name | CoreIndex Verified Partner"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block px-1">Meta Description</label>
                          <textarea 
                            rows={3}
                            value={listing.metaDescription} 
                            onChange={(e) => setListing({...listing, metaDescription: e.target.value})}
                            className="w-full px-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-medium leading-relaxed outline-none transition-all resize-none"
                            placeholder="Describe your agency for Google search results..."
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block px-1">Focus Keywords</label>
                          <input 
                            type="text" 
                            value={listing.keywords} 
                            onChange={(e) => setListing({...listing, keywords: e.target.value})}
                            className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                            placeholder="e.g. LLM, RAG, Computer Vision"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Indexing Control */}
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                            <Activity className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-[16px] font-black text-slate-900">Direct Indexing</h4>
                            <p className="text-[12px] text-slate-500 font-medium">Allow search engines to crawl and index your CoreIndex profile page.</p>
                          </div>
                        </div>
                        <button className="w-12 h-6 bg-green-500 rounded-full relative transition-all">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-gray-100 rounded-[40px] p-12 text-center shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 opacity-50 blur-[80px] rounded-full -mr-32 -mt-32"></div>
                    <div className="max-w-md mx-auto relative z-10">
                      <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl border border-blue-100">
                        <Lock className="w-10 h-10 text-[#0071e3]" />
                      </div>
                      <h3 className="text-[24px] font-black text-[#1d1d1f] mb-4">Enterprise SEO Locked</h3>
                      <p className="text-[16px] text-gray-500 font-medium leading-relaxed mb-10">
                        Custom URLs, Meta Tag management, and direct search engine indexing are reserved for <span className="text-[#0071e3] font-bold">Verified Partners</span>.
                      </p>
                      <button 
                        onClick={() => setActiveTab('billing')}
                        className="bg-[#1d1d1f] text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-2xl shadow-gray-200 hover:bg-black transition-all active:scale-95"
                      >
                        Upgrade to Manage SEO
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'listing' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-300">
                 {!isVerified && (
                    <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Trophy className="w-5 h-5 text-[#0071e3]" />
                        <span className="text-[13px] font-bold text-[#1d1d1f]">Verified accounts get a customized direct-link URL.</span>
                      </div>
                      <button onClick={() => setActiveTab('seo')} className="text-[12px] font-black text-[#0071e3] hover:underline">Claim yours &rarr;</button>
                    </div>
                )}

                {/* Brand Assets Section */}
                <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                  <h3 className="text-[18px] font-black text-[#1d1d1f] mb-8">Brand Assets</h3>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Logo Upload */}
                    <div className="lg:col-span-4">
                      <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-4">Company Icon</label>
                      <div className="relative group w-32 h-32 mx-auto lg:mx-0">
                        <div className="w-full h-full bg-gray-50 rounded-[32px] border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden transition-all group-hover:border-[#0071e3]/50">
                          <img src={listing.logo} className="w-20 h-20 object-contain rounded-xl" alt="Preview Logo" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                            <button 
                              onClick={() => handleAssetUpdate('logo')}
                              className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#1d1d1f] shadow-lg transform scale-90 group-hover:scale-100 transition-transform"
                            >
                              <Camera className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-[12px] text-gray-400 text-center lg:text-left font-medium">Recommended: Square PNG/SVG, min 400x400px.</p>
                    </div>

                    {/* Screenshot Upload */}
                    <div className="lg:col-span-8">
                      <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-4">Website Screenshot</label>
                      <div className="relative group aspect-[16/10] bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 overflow-hidden transition-all group-hover:border-[#0071e3]/50">
                        <div className="absolute top-0 left-0 w-full h-6 bg-gray-100 border-b border-gray-200 flex items-center px-3 gap-1 z-10">
                          <div className="flex gap-0.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-300"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-300"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-300"></div>
                          </div>
                        </div>
                        <img src={listing.screenshot} className="w-full h-full object-cover pt-6" alt="Preview Screenshot" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center backdrop-blur-[2px]">
                          <button 
                            onClick={() => handleAssetUpdate('screenshot')}
                            className="bg-white px-6 py-3 rounded-xl font-black text-[13px] text-[#1d1d1f] shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all"
                          >
                            <RefreshCw className="w-4 h-4" />
                            Update Screenshot
                          </button>
                        </div>
                      </div>
                      <p className="mt-4 text-[12px] text-gray-400 font-medium">This image is used as your profile cover and in discovery grids.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[32px] p-8">
                  <h3 className="text-[18px] font-black text-[#1d1d1f] mb-8">Basic Profile Information</h3>
                  <div className="grid gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Agency Name</label>
                        <input 
                          type="text" 
                          value={listing.name} 
                          onChange={(e) => setListing({...listing, name: e.target.value})}
                          className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Official Website</label>
                        <div className="relative">
                          <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <input 
                            type="text" 
                            value={listing.website} 
                            onChange={(e) => setListing({...listing, website: e.target.value})}
                            className="w-full pl-11 pr-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Company Tagline</label>
                      <input 
                        type="text" 
                        value={listing.tagline} 
                        onChange={(e) => setListing({...listing, tagline: e.target.value})}
                        className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Full Description</label>
                      <textarea 
                        rows={5}
                        value={listing.description} 
                        onChange={(e) => setListing({...listing, description: e.target.value})}
                        className="w-full px-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-medium leading-relaxed outline-none transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[32px] p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-[18px] font-black text-[#1d1d1f]">Service & Capability Focus</h3>
                      <p className="text-[13px] text-gray-400 font-medium">Define your distribution of technical expertise.</p>
                    </div>
                    <button className="text-[13px] font-black text-[#0071e3] hover:underline flex items-center gap-2">
                      <Plus className="w-4 h-4" /> Add Focus Area
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    {[
                      { label: "Generative AI", percentage: 60, color: "bg-[#0071e3]" },
                      { label: "Data Engineering", percentage: 20, color: "bg-[#1d1d1f]" },
                      { label: "NLP", percentage: 20, color: "bg-gray-300" }
                    ].map((focus, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[13px] font-bold text-[#1d1d1f]">{focus.label}</span>
                          <span className="text-[13px] font-black text-[#0071e3]">{focus.percentage}%</span>
                        </div>
                        <div className="w-full h-3 bg-gray-50 rounded-full overflow-hidden flex">
                          <div className={`h-full ${focus.color}`} style={{ width: `${focus.percentage}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button className="px-8 py-3.5 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-all">Discard Changes</button>
                  <button className="px-10 py-3.5 bg-[#1d1d1f] text-white rounded-xl font-black text-[14px] shadow-xl hover:bg-black transition-all">Save Profile Changes</button>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-2 duration-300">
                {isVerified ? (
                  <>
                    {/* Plan Summary - VERIFIED VERSION */}
                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 bg-[#0071e3] rounded-2xl flex items-center justify-center text-white shadow-lg">
                            <Package className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="text-[20px] font-black text-[#1d1d1f]">Verified Annual</h3>
                            <p className="text-[13px] text-gray-500 font-medium">Your subscription renews on <span className="text-[#1d1d1f] font-bold">Jan 12, 2025</span></p>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button className="px-6 py-3 bg-white border border-gray-200 rounded-xl text-[13px] font-bold text-[#1d1d1f] hover:border-[#0071e3] transition-all">
                            Cancel Subscription
                          </button>
                          <button className="px-6 py-3 bg-[#1d1d1f] text-white rounded-xl text-[13px] font-black shadow-lg hover:bg-black transition-all">
                            Upgrade Plan
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-[#fbfcfd] rounded-2xl border border-gray-50">
                        <div>
                          <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-1">Status</span>
                          <div className="flex items-center gap-1.5 text-green-600 font-bold text-[14px]">
                            <CheckCircle2 className="w-4 h-4" /> Active
                          </div>
                        </div>
                        <div>
                          <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-1">Price</span>
                          <div className="text-[14px] font-bold text-[#1d1d1f]">$499.00 / year</div>
                        </div>
                        <div>
                          <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-1">Payment Method</span>
                          <div className="flex items-center gap-2 text-[14px] font-bold text-[#1d1d1f]">
                            <CreditCard className="w-4 h-4 text-gray-400" /> •••• 4242
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-[18px] font-black text-[#1d1d1f] flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-[#0071e3]" />
                            Payment Method
                          </h3>
                          <button className="text-[12px] font-black text-[#0071e3] hover:underline">Update</button>
                        </div>
                        <div className="flex items-center gap-4 p-5 border border-gray-100 rounded-2xl">
                          <div className="w-12 h-8 bg-gray-50 rounded flex items-center justify-center font-bold text-[10px] text-gray-400 border border-gray-200 uppercase">
                            Visa
                          </div>
                          <div className="flex-grow">
                            <div className="text-[14px] font-bold text-[#1d1d1f]">Visa ending in 4242</div>
                            <div className="text-[12px] text-gray-400 font-medium">Expires 12/26</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-[18px] font-black text-[#1d1d1f] flex items-center gap-2">
                            <Receipt className="w-5 h-5 text-[#0071e3]" />
                            Billing Address
                          </h3>
                          <button className="text-[12px] font-black text-[#0071e3] hover:underline">Edit</button>
                        </div>
                        <div className="text-[14px] text-gray-500 font-medium leading-relaxed">
                          <p className="font-bold text-[#1d1d1f]">NeuralNexus Systems Inc.</p>
                          <p>123 AI Boulevard, Suite 500</p>
                          <p>San Francisco, CA 94105</p>
                          <p>United States</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
                      <h3 className="text-[18px] font-black text-[#1d1d1f] mb-6">Invoice History</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="text-left border-b border-gray-50">
                              <th className="pb-4 text-[11px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                              <th className="pb-4 text-[11px] font-black text-gray-400 uppercase tracking-widest">Description</th>
                              <th className="pb-4 text-[11px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                              <th className="pb-4 text-[11px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                              <th className="pb-4 text-[11px] font-black text-gray-400 uppercase tracking-widest text-right">Receipt</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-50">
                            {invoices.map((inv) => (
                              <tr key={inv.id} className="group">
                                <td className="py-4 text-[14px] font-medium text-gray-500">{inv.date}</td>
                                <td className="py-4 text-[14px] font-bold text-[#1d1d1f]">{inv.plan}</td>
                                <td className="py-4 text-[14px] font-bold text-[#1d1d1f]">{inv.amount}</td>
                                <td className="py-4">
                                  <span className="px-2.5 py-1 bg-green-50 text-green-600 rounded-lg text-[11px] font-black uppercase">
                                    {inv.status}
                                  </span>
                                </td>
                                <td className="py-4 text-right">
                                  <button className="p-2 text-gray-400 hover:text-[#0071e3] transition-colors">
                                    <Download className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
                ) : (
                  /* UPGRADE MARKETING - FREE PLAN VERSION */
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-white border border-gray-100 rounded-[40px] p-10 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-50 opacity-50 blur-[100px] rounded-full -mr-48 -mt-48"></div>
                      <div className="relative z-10">
                        <div className="flex flex-col md:flex-row gap-10 items-center">
                          <div className="flex-grow">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-6 shadow-sm">
                              <Sparkles className="w-3.5 h-3.5" />
                              Premium Intelligence Access
                            </div>
                            <h2 className="text-[36px] font-black text-[#1d1d1f] tracking-tighter leading-[1.1] mb-6">
                              Unlock the <span className="text-[#0071e3]">Enterprise Edge.</span>
                            </h2>
                            <p className="text-[17px] text-gray-500 font-medium leading-relaxed mb-8">
                              Your agency is currently on the <span className="text-[#1d1d1f] font-bold">Free Plan</span>. You are visible in general searches but missing out on high-intent enterprise match-making.
                            </p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                              {[
                                "Verified Partner Badge",
                                "Top 3 Ranking Priority",
                                "Zero Competitor Ads",
                                "Custom Profile URL",
                                "Phone-Verified Reviews",
                                "Full Intent Analytics"
                              ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                                  <span className="text-[13px] font-bold text-[#1d1d1f]">{item}</span>
                                </div>
                              ))}
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-4">
                              <button 
                                onClick={onUpgrade}
                                className="w-full sm:w-auto px-10 py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] shadow-2xl shadow-gray-200 transition-all hover:bg-black active:scale-[0.98]"
                              >
                                Get Verified — $499/year
                              </button>
                              <p className="text-[12px] text-gray-400 font-medium">No long-term contracts. <br />Cancel anytime.</p>
                            </div>
                          </div>

                          <div className="shrink-0 w-full md:w-80">
                            <div className="bg-[#fbfcfd] border border-gray-100 rounded-[32px] p-8 shadow-inner">
                              <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-6 text-center">Your Current Status</h4>
                              <div className="space-y-6">
                                <div className="flex justify-between items-center opacity-60">
                                  <span className="text-[13px] font-bold text-gray-400">Search Visibility</span>
                                  <span className="text-[13px] font-black text-gray-400">Standard</span>
                                </div>
                                <div className="h-px bg-gray-100"></div>
                                <div className="flex justify-between items-center opacity-60">
                                  <span className="text-[13px] font-bold text-gray-400">Trust Rating</span>
                                  <span className="text-[13px] font-black text-gray-400">Unverified</span>
                                </div>
                                <div className="h-px bg-gray-100"></div>
                                <div className="flex justify-between items-center opacity-60">
                                  <span className="text-[13px] font-bold text-gray-400">Analytics Depth</span>
                                  <span className="text-[13px] font-black text-gray-400">Limited</span>
                                </div>
                                <div className="pt-4 flex flex-col items-center gap-2">
                                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
                                    <ShieldAlert className="w-6 h-6" />
                                  </div>
                                  <span className="text-[11px] font-black text-amber-600 uppercase">Upgrade Needed</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { 
                          title: "4x Leads", 
                          desc: "Verified agencies receive 400% more direct inquiries from the directory.", 
                          icon: <Target className="w-5 h-5 text-red-500" /> 
                        },
                        { 
                          title: "Verified Trust", 
                          desc: "The 'Verified Partner' badge is the #1 decision factor for CTOs on our platform.", 
                          icon: <ShieldCheck className="w-5 h-5 text-[#0071e3]" /> 
                        },
                        { 
                          title: "Market Insight", 
                          desc: "See exactly which industries and companies are searching for your tech stack.", 
                          icon: <TrendingUp className="w-5 h-5 text-green-500" /> 
                        }
                      ].map((card, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-[28px] p-8 shadow-sm hover:shadow-md transition-shadow">
                          <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mb-6">
                            {card.icon}
                          </div>
                          <h4 className="text-[16px] font-black text-[#1d1d1f] mb-2">{card.title}</h4>
                          <p className="text-[13px] text-gray-500 font-medium leading-relaxed">{card.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="text-center py-10">
                      <p className="text-[14px] text-gray-400 font-medium mb-6">Want to learn more about our enterprise lead network?</p>
                      <button className="text-[#0071e3] font-black text-[14px] hover:underline flex items-center gap-2 mx-auto">
                        Speak with a Success Manager
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'leads' && (
              <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">Enterprise Inquiries</h2>
                    {!isVerified && (
                      <p className="text-[12px] text-amber-600 font-bold flex items-center gap-1.5 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Viewing 5 of {allLeads.length} total inquiries (Free Limit)
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-gray-100 rounded-lg text-[12px] font-bold">Unread ({displayedLeads.filter(l => l.unread).length})</button>
                    <button className="px-4 py-2 bg-white border border-gray-100 rounded-lg text-[12px] font-bold">Replied</button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {displayedLeads.map((lead, i) => (
                    <div key={i} className={`p-6 rounded-[28px] border transition-all cursor-pointer group ${
                      lead.unread ? 'bg-white border-[#0071e3]/30 shadow-md ring-1 ring-blue-50' : 'bg-white border-gray-100 hover:shadow-md'
                    }`}>
                      <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div className="flex gap-5">
                          <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0">
                            <MessageSquare className={`w-5 h-5 ${lead.unread ? 'text-[#0071e3]' : 'text-gray-300'}`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[15px] font-black text-[#1d1d1f]">{lead.company}</span>
                              {lead.unread && <span className="w-2 h-2 bg-[#0071e3] rounded-full"></span>}
                            </div>
                            <h4 className="text-[13px] font-bold text-gray-500 mb-2">{lead.subject}</h4>
                            <div className="flex items-center gap-4">
                              <span className="text-[10px] font-black text-[#0071e3] uppercase tracking-widest">{lead.from}</span>
                              <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                              <span className="text-[11px] font-bold text-gray-400">Project Budget: {lead.budget}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right flex flex-col justify-between">
                          <span className="text-[11px] font-black text-gray-300 uppercase">{lead.date}</span>
                          <button className="text-[13px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors flex items-center gap-1 ml-auto mt-1">
                            Open Thread <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {!isVerified && allLeads.length > 5 && (
                    <div className="bg-[#fbfcfd] border-2 border-dashed border-gray-200 rounded-[28px] p-10 text-center relative overflow-hidden group hover:border-[#0071e3]/40 transition-colors">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-5 blur-[40px] rounded-full -mr-16 -mt-16"></div>
                      <div className="relative z-10">
                        <Lock className="w-10 h-10 text-gray-300 mx-auto mb-4 group-hover:text-[#0071e3]/40 transition-colors" />
                        <h4 className="text-[18px] font-black text-[#1d1d1f] mb-2">{allLeads.length - 5} More Inquiries Locked</h4>
                        <p className="text-[13px] text-gray-400 font-medium mb-8 max-w-sm mx-auto">
                          You have {allLeads.length - 5} additional inquiries from high-value enterprise leads. Get Verified to unlock full lead access.
                        </p>
                        <button 
                          onClick={() => setActiveTab('billing')}
                          className="bg-[#0071e3] text-white px-10 py-3.5 rounded-xl font-black text-[14px] shadow-xl shadow-blue-500/10 hover:bg-[#0077ed] transition-all flex items-center gap-2 mx-auto"
                        >
                          Unlock All Inquiries
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'vetting' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-[#1d1d1f] text-white rounded-[32px] p-10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#0071e3] opacity-10 blur-[100px] rounded-full"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 bg-[#0071e3] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-[24px] font-black tracking-tight leading-tight">Vetting Progress</h2>
                        <p className="text-[14px] text-gray-400 font-medium">85% Complete — Finalizing Technical Audit</p>
                      </div>
                    </div>
                    
                    <div className="relative h-2 bg-white/10 rounded-full overflow-hidden mb-10">
                      <div className="absolute left-0 top-0 h-full bg-[#0071e3] rounded-full" style={{ width: '85%' }}></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {vettingSteps.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                            step.status === 'completed' ? 'bg-[#0071e3] border-[#0071e3]' : 
                            step.status === 'in-progress' ? 'border-[#0071e3] animate-pulse' : 'border-white/10'
                          }`}>
                            {step.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <h4 className={`text-[14px] font-black ${step.status === 'pending' ? 'text-gray-500' : 'text-white'}`}>{step.name}</h4>
                            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{step.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-[32px] p-8">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center shrink-0 border border-amber-100">
                      <Zap className="w-7 h-7 text-amber-500" />
                    </div>
                    <div>
                      <h3 className="text-[18px] font-black text-[#1d1d1f] mb-2">Accelerator Review Requested</h3>
                      <p className="text-[14px] text-gray-500 font-medium leading-relaxed mb-6">
                        Our analysts noticed your recent case studies with Fortune 500 partners. Completing a 15-minute verification call could boost your intent visibility score by +25%.
                      </p>
                      <button className="bg-[#1d1d1f] text-white px-8 py-3 rounded-xl font-black text-[13px] hover:bg-black transition-all">
                        Schedule Call with Analyst
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboard;
