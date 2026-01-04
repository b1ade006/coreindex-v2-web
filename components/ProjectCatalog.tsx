import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  ChevronRight, 
  Zap, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  Star, 
  ArrowRight,
  Sparkles,
  Package,
  Layers,
  Cpu,
  Target,
  CheckCircle2
} from 'lucide-react';
import { MOCK_PROVIDERS, USE_CASES } from '../constants';
import { Provider } from '../types';

interface ProjectPackage {
  id: string;
  title: string;
  provider: Provider;
  price: string;
  duration: string;
  category: string;
  description: string;
  benefits: string[];
  image: string;
}

interface Props {
  onBack: () => void;
  onViewProvider: (provider: Provider) => void;
}

const ProjectCatalog: React.FC<Props> = ({ onBack, onViewProvider }) => {
  const [activeCategory, setActiveCategory] = useState('All Packages');

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80';
  };

  const catalog: ProjectPackage[] = [
    {
      id: 'pkg1',
      title: "Enterprise RAG Infrastructure MVP",
      provider: MOCK_PROVIDERS[0], // NeuralNexus
      price: "$15,000 - $25,000",
      duration: "4 - 6 Weeks",
      category: "Generative AI",
      description: "A complete Retrieval Augmented Generation setup for your internal documentation. Secure, scalable, and tailored to your specific data silos.",
      benefits: ["Private Data Sync", "Neural Search Layer", "Custom LLM Fine-tuning"],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 'pkg2',
      title: "Real-time Edge Vision Deployment",
      provider: MOCK_PROVIDERS[1], // Visionary AI
      price: "$10,000 - $18,000",
      duration: "3 - 5 Weeks",
      category: "Computer Vision",
      description: "Low-latency object detection optimized for edge devices. Perfect for retail analytics or industrial safety monitoring.",
      benefits: ["YOLOv8 Optimization", "Local Inference Logic", "Dashboard UI"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 'pkg3',
      title: "Agentic Sales Automation Workflow",
      provider: MOCK_PROVIDERS[5], // OmniScan
      price: "$12,000 - $20,000",
      duration: "4 Weeks",
      category: "NLP & Chatbots",
      description: "Multi-agent system designed to qualify leads, draft personalized outreach, and manage initial meeting scheduling.",
      benefits: ["CRM Integration", "Tone-matched LLMs", "Automatic Lead Scoring"],
      image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 'pkg4',
      title: "Technical AI Readiness Audit",
      provider: MOCK_PROVIDERS[4], // EtherMind
      price: "$5,000 - $8,000",
      duration: "10 Days",
      category: "Process Automation",
      description: "A deep technical audit of your existing infrastructure to identify high-impact AI implementation nodes and risk areas.",
      benefits: ["ROI Roadmap", "Security Vulnerability Scan", "Stack Recommendations"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const filteredCatalog = activeCategory === 'All Packages' 
    ? catalog 
    : catalog.filter(p => p.category === activeCategory);

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Hero Header */}
      <section className="bg-white border-b border-gray-100 pt-12 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50 opacity-40 blur-[120px] rounded-full -mr-64 -mt-64"></div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-black text-gray-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </button>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-blue-100 shadow-sm">
                <Package className="w-3.5 h-3.5" />
                Standardized AI Services
              </div>
              <h1 className="text-[54px] lg:text-[84px] font-black tracking-tighter leading-[0.95] mb-8">
                The <span className="text-[#0071e3]">Project</span> <br />Catalog.
              </h1>
              <p className="text-[22px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                Stop starting from zero. Browse pre-defined, fixed-scope AI implementation packages from the world's most capable engineering teams.
              </p>
              
              <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#1d1d1f]">
                    <Target className="w-5 h-5 text-[#0071e3]" />
                  </div>
                  <div>
                    <div className="text-[18px] font-black text-[#1d1d1f]">Fixed Scope</div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Guaranteed Outcomes</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-green-600">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-[18px] font-black text-[#1d1d1f]">Transparent Pricing</div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">No Hidden Fees</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative hidden lg:block">
               <div className="relative bg-white border border-gray-100 rounded-[60px] p-4 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80" 
                    className="rounded-[48px] aspect-[4/5] object-cover grayscale opacity-80" 
                    alt="Productized AI" 
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0071e3]/80 via-transparent to-transparent"></div>
                  
                  <div className="absolute bottom-12 left-12 right-12 text-white">
                     <div className="flex items-center gap-2 mb-4">
                        <Zap className="w-6 h-6 text-white" />
                        <span className="text-[11px] font-black uppercase tracking-widest">Rapid Deployment</span>
                     </div>
                     <h3 className="text-[24px] font-black leading-tight tracking-tight">Vetted builds that integrate in weeks, not months.</h3>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="p-2 bg-gray-50 rounded-lg text-gray-400 mr-2 shadow-inner">
              <Filter className="w-4 h-4" />
            </div>
            <button 
              onClick={() => setActiveCategory('All Packages')}
              className={`px-5 py-2 rounded-xl text-[12px] font-black transition-all ${
                activeCategory === 'All Packages' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-white border border-gray-200 text-gray-500 hover:border-[#0071e3] hover:text-[#0071e3]'
              }`}
            >
              All Packages
            </button>
            {USE_CASES.map(uc => (
              <button 
                key={uc.id}
                onClick={() => setActiveCategory(uc.name)}
                className={`px-5 py-2 rounded-xl text-[12px] font-black transition-all ${
                  activeCategory === uc.name ? 'bg-[#1d1d1f] text-white shadow-lg' : 'bg-white border border-gray-200 text-gray-500 hover:border-[#0071e3] hover:text-[#0071e3]'
                }`}
              >
                {uc.name}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
             <input 
               type="text" 
               placeholder="Find a package..." 
               className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-[13px] font-bold outline-none focus:bg-white focus:border-[#0071e3] transition-all shadow-inner"
             />
          </div>
        </div>
      </div>

      {/* Package Grid */}
      <section className="py-20 max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredCatalog.map((pkg) => (
            <div key={pkg.id} className="bg-white border border-gray-100 rounded-[40px] overflow-hidden hover:shadow-2xl transition-all duration-500 group flex flex-col lg:flex-row">
              {/* Visual Side */}
              <div className="lg:w-[320px] shrink-0 h-64 lg:h-auto overflow-hidden relative">
                 <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    onError={handleImageError}
                  />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/80 via-transparent to-transparent"></div>
                 <div className="absolute top-6 left-6">
                    <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest text-[#1d1d1f] shadow-lg border border-white/20">
                      {pkg.category}
                    </div>
                 </div>
                 <div className="absolute bottom-8 left-8 right-8">
                    <div className="text-[20px] font-black text-white leading-tight mb-1">{pkg.price}</div>
                    <div className="text-[11px] text-white/70 font-black uppercase tracking-widest flex items-center gap-1.5">
                       <Clock className="w-3.5 h-3.5" />
                       {pkg.duration}
                    </div>
                 </div>
              </div>

              {/* Content Side */}
              <div className="flex-grow p-8 md:p-10 flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-[24px] font-black text-[#1d1d1f] leading-tight mb-2 group-hover:text-[#0071e3] transition-colors">
                      {pkg.title}
                    </h3>
                    <button 
                      onClick={() => onViewProvider(pkg.provider)}
                      className="text-[12px] font-black text-[#0071e3] hover:underline flex items-center gap-1"
                    >
                      Offered by {pkg.provider.name}
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl p-2 flex items-center justify-center shrink-0 shadow-sm">
                    <img src={pkg.provider.logo} alt={pkg.provider.name} className="w-full h-full object-contain" />
                  </div>
                </div>

                <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-8 flex-grow line-clamp-3">
                  {pkg.description}
                </p>

                <div className="space-y-4 mb-10">
                   <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest pb-2 border-b border-gray-50">Included in Package</div>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {pkg.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-[13px] font-bold text-gray-700">
                           <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                           {benefit}
                        </div>
                      ))}
                   </div>
                </div>

                <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                   <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                         <ShieldCheck className="w-4 h-4 text-[#0071e3]" />
                         <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Vetted Node</span>
                      </div>
                   </div>
                   <button className="bg-[#1d1d1f] hover:bg-black text-white px-8 py-3 rounded-xl font-black text-[14px] flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl shadow-gray-100">
                      View Full Brief
                      <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology Section */}
      <section className="bg-[#1d1d1f] py-24 text-white overflow-hidden relative border-y border-white/5">
        <div className="absolute top-0 right-0 w-full h-1/2 bg-[#0071e3] opacity-10 blur-[150px] -mt-32"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
            <div className="max-w-3xl mx-auto mb-20">
               <h2 className="text-[40px] font-black tracking-tighter mb-4 leading-tight">Fixed Pricing. <span className="text-[#0071e3]">Zero Ambiguity.</span></h2>
               <p className="text-[18px] text-gray-400 font-medium leading-relaxed">
                 Catalog packages are pre-audited for scope and feasibility. We eliminate the friction of discovery by standardizing high-value implementation tasks.
               </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[
                 { title: "Neutral Audits", desc: "Every package pricing model is reviewed against global market rates for engineering depth.", icon: <ShieldCheck className="w-10 h-10 text-[#0071e3]" /> },
                 { title: "Standard SLAs", desc: "Packages come with pre-defined support and maintenance guardrails to ensure longevity.", icon: <Layers className="w-10 h-10 text-[#0071e3]" /> },
                 { title: "Verified Skills", desc: "Agencies can only list packages in categories where they hold a 'Verified Partner' badge.", icon: <Sparkles className="w-10 h-10 text-[#0071e3]" /> }
               ].map((item, i) => (
                 <div key={i} className="space-y-4">
                   <div className="flex justify-center mb-6">{item.icon}</div>
                   <h4 className="text-[20px] font-black tracking-tight">{item.title}</h4>
                   <p className="text-[14px] text-gray-500 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
                 </div>
               ))}
            </div>
        </div>
      </section>

      {/* Global CTA */}
      <section className="py-32 text-center bg-white relative">
        <div className="max-w-2xl mx-auto px-6">
          <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl border border-blue-100">
             <Zap className="w-10 h-10 text-[#0071e3]" />
          </div>
          <h2 className="text-[44px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Need a custom build?</h2>
          <p className="text-[20px] text-gray-500 font-medium mb-12">
            Can't find the exact package you need? Our matching engine can help you find a partner for bespoke neural architecture design.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
              onClick={onBack} // Reuse back or trigger matching logic
              className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-12 py-5 rounded-[24px] font-black text-[17px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95"
             >
                Launch Neural Matcher
             </button>
             <button onClick={onBack} className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-12 py-5 rounded-[24px] font-black text-[17px] transition-all">
                Browse Full Directory
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectCatalog;