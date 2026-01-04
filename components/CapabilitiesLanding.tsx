
import React from 'react';
import { USE_CASES } from '../constants';
import { UseCase } from '../types';
import { 
  ChevronRight, 
  ArrowRight, 
  Search, 
  Sparkles, 
  Cpu, 
  ShieldCheck, 
  Layers, 
  CheckCircle2, 
  Target,
  ArrowLeft,
  Filter
} from 'lucide-react';

interface Props {
  onCapabilityClick: (useCase: UseCase) => void;
  onBack: () => void;
  onNeuralMatching?: () => void;
}

const CapabilitiesLanding: React.FC<Props> = ({ onCapabilityClick, onBack, onNeuralMatching }) => {
  // Metadata for capabilities
  const capabilityMeta: Record<string, { complexity: string, growth: string }> = {
    'AI Strategy & Enablement': { complexity: 'Medium', growth: '+15%' },
    'Generative AI & LLM': { complexity: 'High', growth: '+142%' },
    'AI Agents & Automation': { complexity: 'High', growth: '+64%' },
    'Data Science & ML': { complexity: 'Very High', growth: '+12%' },
    'MLOps & Infrastructure': { complexity: 'Very High', growth: '+28%' },
    'Conversational & Voice AI': { complexity: 'Medium', growth: '+18%' },
    'Computer Vision & Perception': { complexity: 'High', growth: '+22%' },
    'Document & Knowledge AI': { complexity: 'Medium', growth: '+35%' },
    'Industrial Robotics': { complexity: 'Very High', growth: '+24%' },
    'Autonomous Robotics': { complexity: 'Extreme', growth: '+110%' },
    'Managed AI & Robotics': { complexity: 'Medium', growth: '+19%' },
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
            <span className="text-[#0071e3]">Engineering Taxonomy</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-[42px] lg:text-[52px] font-black text-[#1d1d1f] tracking-tighter leading-tight mb-4">
                Technical <span className="text-[#0071e3]">Capabilities.</span>
              </h1>
              <p className="text-[17px] text-gray-500 font-medium leading-relaxed">
                Navigate the definitive service taxonomy for AI and Robotics. Browse specialist firms across 21 primary nodes and 140+ sub-services.
              </p>
            </div>
            
            <div className="flex items-center gap-4 w-full lg:w-auto">
               <div className="relative flex-grow lg:w-80 group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0071e3] transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search specific services..." 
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

      {/* Main Taxonomy Grid - Organised in 3 Columns */}
      <section className="py-12 bg-[#fcfcfd]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc) => {
              const meta = capabilityMeta[uc.name] || { complexity: 'Varies', growth: 'Steady' };
              return (
                <div 
                  key={uc.id}
                  onClick={() => onCapabilityClick(uc)}
                  className="bg-white border border-gray-100 rounded-[32px] p-8 hover:shadow-[0_30px_60px_-15px_rgba(0,113,227,0.12)] transition-all duration-500 cursor-pointer group flex flex-col h-full"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1d1d1f] group-hover:bg-[#0071e3] group-hover:text-white group-hover:rotate-2 transition-all duration-500 shadow-sm">
                       {React.isValidElement(uc.icon) ? React.cloneElement(uc.icon as React.ReactElement<any>, { className: "w-7 h-7" }) : uc.icon}
                    </div>
                    <div className="text-right">
                       <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Growth</div>
                       <div className="text-[14px] font-black text-green-600">{meta.growth}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-[22px] font-black text-[#1d1d1f] leading-tight mb-3 group-hover:text-[#0071e3] transition-colors">
                    {uc.name}
                  </h3>
                  
                  <p className="text-[14px] text-gray-500 font-medium leading-relaxed mb-6 flex-grow">
                    {uc.description}
                  </p>

                  <div className="space-y-4 pt-6 border-t border-gray-50">
                    <div className="flex items-center gap-2 mb-3">
                       <Layers className="w-3.5 h-3.5 text-[#0071e3]" />
                       <span className="text-[10px] font-black text-[#0071e3] uppercase tracking-widest">Key Sub-Services</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                       {uc.subServices?.slice(0, 3).map((service, idx) => (
                         <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-green-500 opacity-60" />
                            <span className="text-[13px] font-bold text-slate-700 truncate">{service}</span>
                         </div>
                       ))}
                       {uc.subServices && uc.subServices.length > 3 && (
                         <div className="text-[12px] font-bold text-gray-400 pl-5">
                           + {uc.subServices.length - 3} more specialized nodes
                         </div>
                       )}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between group/link">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Complexity</span>
                      <span className="text-[12px] font-black text-slate-900">{meta.complexity}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[13px] font-black text-[#0071e3]">
                      View Specialist Firms
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global CTA - Simplified and tightened */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl border border-blue-100">
             <Sparkles className="w-10 h-10 text-[#0071e3]" />
          </div>
          <h2 className="text-[36px] md:text-[44px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Master the AI build.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-10 leading-relaxed">
            Need help navigating the technical landscape? Use our neural matching engine to identify the exact implementation nodes required for your project.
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

      {/* Bottom Trust Row */}
      <div className="py-12 border-t border-gray-50 bg-[#fcfcfd]">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-wrap justify-center gap-12 grayscale opacity-30">
           <div className="flex items-center gap-2">
             <ShieldCheck className="w-5 h-5" />
             <span className="text-[12px] font-black uppercase tracking-widest">Audited Skills</span>
           </div>
           <div className="flex items-center gap-2">
             <Target className="w-5 h-5" />
             <span className="text-[12px] font-black uppercase tracking-widest">Precision Sourcing</span>
           </div>
           <div className="flex items-center gap-2">
             <Cpu className="w-5 h-5" />
             <span className="text-[12px] font-black uppercase tracking-widest">Infrastructure Vetted</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CapabilitiesLanding;
