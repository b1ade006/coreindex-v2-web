
import React, { useState } from 'react';
import { Provider, Review } from '../types';
import { 
  MapPin, 
  Globe, 
  Users, 
  DollarSign, 
  Clock, 
  Calendar, 
  ExternalLink, 
  CheckCircle2, 
  MessageSquare,
  ShieldCheck,
  Award,
  ChevronRight,
  Star,
  ArrowRight,
  Sparkles,
  Cpu,
  Layers,
  Zap,
  Database,
  Search,
  Code2,
  Terminal,
  Activity,
  FileText,
  Target,
  TrendingUp,
  BarChart4,
  UserPlus,
  Bookmark
} from 'lucide-react';
import { RECENT_REVIEWS, MOCK_PROVIDERS } from '../constants';

interface Props {
  provider: Provider;
  onBack: () => void;
  shortlist: Provider[];
  onToggleShortlist: (provider: Provider) => void;
  onWriteReview?: () => void;
  onViewProfile?: (provider: Provider) => void;
  onClaimPage?: () => void;
  onContactCompany?: () => void;
  isLoggedIn?: boolean;
  onLoginClick?: () => void;
}

const ProviderProfile: React.FC<Props> = ({ 
  provider, 
  onBack, 
  shortlist, 
  onToggleShortlist, 
  onWriteReview, 
  onViewProfile, 
  onClaimPage,
  onContactCompany,
  isLoggedIn,
  onLoginClick
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'case-studies' | 'reviews'>('overview');
  const providerReviews = RECENT_REVIEWS.filter(r => r.providerId === provider.id);
  const isShortlisted = shortlist.some(p => p.id === provider.id);

  const handleShortlistClick = () => {
    if (isLoggedIn) {
      onToggleShortlist(provider);
    } else {
      onLoginClick?.();
    }
  };

  // Mock case studies data
  const caseStudies = [
    {
      id: 'cs1',
      title: `Scalable ${provider.useCases[0]} for Enterprise Logistics`,
      client: "Global Delivery Corp",
      industry: provider.industries[0],
      metric: "42% Efficiency Gain",
      metricDesc: "Reduction in manual sorting hours",
      challenge: "The client struggled with legacy data silos and manual categorization of over 50,000 daily shipping records, leading to a 15% error rate in routing.",
      solution: `We implemented a custom ${provider.useCases[0]} pipeline using transformer-based models and a real-time feedback loop for continuous optimization.`,
      result: "Achieved a 99.8% categorization accuracy and successfully automated 85% of the workflow within the first quarter of deployment.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 'cs2',
      title: `Predictive Maintenance for ${provider.industries[1] || 'Industrial'} Manufacturing`,
      client: "NexGen Systems",
      industry: provider.industries[1] || 'Manufacturing',
      metric: "$2.4M Saved",
      metricDesc: "Annual reduction in unplanned downtime",
      challenge: "Unexpected hardware failures were costing the client millions in lost production time and emergency repair fees across three global plants.",
      solution: `Deployment of an IoT-integrated ${provider.useCases[1] || 'Machine Learning'} system that monitors vibration and thermal data to predict failures up to 72 hours in advance.`,
      result: "Reduced unplanned downtime by 68% and optimized spare parts inventory by 25% through data-driven procurement.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  // Get verified alternatives if this provider is not verified
  const verifiedAlternatives = MOCK_PROVIDERS
    .filter(p => p.verified && p.id !== provider.id)
    .slice(0, 3);

  const getBusinessScreenshot = (id: string) => {
    const photos: Record<string, string> = {
      'p1': '1460925895917-afdab827c52f',
      'p2': '1551288049-bbbda536339a',
      'p3': '1581091226825-a6a2a5aee158',
      'p4': '1451187580459-43490279c0fa',
      'p5': '1486312338219-ce68d2c6f44d',
      'p6': '1504384308090-c894fdcc538d',
      'p7': '1589232390623-667798782a0b',
      'p8': '1473341304170-b74ed883a3d3',
    };
    const baseId = id.split(' ')[0];
    const photoId = photos[baseId] || '1486312338219-ce68d2c6f44d';
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=1200&q=80`;
  };

  const screenshotUrl = getBusinessScreenshot(provider.id);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80';
  };

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-20">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-wider">
            <button onClick={onBack} className="hover:text-[#0071e3]">Home</button> 
            <ChevronRight className="w-3 h-3" />
            <button onClick={onBack} className="hover:text-[#0071e3]">Providers</button> 
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0071e3]">{provider.name}</span>
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <div className="bg-white border-b border-gray-100 pt-10 pb-12">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
            
            <div className="w-full md:w-[420px] shrink-0">
              <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden group">
                <div className="bg-gray-100 border-b border-gray-200 h-8 flex items-center px-4 gap-1.5">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                    <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  </div>
                  <div className="mx-auto w-3/5 h-4 bg-white rounded-md border border-gray-200 flex items-center px-2">
                    <div className="w-1.5 h-1.5 bg-[#0071e3] rounded-full mr-2"></div>
                    <div className="text-[9px] font-bold text-gray-400 truncate">{provider.website.replace('https://', '')}</div>
                  </div>
                </div>
                <div className="aspect-[16/10] overflow-hidden">
                  <img 
                    src={screenshotUrl} 
                    alt={`${provider.name} Website Screenshot`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={handleImageError}
                  />
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-center md:justify-start gap-3">
                <div className="w-10 h-10 bg-white border border-gray-100 rounded-lg p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                  <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
                </div>
                <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Official Brand Profile</span>
              </div>
            </div>

            <div className="flex-grow">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-[36px] font-black text-[#1d1d1f] tracking-tight">{provider.name}</h1>
                  {provider.verified && (
                    <div className="flex items-center gap-1.5 bg-blue-50 text-[#0071e3] px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </div>
                  )}
                </div>
              </div>
              <p className="text-[18px] text-gray-500 font-medium mb-6">{provider.tagline}</p>

              <div className="flex flex-wrap items-center gap-8">
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(provider.rating) ? 'text-[#ffb33e] fill-current' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <span className="text-[18px] font-black text-[#1d1d1f]">{provider.rating}</span>
                  </div>
                  <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">{provider.reviewsCount} Reviews</span>
                </div>

                <div className="flex flex-col">
                  <div className="text-[18px] font-black text-[#1d1d1f] flex items-center gap-1.5 mb-1">
                    <MapPin className="w-4 h-4 text-[#0071e3]" />
                    {provider.location}
                  </div>
                  <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">Headquarters</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 md:hidden">
                <button className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 transition-all active:scale-95">
                  Visit Website
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button 
                  onClick={onContactCompany}
                  className="w-full bg-[#1d1d1f] hover:bg-black text-white py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-gray-200 transition-all active:scale-95"
                >
                  Request Quote
                </button>
                <button 
                  onClick={handleShortlistClick}
                  className={`w-full py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 border transition-all active:scale-95 ${
                    isShortlisted 
                      ? 'bg-amber-50 border-amber-200 text-amber-600' 
                      : 'bg-white border-gray-200 text-[#1d1d1f]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isShortlisted ? 'fill-current' : ''}`} />
                  {isShortlisted ? 'Shortlisted' : 'Add to Shortlist'}
                </button>
                {!provider.verified && (
                   <button 
                    onClick={onClaimPage}
                    className="w-full bg-white border border-[#0071e3] text-[#0071e3] py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 transition-all active:scale-95"
                   >
                    <UserPlus className="w-4 h-4" />
                    Claim Profile
                   </button>
                )}
              </div>
            </div>

            <div className="hidden md:flex flex-col gap-3 w-full md:w-80">
              <button className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 transition-all active:scale-95">
                Visit Website
                <ExternalLink className="w-4 h-4" />
              </button>
              
              {!provider.verified && (
                <button 
                  onClick={onClaimPage}
                  className="w-full bg-blue-50 text-[#0071e3] hover:bg-blue-100 border border-blue-100 py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <UserPlus className="w-4 h-4" />
                  Claim this Profile
                </button>
              )}

              <button 
                onClick={onContactCompany}
                className="w-full bg-white border border-gray-200 hover:border-[#0071e3] hover:text-[#0071e3] text-[#1d1d1f] py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 transition-all"
              >
                Request Quote
              </button>

              <button 
                onClick={handleShortlistClick}
                className={`w-full py-4 rounded-xl font-black text-[15px] flex items-center justify-center gap-2 border transition-all active:scale-95 ${
                  isShortlisted 
                    ? 'bg-amber-50 border-amber-200 text-amber-600' 
                    : 'bg-white border-gray-200 text-[#1d1d1f] hover:border-[#0071e3] hover:text-[#0071e3]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isShortlisted ? 'fill-current' : ''}`} />
                {isShortlisted ? 'In Shortlist' : 'Add to Shortlist'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Quickbar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100">
            {[
              { label: 'Project Minimum', value: provider.minProjectSize, icon: <DollarSign className="w-5 h-5" /> },
              { label: 'Avg Hourly Rate', value: provider.hourlyRate.split('/')[0], icon: <Clock className="w-5 h-5" /> },
              { label: 'Team Size', value: provider.employees, icon: <Users className="w-5 h-5" /> },
              { label: 'Founded', value: provider.founded, icon: <Calendar className="w-5 h-5" /> },
            ].map((stat, i) => (
              <div key={i} className="bg-white py-6 px-8 flex items-center gap-5">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-[#0071e3]">
                  {stat.icon}
                </div>
                <div>
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">{stat.label}</span>
                  <span className="text-[16px] font-black text-[#1d1d1f] tracking-tight">{stat.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conditional "Verified Alternatives" Section for Unverified Providers */}
      {!provider.verified && (
        <section className="bg-blue-50/30 border-b border-blue-100/50 py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0071e3] text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-lg shadow-blue-500/20">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Intelligence
                </div>
                <h2 className="text-[28px] font-black text-[#1d1d1f] tracking-tight">Looking for a <span className="text-[#0071e3]">Verified Partner?</span></h2>
                <p className="text-[15px] text-gray-500 font-medium mt-1">CoreIndex recommends these top-tier agencies with audited technical capabilities.</p>
              </div>
              <button className="text-[14px] font-black text-[#0071e3] hover:underline flex items-center gap-2 group">
                View Verification Methodology
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {verifiedAlternatives.map((alt) => (
                <div 
                  key={alt.id}
                  onClick={() => onViewProfile?.(alt)}
                  className="bg-white border border-gray-100 rounded-[28px] p-6 hover:shadow-2xl hover:shadow-blue-500/5 transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 opacity-50 blur-3xl -mr-12 -mt-12 rounded-full"></div>
                  
                  <div className="flex items-center gap-4 mb-5 relative z-10">
                    <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl p-2 flex items-center justify-center shrink-0 shadow-sm">
                      <img src={alt.logo} alt={alt.name} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">{alt.name}</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 text-[#ffb33e] fill-current" />
                        <span className="text-[12px] font-black">{alt.rating}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[13px] text-gray-500 font-medium line-clamp-2 mb-6 leading-relaxed">
                    {alt.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Expertise</span>
                      <span className="text-[12px] font-bold text-[#1d1d1f]">{alt.useCases[0]}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#0071e3] group-hover:text-white transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-40">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex gap-10">
            {(['overview', 'services', 'case-studies', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-5 text-[14px] font-black uppercase tracking-widest border-b-2 transition-all ${
                  activeTab === tab ? 'border-[#0071e3] text-[#0071e3]' : 'border-transparent text-gray-400 hover:text-[#1d1d1f]'
                }`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 mt-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column */}
          <div className="flex-grow space-y-12">
            {/* Overview Section */}
            {activeTab === 'overview' && (
              <>
                <section>
                  <h2 className="text-[24px] font-black text-[#1d1d1f] mb-6 tracking-tight">About {provider.name}</h2>
                  <div className="prose prose-slate max-w-none text-gray-600 leading-relaxed space-y-4">
                    {provider.fullDescription.split('\n\n').map((para, i) => (
                      <p key={i} className="text-[16px] font-medium">{para}</p>
                    ))}
                  </div>
                </section>

                <section className="grid md:grid-cols-2 gap-10">
                  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="text-[18px] font-black text-[#1d1d1f] mb-6 flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#0071e3]" />
                      Service Focus
                    </h3>
                    <div className="space-y-6">
                      {provider.serviceFocus.map((focus, i) => (
                        <div key={i}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[13px] font-bold text-[#1d1d1f]">{focus.label}</span>
                            <span className="text-[13px] font-black text-[#0071e3]">{focus.percentage}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-50 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-[#0071e3] rounded-full transition-all duration-1000"
                              style={{ width: `${focus.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="text-[18px] font-black text-[#1d1d1f] mb-6 flex items-center gap-2">
                      <Globe className="w-5 h-5 text-[#0071e3]" />
                      Industry Focus
                    </h3>
                    <div className="space-y-6">
                      {provider.industryFocus.map((focus, i) => (
                        <div key={i}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[13px] font-bold text-[#1d1d1f]">{focus.label}</span>
                            <span className="text-[13px] font-black text-[#0071e3]">{focus.percentage}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-50 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-[#ff9500] rounded-full transition-all duration-1000"
                              style={{ width: `${focus.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* Services Section */}
            {activeTab === 'services' && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Core Capabilities */}
                <section>
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">Core AI Capabilities</h2>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {provider.useCases.map((useCase, i) => (
                      <div key={i} className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-[18px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">{useCase}</h3>
                          <Sparkles className="w-5 h-5 text-blue-200 group-hover:text-[#0071e3] transition-colors" />
                        </div>
                        <p className="text-[14px] text-gray-500 leading-relaxed font-medium mb-6">
                          Advanced implementation of {useCase.toLowerCase()} solutions tailored for high-scale {provider.industries[0].toLowerCase()} environments.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {['Custom Dev', 'Strategy', 'Maintenance'].map(tag => (
                            <span key={tag} className="px-3 py-1 bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest rounded-lg">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Tech Stack */}
                <section className="bg-[#1d1d1f] text-white p-10 rounded-[40px] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071e3] opacity-10 blur-[80px] rounded-full"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-10">
                      <Layers className="w-6 h-6 text-[#0071e3]" />
                      <h2 className="text-[24px] font-black tracking-tight">Technology Ecosystem</h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                      {[
                        { label: 'Cloud Infrastructure', items: ['AWS', 'GCP', 'Azure'], icon: <Globe className="w-4 h-4" /> },
                        { label: 'ML Frameworks', items: ['PyTorch', 'TensorFlow', 'JAX'], icon: <Terminal className="w-4 h-4" /> },
                        { label: 'Data Processing', items: ['Apache Spark', 'Databricks', 'Snowflake'], icon: <Database className="w-4 h-4" /> },
                        { label: 'Vector Stores', items: ['Pinecone', 'Milvus', 'Weaviate'], icon: <Layers className="w-4 h-4" /> }
                      ].map((category, i) => (
                        <div key={i} className="space-y-4">
                          <div className="flex items-center gap-2 text-[#0071e3]">
                            {category.icon}
                            <span className="text-[11px] font-black uppercase tracking-widest">{category.label}</span>
                          </div>
                          <ul className="space-y-2">
                            {category.items.map((item, j) => (
                              <li key={j} className="text-[14px] font-bold flex items-center gap-2">
                                <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Implementation Process */}
                <section>
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">Implementation Framework</h2>
                  </div>
                  <div className="relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 hidden md:block"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                      {[
                        { step: '01', title: 'Discovery', desc: 'Requirements auditing and technical feasibility mapping.', icon: <Search className="w-5 h-5" /> },
                        { step: '02', title: 'Prototype', desc: 'Rapid development of MVP and neural architecture.', icon: <Code2 className="w-5 h-5" /> },
                        { step: '03', title: 'Technical Audit', desc: 'Rigorous security testing and technical debt review.', icon: <ShieldCheck className="w-5 h-5" /> },
                        { step: '04', title: 'Scale', desc: 'Global deployment and continuous optimization.', icon: <Activity className="w-5 h-5" /> }
                      ].map((stage, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative group">
                          <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-[#1d1d1f] mb-4 group-hover:bg-[#0071e3] group-hover:text-white transition-all">
                            {stage.icon}
                          </div>
                          <span className="text-[10px] font-black text-[#0071e3] uppercase tracking-widest mb-1 block">Phase {stage.step}</span>
                          <h4 className="text-[16px] font-black text-[#1d1d1f] mb-2">{stage.title}</h4>
                          <p className="text-[12px] text-gray-500 font-medium leading-relaxed">{stage.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Case Studies Section */}
            {activeTab === 'case-studies' && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">Enterprise Success Stories</h2>
                    <p className="text-[15px] text-gray-500 font-medium">Real-world AI implementations and verifiable outcomes.</p>
                  </div>
                  <div className="bg-blue-50 text-[#0071e3] px-4 py-2 rounded-xl text-[12px] font-black flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Verified Evidence
                  </div>
                </div>

                <div className="grid gap-12">
                  {caseStudies.map((cs) => (
                    <div key={cs.id} className="bg-white border border-gray-100 rounded-[40px] overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col lg:flex-row">
                      <div className="lg:w-[320px] shrink-0 h-64 lg:h-auto overflow-hidden relative">
                         <img src={cs.image} alt={cs.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                         <div className="absolute bottom-6 left-6 right-6">
                            <span className="text-[10px] font-black text-white/80 uppercase tracking-widest block mb-1">Project Metric</span>
                            <div className="text-[20px] font-black text-white leading-tight">{cs.metric}</div>
                         </div>
                      </div>
                      
                      <div className="flex-grow p-8 lg:p-10 flex flex-col">
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                          <div>
                            <h3 className="text-[22px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors leading-tight mb-2">{cs.title}</h3>
                            <div className="flex items-center gap-3">
                              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{cs.client}</span>
                              <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                              <span className="text-[11px] font-black text-[#0071e3] uppercase tracking-widest">{cs.industry}</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mb-8">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-amber-500">
                              <Target className="w-4 h-4" />
                              <span className="text-[11px] font-black uppercase tracking-widest">The Challenge</span>
                            </div>
                            <p className="text-[13px] text-gray-500 font-medium leading-relaxed">{cs.challenge}</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-[#0071e3]">
                              <Zap className="w-4 h-4" />
                              <span className="text-[11px] font-black uppercase tracking-widest">The Solution</span>
                            </div>
                            <p className="text-[13px] text-gray-500 font-medium leading-relaxed">{cs.solution}</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-green-600">
                              <TrendingUp className="w-4 h-4" />
                              <span className="text-[11px] font-black uppercase tracking-widest">The Result</span>
                            </div>
                            <p className="text-[13px] text-gray-500 font-medium leading-relaxed">{cs.result}</p>
                          </div>
                        </div>

                        <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                           <div className="flex items-center gap-4">
                             <div className="flex items-center gap-2">
                               <CheckCircle2 className="w-4 h-4 text-green-500" />
                               <span className="text-[12px] font-bold text-[#1d1d1f]">Audited ROI</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <ShieldCheck className="w-4 h-4 text-[#0071e3]" />
                               <span className="text-[12px] font-bold text-[#1d1d1f]">Verified Tech</span>
                             </div>
                           </div>
                           <button className="text-[13px] font-black text-[#0071e3] hover:underline flex items-center gap-1 group">
                             Full Project PDF
                             <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                           </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 rounded-[32px] p-8 border border-gray-100 text-center">
                  <BarChart4 className="w-10 h-10 text-gray-200 mx-auto mb-4" />
                  <h4 className="text-[18px] font-black text-[#1d1d1f] mb-2">Want to see more relevant cases?</h4>
                  <p className="text-[14px] text-gray-500 font-medium mb-6 max-w-md mx-auto">
                    CoreIndex Verified partners often have protected case studies available upon request for specific industries.
                  </p>
                  <button className="bg-[#1d1d1f] text-white px-8 py-3 rounded-xl font-black text-[13px] hover:bg-black transition-all">
                    Request Custom Shortlist
                  </button>
                </div>
              </div>
            )}

            {/* Reviews Section */}
            {(activeTab === 'reviews') && (
              <section id="reviews" className="pt-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-[24px] font-black text-[#1d1d1f] tracking-tight">Client Reviews</h2>
                  <button 
                    onClick={onWriteReview}
                    className="bg-white border border-gray-200 px-6 py-2.5 rounded-xl font-bold text-[14px] hover:border-[#0071e3] hover:text-[#0071e3] transition-all"
                  >
                    Write a Review
                  </button>
                </div>
                
                <div className="space-y-6">
                  {providerReviews.length > 0 ? providerReviews.map((review) => (
                    <div key={review.id} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center font-black text-xl text-[#0071e3] border border-gray-100">
                            {review.author.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-[16px] font-black text-[#1d1d1f]">{review.author}</h4>
                            <p className="text-[13px] text-gray-400 font-bold">{review.role} at {review.companyName}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="flex gap-0.5 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'text-[#ffb33e] fill-current' : 'text-gray-200'}`} />
                            ))}
                          </div>
                          <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider">{review.date}</span>
                        </div>
                      </div>
                      <blockquote className="text-[18px] font-bold text-[#1d1d1f] leading-tight mb-4 italic">
                        "{review.comment}"
                      </blockquote>
                      <div className="pt-6 mt-6 border-t border-gray-50 flex flex-wrap gap-8">
                        <div>
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Quality</span>
                          <span className="text-[14px] font-black text-green-600">5.0 / 5.0</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Schedule</span>
                          <span className="text-[14px] font-black text-green-600">4.9 / 5.0</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Cost</span>
                          <span className="text-[14px] font-black text-green-600">5.0 / 5.0</span>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="bg-gray-50 py-12 rounded-3xl text-center border-2 border-dashed border-gray-200">
                      <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 font-bold">No verified reviews yet for this provider.</p>
                      <button 
                        onClick={onWriteReview}
                        className="mt-4 text-[#0071e3] font-black hover:underline"
                      >
                        Be the first to review
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-80 shrink-0 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm sticky top-32">
              <h3 className="text-[16px] font-black text-[#1d1d1f] mb-6 uppercase tracking-wider border-b border-gray-50 pb-4">Key Information</h3>
              
              <div className="space-y-6">
                <div>
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Website</span>
                  <a href={provider.website} target="_blank" className="text-[14px] font-black text-[#0071e3] hover:underline flex items-center gap-2">
                    {provider.website.replace('https://', '')}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div>
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Industries Served</span>
                  <div className="flex flex-wrap gap-2">
                    {provider.industries.map((ind, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-50 rounded-lg text-[12px] font-bold text-[#1d1d1f]">
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mb-2">Technical Capabilities</span>
                  <div className="flex flex-wrap gap-2">
                    {provider.useCases.map((uc, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50/50 text-[#0071e3] rounded-lg text-[12px] font-bold">
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-3 text-gray-400">
                    <Globe className="w-4 h-4" />
                    <span className="text-[13px] font-bold">Local Time: 10:42 AM</span>
                  </div>
                </div>
              </div>

              {!provider.verified ? (
                <div className="mt-10 bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200">
                  <UserPlus className="w-8 h-8 text-[#0071e3] mb-4" />
                  <h4 className="font-black text-[16px] text-[#1d1d1f] mb-2">Represent {provider.name}?</h4>
                  <p className="text-[12px] text-gray-600 leading-relaxed font-medium mb-4">
                    Claim this page to manage your technical listing, respond to inquiries, and display your Verified Partner badge.
                  </p>
                  <button 
                    onClick={onClaimPage}
                    className="w-full bg-[#0071e3] text-white py-3 rounded-xl font-black text-[12px] uppercase tracking-widest transition-all hover:bg-[#0077ed] shadow-lg shadow-blue-500/20"
                  >
                    Start Verification
                  </button>
                </div>
              ) : (
                <div className="mt-10 bg-[#1d1d1f] p-6 rounded-2xl text-white">
                  <CheckCircle2 className="w-8 h-8 text-[#0071e3] mb-4" />
                  <h4 className="font-black text-[16px] mb-2">Why CoreIndex Verified?</h4>
                  <p className="text-[12px] text-gray-400 leading-relaxed font-medium">
                    {provider.name} has passed our rigorous 12-point validation process including client interview verification and technical debt audits.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderProfile;
