
import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Download, 
  ArrowLeft, 
  ShieldCheck, 
  Zap, 
  Globe, 
  ChevronRight, 
  ArrowRight,
  FileText,
  Target,
  Sparkles,
  Activity,
  LineChart,
  CheckCircle2,
  Cpu,
  Layers,
  Search,
  Database,
  Terminal,
  Lock,
  Users
} from 'lucide-react';

interface Props {
  onBack: () => void;
}

const MarketResearch: React.FC<Props> = ({ onBack }) => {
  const featuredReports = [
    {
      title: "The 2025 Enterprise Generative AI Index",
      desc: "A deep dive into 1,200 implementations across the Global 2000.",
      date: "Oct 2024",
      pages: "42 Pages",
      type: "Whitepaper",
      image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "State of Agentic Workflows",
      desc: "How autonomous agents are replacing legacy RPA in high-volume sectors.",
      date: "Nov 2024",
      pages: "28 Pages",
      type: "Market Brief",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "RAG Architecture Benchmarks",
      desc: "Retrieval latency comparison across top vector database providers.",
      date: "Dec 2024",
      pages: "15 Pages",
      type: "Technical Audit",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-32">
      {/* Immersive Hero Header */}
      <section className="bg-white border-b border-gray-100 pt-8 pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0071e3] opacity-5 blur-[100px] rounded-full -mr-48 -mt-48"></div>
        
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors mb-12"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-blue-100 shadow-sm">
                <BarChart3 className="w-3.5 h-3.5" />
                Intelligence & Insights
              </div>
              <h1 className="text-[44px] lg:text-[72px] font-black text-[#1d1d1f] tracking-tighter leading-[1.05] mb-8">
                Data-driven <br /><span className="text-[#0071e3]">Market Intelligence.</span>
              </h1>
              <p className="text-[18px] text-gray-500 font-medium leading-relaxed max-w-xl mb-10">
                Stay ahead of the curve with audited performance data, technical benchmarks, and enterprise implementation trends from the global AI market.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-12">
                <button className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-xl shadow-gray-200 transition-all active:scale-95 flex items-center gap-2 group">
                  Latest Annual Report <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </button>
                <button className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-10 py-4 rounded-2xl font-black text-[15px] transition-all">
                  Access Real-time Charts
                </button>
              </div>

              <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[18px] font-black">1.2k+</div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase">Case Audits</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-green-500">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[18px] font-black">24/7</div>
                    <div className="text-[9px] font-bold text-gray-400 uppercase">Market Pulse</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Image & Graphic Column */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative group">
                <div className="absolute -inset-4 bg-blue-500/10 blur-[80px] rounded-full opacity-40 group-hover:opacity-60 transition-opacity"></div>
                
                {/* Immersive Research Graphic */}
                <div className="relative z-10 bg-white border border-gray-100 rounded-[48px] p-4 shadow-2xl overflow-hidden">
                  <div className="aspect-[4/5] rounded-[36px] overflow-hidden relative">
                    <img 
                      src="https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&w=1200&q=80" 
                      className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" 
                      alt="Market Analytics Visualization" 
                      onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/90 via-transparent to-transparent"></div>
                    
                    {/* Floating Info Overlay */}
                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md p-5 rounded-[24px] shadow-2xl border border-white/20 animate-float max-w-[200px]">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                          <Zap className="w-4 h-4 fill-current" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Signal</span>
                      </div>
                      <div className="text-[20px] font-black text-slate-900 leading-tight">High Demand: RAG Architectures</div>
                    </div>

                    <div className="absolute bottom-8 left-8 right-8 text-white">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/50">Audit Pipeline: Verified</span>
                      </div>
                      <h4 className="text-[20px] font-black leading-tight tracking-tight">Neutral research powered by global implementation data.</h4>
                    </div>
                  </div>
                </div>

                {/* Satellite Decorative Elements */}
                <div className="absolute -left-10 bottom-12 bg-[#1d1d1f] rounded-2xl p-4 shadow-2xl z-20 animate-float border border-white/10" style={{ animationDelay: '1.5s' }}>
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#0071e3] rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-[12px] font-black text-white">99.8% Data Fidelity</div>
                        <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">System Certified</div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Intelligence Grid */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
           <div>
             <h2 className="text-[32px] font-black tracking-tight text-[#1d1d1f]">Featured Reports</h2>
             <p className="text-[16px] text-gray-500 font-medium">In-depth audits conducted by our technical research team.</p>
           </div>
           <button className="text-[14px] font-black text-[#0071e3] hover:underline flex items-center gap-1 group">
             Full Library <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-all" />
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredReports.map((report, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[40px] overflow-hidden hover:shadow-2xl transition-all group flex flex-col">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={report.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt={report.title} 
                  onError={handleImageError}
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#1d1d1f] shadow-sm">
                  {report.type}
                </div>
              </div>
              <div className="p-8 flex flex-grow flex-col">
                 <div className="text-[11px] font-black text-[#0071e3] uppercase tracking-widest mb-3">{report.date}</div>
                 <h3 className="text-[20px] font-black text-[#1d1d1f] mb-3 leading-tight group-hover:text-[#0071e3] transition-colors">{report.title}</h3>
                 <p className="text-[14px] text-gray-500 font-medium leading-relaxed mb-8 flex-grow">{report.desc}</p>
                 <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <FileText className="w-4 h-4 text-gray-300" />
                       <span className="text-[12px] font-bold text-gray-400">{report.pages}</span>
                    </div>
                    <button className="w-11 h-11 rounded-full bg-gray-50 flex items-center justify-center text-[#1d1d1f] group-hover:bg-[#0071e3] group-hover:text-white transition-all shadow-sm">
                       <Download className="w-4 h-4" />
                    </button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real-time Sector Trends (Visual Chart Section) */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[10px] font-black uppercase tracking-widest">
                <Zap className="w-3.5 h-3.5 fill-current" />
                Live Sector Signal
              </div>
              <h2 className="text-[40px] font-black text-[#1d1d1f] tracking-tight leading-tight">
                Enterprise AI Demand <br /><span className="text-[#0071e3]">is evolving daily.</span>
              </h2>
              <p className="text-[18px] text-gray-600 leading-relaxed font-medium">
                Our platform tracks millions of search data points and audit inquiries to provide a real-time window into the shifting technical needs of the Global 2000.
              </p>
              
              <div className="space-y-6">
                 {[
                   { label: "RAG & Document Intelligence", val: "+142%", trend: "up" },
                   { label: "Sovereign Cloud Deployment", val: "+84%", trend: "up" },
                   { label: "Multi-modal Training", val: "-12%", trend: "down" }
                 ].map((stat, i) => (
                   <div key={i} className="flex items-center justify-between p-5 bg-gray-50/50 rounded-2xl border border-gray-100 group hover:bg-white hover:shadow-lg transition-all cursor-default">
                      <span className="text-[14px] font-bold text-[#1d1d1f]">{stat.label}</span>
                      <div className="flex items-center gap-2">
                        <span className={`text-[16px] font-black ${stat.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                          {stat.val}
                        </span>
                        {stat.trend === 'up' ? <TrendingUp className="w-4 h-4 text-green-500" /> : <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />}
                      </div>
                   </div>
                 ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-[#0071e3] opacity-5 blur-[80px] rounded-full"></div>
              <div className="bg-[#1d1d1f] border border-gray-800 rounded-[48px] p-10 shadow-2xl relative overflow-hidden text-white">
                 <div className="absolute top-0 right-0 p-8">
                    <Activity className="w-6 h-6 text-[#0071e3] opacity-50" />
                 </div>
                 <h3 className="text-[20px] font-black mb-8">Quarterly Search Intent</h3>
                 
                 <div className="h-64 flex items-end gap-3 pb-4">
                    {[40, 65, 45, 90, 70, 85, 110, 80, 95, 120, 100, 140].map((h, i) => (
                      <div key={i} className="flex-grow bg-blue-500/20 rounded-t-lg relative group cursor-pointer hover:bg-[#0071e3] transition-all" style={{ height: `${(h/140)*100}%` }}>
                         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white text-slate-900 text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30">
                            {h}k audits
                         </div>
                      </div>
                    ))}
                 </div>
                 <div className="flex justify-between mt-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                    <span>Q1 2024</span>
                    <span>Q2</span>
                    <span>Q3</span>
                    <span>Q4 2024</span>
                 </div>
                 
                 <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <CheckCircle2 className="w-4 h-4 text-green-500" />
                       <span className="text-[12px] font-bold text-gray-400">99.8% Data Accuracy</span>
                    </div>
                    <button className="text-[12px] font-black text-[#0071e3] hover:underline">Full Analytics Dashboard &rarr;</button>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section - Fixed Missing Icon */}
      <section className="bg-slate-900 py-24 text-white overflow-hidden relative">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
               <h2 className="text-[40px] font-black tracking-tighter mb-4 leading-tight">Neutral Data <span className="text-[#0071e3]">Validation.</span></h2>
               <p className="text-[18px] text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                 Our research is derived from 12k+ audits. We cross-reference GitHub commits, deployment logs, and perform neutral client interviews.
               </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                 { label: "Vendors Audited", value: "1,842", icon: <Users className="w-5 h-5" /> },
                 { label: "Data Nodes", value: "12,482", icon: <Layers className="w-5 h-5" /> },
                 { label: "Neutral Index", value: "100%", icon: <ShieldCheck className="w-5 h-5" /> },
                 { label: "Daily Syncs", value: "24/7", icon: <Activity className="w-5 h-5" /> }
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
        </div>
      </section>

      {/* Custom Research Offering */}
      <section className="py-32 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 opacity-20 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl border border-blue-100">
             <Target className="w-10 h-10 text-[#0071e3]" />
          </div>
          <h2 className="text-[44px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Need custom market intelligence?</h2>
          <p className="text-[20px] text-gray-500 font-medium mb-12 leading-relaxed">
            Our team of technical analysts conducts bespoke audits and feasibility studies for Fortune 500 leadership looking to build custom partner ecosystems.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-12 py-5 rounded-2xl font-black text-[17px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95">
                Speak with a Principal Analyst
             </button>
             <button className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-12 py-5 rounded-2xl font-black text-[17px] transition-all">
                Download Research Menu
             </button>
          </div>
        </div>
      </section>

      {/* Trust Footer */}
      <section className="py-20 border-t border-gray-100">
         <div className="max-w-[1200px] mx-auto px-6 text-center">
            <ShieldCheck className="w-16 h-16 text-gray-200 mx-auto mb-8" />
            <h3 className="text-[24px] font-black text-[#1d1d1f] mb-6">Our Research Integrity</h3>
            <p className="text-[16px] text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
              We never accept payment for research findings. Our data is derived from objective marketplace engagement, direct client verification calls, and neutral technical audits.
            </p>
         </div>
      </section>
    </div>
  );
};

export default MarketResearch;
