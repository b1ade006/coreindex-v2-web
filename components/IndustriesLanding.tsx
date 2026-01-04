
import React from 'react';
import { INDUSTRIES } from '../constants';
import { Industry } from '../types';
import { 
  ChevronRight, 
  ArrowRight, 
  Search, 
  Zap, 
  Globe, 
  ArrowLeft,
  Filter
} from 'lucide-react';

interface Props {
  onIndustryClick: (industry: Industry) => void;
  onBack: () => void;
  onNeuralMatching?: () => void;
}

const IndustriesLanding: React.FC<Props> = ({ onIndustryClick, onBack, onNeuralMatching }) => {
  // Enhanced data for landing page
  const industryMeta: Record<string, { roi: string, trending: string[], growth: string }> = {
    'Healthcare': { roi: '4.2x', trending: ['Radiology AI', 'Drug Discovery'], growth: '+28%' },
    'Fintech': { roi: '3.8x', trending: ['Fraud Scoring', 'Algo Trading'], growth: '+22%' },
    'Retail & E-commerce': { roi: '5.1x', trending: ['Virtual Try-ons', 'Price Optimization'], growth: '+31%' },
    'Manufacturing': { roi: '3.5x', trending: ['Predictive Maintenance', 'Visual QC'], growth: '+19%' },
    'Real Estate': { roi: '2.9x', trending: ['Automated Valuations', 'Virtual Staging'], growth: '+15%' },
    'Legal': { roi: '3.2x', trending: ['Contract Analytics', 'e-Discovery'], growth: '+12%' },
    'Education': { roi: '4.5x', trending: ['Adaptive Learning', 'AI Tutoring'], growth: '+24%' },
    'Logistics': { roi: '4.8x', trending: ['Route Optimization', 'Warehouse AI'], growth: '+27%' },
    'Food and Beverage': { roi: '3.9x', trending: ['Recipe AI', 'Demand Sensing'], growth: '+25%' },
  };

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Tightened Header Section */}
      <header className="bg-white border-b border-gray-100 pt-8 pb-10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-8">
            <button onClick={onBack} className="hover:text-[#0071e3] transition-colors flex items-center gap-1.5 group">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              Directory
            </button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0071e3]">Industry Segments</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-[42px] lg:text-[52px] font-black text-[#1d1d1f] tracking-tighter leading-tight mb-4">
                Industry <span className="text-[#0071e3]">Sectors.</span>
              </h1>
              <p className="text-[17px] text-gray-500 font-medium leading-relaxed">
                Browse specialist AI firms with proven domain expertise. Navigate through {INDUSTRIES.length} global sectors vetted for technical impact.
              </p>
            </div>
            
            <div className="flex items-center gap-4 w-full lg:w-auto">
               <div className="relative flex-grow lg:w-80 group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0071e3] transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search industry nodes..." 
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl text-[14px] font-bold outline-none focus:bg-white focus:border-[#0071e3] transition-all shadow-inner"
                  />
               </div>
               <button className="p-3 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-[#0071e3] hover:border-[#0071e3] transition-all">
                  <Filter className="w-5 h-5" />
               </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Directory Grid - Organized in 3 Columns */}
      <section className="py-12 bg-[#fcfcfd]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind) => {
              const meta = industryMeta[ind.name] || { roi: 'Varies', trending: [], growth: 'Steady' };
              return (
                <div 
                  key={ind.id}
                  onClick={() => onIndustryClick(ind)}
                  className="bg-white border border-gray-100 rounded-[32px] p-8 hover:shadow-[0_30px_60px_-15px_rgba(0,113,227,0.12)] transition-all duration-500 cursor-pointer group flex flex-col h-full"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1d1d1f] group-hover:bg-[#0071e3] group-hover:text-white group-hover:rotate-2 transition-all duration-500 shadow-sm">
                       {React.isValidElement(ind.icon) ? React.cloneElement(ind.icon as React.ReactElement<any>, { className: "w-7 h-7" }) : ind.icon}
                    </div>
                    <div className="text-right">
                       <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Growth</div>
                       <div className="text-[14px] font-black text-green-600">{meta.growth}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-[22px] font-black text-[#1d1d1f] leading-tight mb-3 group-hover:text-[#0071e3] transition-colors">
                    {ind.name}
                  </h3>
                  
                  <p className="text-[14px] text-gray-500 font-medium leading-relaxed mb-6 flex-grow">
                    {ind.description}
                  </p>

                  <div className="space-y-4 pt-6 border-t border-gray-50">
                    <div className="flex items-center justify-between mb-2">
                       <div className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-500" />
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Trending Nodes</span>
                       </div>
                       <span className="text-[11px] font-black text-[#1d1d1f]">{ind.count} Providers</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {meta.trending.map((t, idx) => (
                         <span key={idx} className="px-3 py-1 bg-[#f5f5f7] rounded-lg text-[12px] font-bold text-[#1d1d1f] group-hover:bg-blue-50 transition-colors">
                           {t}
                         </span>
                       ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between group/link">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Avg. Yield</span>
                      <span className="text-[12px] font-black text-slate-900">{meta.roi} ROI</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[13px] font-black text-[#0071e3]">
                      Browse Specialists
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global CTA */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl border border-blue-100">
             <Globe className="w-10 h-10 text-[#0071e3]" />
          </div>
          <h2 className="text-[36px] md:text-[44px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Expertise for every segment.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-10 leading-relaxed">
            Can't find an agency with the specific domain knowledge you need? Our neural matching engine can identify partners with niche project history.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
              onClick={onNeuralMatching}
              className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-4 rounded-2xl font-black text-[16px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95"
             >
                Start Neural Matcher
             </button>
             <button onClick={onBack} className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-10 py-4 rounded-2xl font-black text-[16px] transition-all">
                Return to Directory
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustriesLanding;
