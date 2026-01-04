import React, { useState } from 'react';
import { MOCK_PROVIDERS, INDUSTRIES } from '../constants';
import { Provider } from '../types';
import { 
  ChevronRight, 
  ArrowRight, 
  TrendingUp, 
  Zap, 
  FileText, 
  CheckCircle2, 
  Target, 
  ShieldCheck, 
  Search, 
  Filter, 
  Cpu, 
  Globe,
  BarChart3,
  ArrowLeft,
  Layers,
  Activity,
  Users
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onViewProvider: (provider: Provider) => void;
  onCaseStudyClick?: (studyId: string) => void;
}

const CaseStudiesLanding: React.FC<Props> = ({ onBack, onViewProvider, onCaseStudyClick }) => {
  const [activeIndustry, setActiveIndustry] = useState<string>('All Industries');

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80';
  };

  // Mock comprehensive case studies derived from providers
  const allCaseStudies = [
    {
      id: 'cs1',
      provider: MOCK_PROVIDERS[0], // NeuralNexus
      title: "Secure RAG Implementation for Sovereign Wealth",
      client: "Global Asset Mgmt",
      industry: "Fintech",
      metric: "94% Accuracy",
      metricDesc: "In document retrieval latency",
      challenge: "Processing 1M+ legacy financial documents with zero data leakage risk.",
      solution: "On-prem custom transformer fine-tuning with vectorized metadata tagging.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 'cs2',
      provider: MOCK_PROVIDERS[1], // Visionary AI
      title: "Real-time Defect Detection in Semi-conductor Fab",
      client: "NexGen Micro",
      industry: "Manufacturing",
      metric: "400% ROI",
      metricDesc: "Reduction in manual QC costs",
      challenge: "High false-positive rates in legacy computer vision systems costing $2M/mo.",
      solution: "Edge-deployed YOLOv8 architecture with continuous active learning loops.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 'cs3',
      provider: MOCK_PROVIDERS[5], // OmniScan
      title: "AI-Augmented Radiology for Oncology Centers",
      client: "St. Jude Health",
      industry: "Healthcare",
      metric: "35% Faster",
      metricDesc: "Diagnostic turnaround time",
      challenge: "Radiologist fatigue leading to 12% delay in critical scan reviews.",
      solution: "Integrated PACS-layer AI screening tool for early-stage tumor detection.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 'cs4',
      provider: MOCK_PROVIDERS[7], // GreenFlux
      title: "Grid Balancing with Reinforcement Learning",
      client: "Nordic Power",
      industry: "Supply Chain",
      metric: "12% Energy Saved",
      metricDesc: "Annual peak-load reduction",
      challenge: "Unpredictable wind energy surges destabilizing regional distribution.",
      solution: "PPO-based multi-agent reinforcement learning for real-time grid switching.",
      image: "https://images.unsplash.com/photo-1473341304170-b74ed883a3d3?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 'cs5',
      provider: MOCK_PROVIDERS[6], // Cognito Legal
      title: "Automated M&A Due Diligence Suite",
      client: "Apex Law Group",
      industry: "Legal",
      metric: "12,000 Hours",
      metricDesc: "Paralegal time saved per year",
      challenge: "Manual review of 500+ contracts per acquisition cycle.",
      solution: "Domain-specific BERT model for semantic clause identification and risk scoring.",
      image: "https://images.unsplash.com/photo-1589232390623-667798782a0b?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const filteredStudies = activeIndustry === 'All Industries' 
    ? allCaseStudies 
    : allCaseStudies.filter(cs => cs.industry === activeIndustry);

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Tightened Hero Section */}
      <section className="bg-white border-b border-gray-100 pt-8 pb-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50 opacity-30 blur-[100px] rounded-full -mr-48 -mt-48"></div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.15em] mb-8">
            <button onClick={onBack} className="hover:text-[#0071e3] transition-colors flex items-center gap-1.5 group">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              Directory
            </button>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#0071e3]">Case Studies</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 shadow-sm border border-green-100">
                <CheckCircle2 className="w-3 h-3" />
                Audited Success Stories
              </div>
              <h1 className="text-[44px] lg:text-[68px] font-black text-[#1d1d1f] tracking-tighter leading-[1.05] mb-6">
                Proof for the <br /><span className="text-[#0071e3]">AI-Native Enterprise.</span>
              </h1>
              <p className="text-[18px] text-gray-500 font-medium leading-relaxed max-w-xl mb-10">
                Explore a curated library of audited project outcomes. See exactly how top-tier agencies implement complex neural solutions for the Global 2000.
              </p>
              
              <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#1d1d1f]">
                    <Target className="w-5 h-5 text-[#0071e3]" />
                  </div>
                  <div>
                    <div className="text-[18px] font-black text-[#1d1d1f]">12k+</div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Audits</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#1d1d1f]">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-[18px] font-black text-[#1d1d1f]">+38%</div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Avg. Yield</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#1d1d1f]">
                    <ShieldCheck className="w-5 h-5 text-[#0071e3]" />
                  </div>
                  <div>
                    <div className="text-[18px] font-black text-[#1d1d1f]">100%</div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Compliance</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Refined Hero Graphic */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative group">
                <div className="absolute -inset-4 bg-[#0071e3]/10 blur-[80px] rounded-full opacity-40 group-hover:opacity-60 transition-opacity"></div>
                
                {/* Image Container with better fit */}
                <div className="relative z-10 bg-white border border-gray-100 rounded-[40px] p-3 shadow-2xl overflow-hidden">
                  <div className="aspect-[4/3] rounded-[30px] overflow-hidden relative">
                    <img 
                      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80" 
                      className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" 
                      alt="Neural Engineering Hub" 
                      onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/90 via-transparent to-transparent"></div>
                    
                    {/* Floating Info Overlay - Scaled and Positioned */}
                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20 animate-float max-w-[180px]">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center text-[#0071e3]">
                          <Zap className="w-4 h-4 fill-current" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ROI Insight</span>
                      </div>
                      <div className="text-[18px] font-black text-slate-900">+412% Yield</div>
                      <p className="text-[9px] text-slate-400 font-bold mt-1">Verified on 24/02/2024</p>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/50">Engineering Audit: Passed</span>
                      </div>
                      <h4 className="text-[18px] font-black leading-tight tracking-tight">Enterprise Scale deployments for Global Leaders.</h4>
                    </div>
                  </div>
                </div>

                {/* Sub-card decorative elements */}
                <div className="absolute -left-8 -bottom-4 bg-white border border-gray-100 rounded-2xl p-4 shadow-xl z-20 animate-float" style={{ animationDelay: '1.5s' }}>
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[12px] font-black text-slate-900">99.8% Reliability</div>
                        <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Vetted Node</div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="p-2 bg-gray-50 rounded-lg text-gray-400 mr-1 shadow-inner">
              <Filter className="w-4 h-4" />
            </div>
            <button 
              onClick={() => setActiveIndustry('All Industries')}
              className={`px-5 py-2 rounded-xl text-[12px] font-black transition-all ${
                activeIndustry === 'All Industries' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-white border border-gray-200 text-gray-500 hover:border-[#0071e3] hover:text-[#0071e3]'
              }`}
            >
              All Segments
            </button>
            {INDUSTRIES.slice(0, 5).map(ind => (
              <button 
                key={ind.id}
                onClick={() => setActiveIndustry(ind.name)}
                className={`px-5 py-2 rounded-xl text-[12px] font-black transition-all ${
                  activeIndustry === ind.name ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-white border border-gray-200 text-gray-500 hover:border-[#0071e3] hover:text-[#0071e3]'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72 group">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 group-focus-within:text-[#0071e3] transition-colors" />
             <input 
               type="text" 
               placeholder="Find by keyword..." 
               className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-transparent rounded-xl text-[13px] font-bold outline-none focus:bg-white focus:border-[#0071e3] transition-all shadow-inner"
             />
          </div>
        </div>
      </div>

      {/* Case Study Grid */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 gap-10">
            {filteredStudies.map((cs) => (
              <div 
                key={cs.id}
                className="bg-white border border-gray-100 rounded-[40px] overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all group flex flex-col lg:flex-row"
              >
                {/* Visual Section */}
                <div className="lg:w-[420px] shrink-0 h-[300px] lg:h-auto overflow-hidden relative">
                  <img src={cs.image} alt={cs.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" onError={handleImageError} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/80 via-transparent to-transparent"></div>
                  <div className="absolute top-6 left-6">
                    <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest text-[#1d1d1f] shadow-lg border border-white/20">
                      {cs.industry}
                    </div>
                  </div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-1.5 block">Project Metric</span>
                    <div className="text-[32px] font-black text-white leading-tight tracking-tight mb-1">{cs.metric}</div>
                    <div className="text-[13px] text-white/70 font-medium">{cs.metricDesc}</div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-grow p-8 lg:p-12 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-6 mb-10">
                    <div>
                      <h2 
                        onClick={() => cs.id === 'cs1' && onCaseStudyClick?.(cs.id)}
                        className={`text-[28px] font-black text-[#1d1d1f] hover:text-[#0071e3] transition-colors leading-tight mb-2 ${cs.id === 'cs1' ? 'cursor-pointer' : ''}`}
                      >
                        {cs.title}
                      </h2>
                      <div className="flex items-center gap-3">
                         <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Client: {cs.client}</span>
                         <div className="w-1 h-1 bg-gray-200 rounded-full"></div>
                         <button 
                           onClick={() => onViewProvider(cs.provider)}
                           className="text-[11px] font-black text-[#0071e3] hover:underline"
                         >
                           By {cs.provider.name}
                         </button>
                      </div>
                    </div>
                    <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-2xl p-2.5 flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md transition-all">
                       <img src={cs.provider.logo} alt={cs.provider.name} className="w-full h-full object-contain rounded" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-10 mb-10">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 text-amber-500">
                        <Zap className="w-5 h-5" />
                        <span className="text-[11px] font-black uppercase tracking-widest">The Challenge</span>
                      </div>
                      <p className="text-[15px] text-gray-500 font-medium leading-relaxed italic border-l-2 border-amber-100 pl-5">
                        "{cs.challenge}"
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2.5 text-[#0071e3]">
                        <Cpu className="w-5 h-5" />
                        <span className="text-[11px] font-black uppercase tracking-widest">Implementation</span>
                      </div>
                      <p className="text-[15px] text-gray-500 font-medium leading-relaxed pl-5">
                        {cs.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto pt-8 border-t border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex flex-wrap gap-8">
                       <div className="flex items-center gap-2.5">
                         <ShieldCheck className="w-5 h-5 text-green-500" />
                         <span className="text-[12px] font-black text-[#1d1d1f] uppercase tracking-wider">Vetted Build</span>
                       </div>
                       <div className="flex items-center gap-2.5">
                         <Globe className="w-5 h-5 text-blue-500" />
                         <span className="text-[12px] font-black text-[#1d1d1f] uppercase tracking-wider">Scale Ready</span>
                       </div>
                    </div>
                    <button 
                      onClick={() => cs.id === 'cs1' && onCaseStudyClick?.(cs.id)}
                      className="bg-[#1d1d1f] hover:bg-black text-white px-8 py-3.5 rounded-xl font-black text-[14px] flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl shadow-gray-200 group/btn w-full sm:w-auto"
                    >
                      Audit Full Report
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section - Scaled Down */}
      <section className="bg-[#1d1d1f] py-24 text-white overflow-hidden relative border-t border-gray-800">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-[#0071e3] opacity-10 blur-[150px] -mt-32"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
               <h2 className="text-[40px] font-black tracking-tighter mb-4 leading-tight">Neutral ROI <span className="text-[#0071e3]">Validation.</span></h2>
               <p className="text-[18px] text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                 Every case study listed is audited by our internal engineering team. We cross-reference deployment logs and perform neutral client interviews.
               </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
               {[
                 { label: "Identity Verified", value: "100%", icon: <Users className="w-5 h-5" /> },
                 { label: "Architecture Audited", value: "42%", icon: <Layers className="w-5 h-5" /> },
                 { label: "Contract Validated", value: "100%", icon: <ShieldCheck className="w-5 h-5" /> },
                 { label: "ROI Accuracy", value: "99.2%", icon: <Activity className="w-5 h-5" /> }
               ].map((item, i) => (
                 <div key={i} className="space-y-2 text-center">
                   <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mx-auto text-[#0071e3] mb-4">
                     {item.icon}
                   </div>
                   <div className="text-[28px] font-black text-white leading-none">{item.value}</div>
                   <div className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">{item.label}</div>
                 </div>
               ))}
            </div>
            <div className="text-center">
               <button className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-4 rounded-2xl font-black text-[15px] transition-all shadow-2xl shadow-blue-500/20 active:scale-95">
                 Submit Your Success Story
               </button>
            </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 text-center bg-white relative">
        <div className="max-w-2xl mx-auto px-6">
          <div className="w-16 h-16 bg-blue-50 rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-xl border border-blue-100">
             <FileText className="w-8 h-8 text-[#0071e3]" />
          </div>
          <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight mb-4 leading-tight">Need sector-specific data?</h2>
          <p className="text-[17px] text-gray-500 font-medium mb-10 leading-relaxed">
            Download our annual AI Performance Index. The industry's benchmark for technical feasibility and implementation ROI.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-4 rounded-2xl font-black text-[15px] transition-all shadow-xl active:scale-95">
               Get 2025 Market Report
             </button>
             <button className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-10 py-4 rounded-2xl font-black text-[15px] transition-all shadow-sm">
               Speak with an Analyst
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesLanding;