import React, { useState } from 'react';
import { MOCK_PROVIDERS, USE_CASES, INDUSTRIES } from '../constants';
import { Provider } from '../types';
import DetailedProviderCard from './DetailedProviderCard';
import { 
  ChevronRight, 
  Search, 
  Filter, 
  Trophy, 
  Sparkles, 
  Users, 
  Globe, 
  ShieldCheck, 
  ArrowRight,
  Zap,
  Star,
  CheckCircle2,
  Building2,
  ChevronDown
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onViewProfile: (provider: Provider) => void;
  onNeuralMatching?: () => void;
}

const ProvidersLanding: React.FC<Props> = ({ onBack, onViewProfile, onNeuralMatching }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVerified, setFilterVerified] = useState(false);

  const filteredProviders = MOCK_PROVIDERS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVerified = filterVerified ? p.verified : true;
    return matchesSearch && matchesVerified;
  });

  const collections = [
    { name: "Enterprise Masters", desc: "Teams proven at global scale.", count: 42, icon: <Building2 className="w-5 h-5" /> },
    { name: "RAG Specialists", desc: "Elite document intelligence.", count: 18, icon: <FileText className="w-5 h-5" /> },
    { name: "Fast Movers", desc: "MVP delivery in under 4 weeks.", count: 24, icon: <Zap className="w-5 h-5" /> },
    { name: "Security First", desc: "On-prem & air-gapped experts.", count: 12, icon: <ShieldCheck className="w-5 h-5" /> }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Hero Header */}
      <section className="bg-white border-b border-gray-100 pt-12 pb-16 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50 opacity-40 blur-[120px] rounded-full -mr-64 -mt-64"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-8">
            <button onClick={onBack} className="hover:text-[#0071e3] transition-colors">Home</button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0071e3]">Providers Directory</span>
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1d1d1f] text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 shadow-xl">
              <Users className="w-3.5 h-3.5 text-[#0071e3]" />
              1,842 Vetted Global Agencies
            </div>
            <h1 className="text-[54px] lg:text-[72px] font-black text-[#1d1d1f] tracking-tighter leading-[0.95] mb-8">
              Find your next <br /><span className="text-[#0071e3]">AI Engineering partner.</span>
            </h1>
            <p className="text-[20px] text-gray-500 font-medium leading-relaxed max-w-2xl mb-12">
              The world's most detailed index of AI talent. Audit technical stacks, review verified project outcomes, and connect with elite teams in minutes.
            </p>

            {/* Quick Stats Bar */}
            <div className="flex flex-wrap gap-12 pt-8 border-t border-gray-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1d1d1f]">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[20px] font-black">180+</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Countries</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1d1d1f]">
                  <Star className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <div className="text-[20px] font-black">4.82</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Network Avg</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1d1d1f]">
                  <ShieldCheck className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <div className="text-[20px] font-black">100%</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Manual Vetting</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Toolbar */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="relative w-full md:w-[480px]">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
             <input 
               type="text" 
               placeholder="Search by agency name, tech, or location..." 
               className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-transparent rounded-2xl text-[14px] font-bold outline-none focus:bg-white focus:border-[#0071e3] transition-all"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={() => setFilterVerified(!filterVerified)}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-[13px] font-black transition-all border ${
                filterVerified ? 'bg-blue-50 border-blue-200 text-[#0071e3] shadow-sm' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Verified Only
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1d1d1f] text-white rounded-2xl text-[13px] font-black hover:bg-black transition-all shadow-xl shadow-gray-200">
              <Filter className="w-4 h-4" />
              All Filters
              <ChevronDown className="w-4 h-4 ml-1 opacity-50" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12">
          
          {/* Main Directory List - 8 cols */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Special Collections Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {collections.map((col, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl transition-all cursor-pointer group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#1d1d1f] group-hover:bg-[#0071e3] group-hover:text-white transition-all">
                      {col.icon}
                    </div>
                    <div>
                      <h4 className="text-[16px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">{col.name}</h4>
                      <div className="text-[11px] font-black text-blue-600 uppercase tracking-widest">{col.count} Experts</div>
                    </div>
                  </div>
                  <p className="text-[13px] text-gray-500 font-medium leading-relaxed mb-4">{col.desc}</p>
                  <div className="flex items-center gap-1.5 text-[12px] font-black text-[#1d1d1f]">
                    View Collection <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-[20px] font-black text-[#1d1d1f] tracking-tight">Vetted Index</h3>
              <span className="text-[12px] font-bold text-gray-400">Displaying {filteredProviders.length} Matches</span>
            </div>

            <div className="space-y-6">
              {filteredProviders.map((p, idx) => (
                <DetailedProviderCard 
                  key={p.id} 
                  provider={p} 
                  rank={idx + 1} 
                  onViewProfile={onViewProfile}
                />
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="pt-12 text-center">
               <button className="bg-white border border-gray-200 px-10 py-4 rounded-2xl font-black text-[15px] hover:border-[#0071e3] hover:text-[#0071e3] transition-all shadow-sm">
                 Load 200 More Agencies
               </button>
            </div>
          </div>

          {/* Sidebar - 4 cols */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Neural Matcher Card */}
            <div className="bg-[#1d1d1f] rounded-[40px] p-8 text-white relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-48 h-48 bg-[#0071e3] opacity-20 blur-[60px] rounded-full"></div>
               <div className="relative z-10">
                 <div className="w-12 h-12 bg-[#0071e3] rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-blue-500/20">
                    <Sparkles className="w-6 h-6 text-white" />
                 </div>
                 <h3 className="text-[24px] font-black tracking-tight leading-tight mb-4">Neural Matching</h3>
                 <p className="text-[15px] text-gray-400 font-medium leading-relaxed mb-8">
                   Don't browse alone. Describe your project architecture and our neural selection engine will shortlist the top 3 ideal partners in under 60 seconds.
                 </p>
                 <button 
                  onClick={onNeuralMatching}
                  className="w-full bg-white text-[#1d1d1f] py-4 rounded-2xl font-black text-[14px] hover:bg-[#f5f5f7] transition-all flex items-center justify-center gap-2 group"
                 >
                   Launch Neural Matcher
                   <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </button>
               </div>
            </div>

            {/* Top Categories Index */}
            <div className="bg-white border border-gray-100 rounded-[40px] p-8 shadow-sm">
               <h4 className="text-[16px] font-black text-[#1d1d1f] mb-6 uppercase tracking-wider">Top Sub-Sectors</h4>
               <div className="space-y-2">
                 {[
                   { name: "LLM Fine-tuning", count: 84 },
                   { name: "Agentic Workflows", count: 32 },
                   { name: "Neural Search / RAG", count: 56 },
                   { name: "Predictive IoT", count: 22 },
                   { name: "Computer Vision Edge", count: 18 }
                 ].map((cat, i) => (
                   <button key={i} className="w-full flex items-center justify-between p-3.5 rounded-xl hover:bg-gray-50 transition-all group text-left">
                     <span className="text-[14px] font-bold text-gray-600 group-hover:text-[#0071e3] transition-colors">{cat.name}</span>
                     <span className="text-[11px] font-black text-gray-300 group-hover:text-[#0071e3] transition-colors">{cat.count}</span>
                   </button>
                 ))}
               </div>
               <div className="mt-6 pt-6 border-t border-gray-50">
                 <button className="text-[13px] font-black text-[#0071e3] hover:underline flex items-center gap-1 group">
                    View All Sub-Sectors <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </button>
               </div>
            </div>

            {/* Verification Methodology Teaser */}
            <div className="bg-blue-50 border border-blue-100 rounded-[40px] p-8 shadow-sm">
               <ShieldCheck className="w-10 h-10 text-[#0071e3] mb-6" />
               <h4 className="text-[18px] font-black text-[#1d1d1f] mb-3">Our integrity standard.</h4>
               <p className="text-[13px] text-gray-500 font-medium leading-relaxed mb-6">
                 We manually audit every provider on this list. Our technical engineers review code snippets, model performance reports, and interview previous enterprise clients.
               </p>
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-2xl shadow-sm">
                    <div className="text-[18px] font-black text-[#1d1d1f]">12k+</div>
                    <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Audits Done</div>
                  </div>
                  <div className="p-4 bg-white rounded-2xl shadow-sm">
                    <div className="text-[18px] font-black text-[#1d1d1f]">48h</div>
                    <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Update cycle</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Banner */}
      <section className="bg-white border-t border-gray-100 py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <Globe className="w-16 h-16 text-gray-200 mx-auto mb-8" />
          <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight mb-4">A truly global network.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-12">
            Whether you need on-premise expertise in Zurich or a scalable remote engineering team from Bangalore, we've vetted the best locally and globally.
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 grayscale opacity-40">
             <span className="font-black text-[20px] tracking-widest uppercase">New York</span>
             <span className="font-black text-[20px] tracking-widest uppercase">London</span>
             <span className="font-black text-[20px] tracking-widest uppercase">Berlin</span>
             <span className="font-black text-[20px] tracking-widest uppercase">Tokyo</span>
             <span className="font-black text-[20px] tracking-widest uppercase">Singapore</span>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#1d1d1f] py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-[#0071e3] opacity-10 blur-[150px] -mt-32"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <h2 className="text-[42px] font-black tracking-tighter mb-8 leading-tight">Represent an elite AI team?</h2>
          <p className="text-[18px] text-gray-400 font-medium mb-12 max-w-2xl mx-auto">
            Join 1,800+ of the world's most capable AI agencies and start receiving high-intent enterprise inquiries.
          </p>
          <button className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-12 py-4 rounded-full font-black text-[16px] transition-all shadow-2xl shadow-blue-500/20 active:scale-95">
            Submit Your Agency Listing
          </button>
        </div>
      </section>
    </div>
  );
};

// Internal icon for the collections
const FileText = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
  </svg>
);

export default ProvidersLanding;