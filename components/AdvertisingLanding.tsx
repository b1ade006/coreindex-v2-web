import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Target, 
  Zap, 
  Globe, 
  BarChart3, 
  Sparkles, 
  Users, 
  Layout, 
  Mail, 
  ChevronRight, 
  TrendingUp, 
  MessageSquare, 
  ArrowLeft, 
  CheckCircle2, 
  Activity, 
  Search,
  Plus,
  Lock,
  Star,
  ExternalLink
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onSponsorshipClick?: () => void;
}

const AdvertisingLanding: React.FC<Props> = ({ onBack, onSponsorshipClick }) => {
  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-24">
      {/* Immersive Dark Hero */}
      <section className="bg-[#1d1d1f] text-white pt-12 pb-24 lg:pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 opacity-5 blur-[80px] rounded-full -ml-32 -mb-32"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest hover:text-white transition-colors mb-16"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Pricing
          </button>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-white/5 shadow-xl">
                <Target className="w-3.5 h-3.5 text-[#0071e3]" />
                Enterprise Reach • High Intent
              </div>
              <h1 className="text-[54px] lg:text-[78px] font-black tracking-tighter leading-[0.95] mb-8">
                Capture the <span className="text-[#0071e3]">Enterprise</span> <br />Buying Cycle.
              </h1>
              <p className="text-[20px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                Position your agency at the summit of search results. Reach CTOs and innovation leads at the exact moment they audit the market for AI partners.
              </p>
              
              <div className="flex flex-wrap gap-8 md:gap-12 pt-10 border-t border-white/10">
                <div className="flex flex-col">
                    <span className="text-[32px] font-black text-white leading-none mb-2">12k+</span>
                    <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Monthly Audits</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[32px] font-black text-[#0071e3] leading-none mb-2">+400%</span>
                    <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Inquiry Lift</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[32px] font-black text-white leading-none mb-2">92%</span>
                    <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Decision Makers</span>
                </div>
              </div>
            </div>

            {/* HERO IMAGE: Partnership Placement Graphic */}
            <div className="lg:col-span-5 relative group">
              <div className="absolute -inset-4 bg-[#0071e3]/20 blur-[60px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* Browser Mockup */}
              <div className="relative bg-[#f8f9fa] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl transform lg:rotate-2 group-hover:rotate-0 transition-transform duration-1000">
                {/* Browser Header */}
                <div className="h-10 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center px-4 justify-between">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></div>
                  </div>
                  <div className="w-48 h-5 bg-gray-100 rounded-md flex items-center px-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                    <div className="text-[8px] font-bold text-gray-400">coreindex.ai/search?q=llm+consulting</div>
                  </div>
                  <div className="w-6"></div>
                </div>

                {/* Search Content Body */}
                <div className="p-5 space-y-4">
                  {/* Search Bar UI */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 flex items-center gap-2 flex-grow shadow-sm">
                      <Search className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-[11px] font-bold text-gray-900">LLM Implementation Partners</span>
                    </div>
                    <div className="w-8 h-8 bg-blue-500 rounded-xl flex items-center justify-center text-white">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* SPONSORED PLACEMENT HIGHLIGHT */}
                  <div className="bg-white border-2 border-blue-500/20 rounded-2xl p-4 shadow-[0_12px_24px_rgba(0,113,227,0.08)] relative overflow-hidden ring-1 ring-blue-500/10">
                    <div className="absolute top-0 right-0 bg-[#0071e3] text-white px-3 py-1 rounded-bl-xl text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                      <Sparkles className="w-2 h-2" />
                      Premium Partner
                    </div>
                    <div className="flex gap-4 items-start mb-3">
                      <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center shrink-0">
                        <img src="https://picsum.photos/seed/neural/200/200" alt="Logo" className="w-8 h-8 object-contain" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="text-[14px] font-black text-gray-900">NeuralNexus Systems</h4>
                          <div className="flex items-center gap-0.5 text-amber-500">
                            <Star className="w-2.5 h-2.5 fill-current" />
                            <span className="text-[10px] font-black">4.9</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-500 font-medium leading-tight line-clamp-1">Expert LLM fine-tuning for high-security enterprise environments.</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <span className="px-2 py-0.5 bg-blue-50 text-[#0071e3] rounded-md text-[8px] font-black uppercase">Verified</span>
                      <span className="px-2 py-0.5 bg-gray-50 text-gray-400 rounded-md text-[8px] font-black uppercase">Fintech</span>
                    </div>
                    <div className="h-px bg-gray-100 mb-3"></div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-[9px] font-bold text-gray-400">
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                          SOC2 Audited
                        </div>
                        <div className="flex items-center gap-1 text-[9px] font-bold text-gray-400">
                          <Users className="w-3 h-3" />
                          50-249 Team
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[#0071e3]">
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>
                  </div>

                  {/* ORGANIC PLACEMENTS (Ghosted) */}
                  <div className="bg-white border border-gray-100 rounded-2xl p-4 opacity-40">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl shrink-0"></div>
                      <div className="space-y-1.5 flex-grow">
                        <div className="h-3 w-32 bg-gray-200 rounded-full"></div>
                        <div className="h-2 w-48 bg-gray-100 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border border-gray-100 rounded-2xl p-4 opacity-30">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl shrink-0"></div>
                      <div className="space-y-1.5 flex-grow">
                        <div className="h-3 w-32 bg-gray-200 rounded-full"></div>
                        <div className="h-2 w-48 bg-gray-100 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Visual Label */}
                <div className="bg-[#1d1d1f] py-3 text-center">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">
                    Placement: #1 Sponsored Result
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Keyword Sponsorship Tool Highlight */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-[48px] p-8 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16">
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0071e3 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
            
            <div className="lg:w-1/2 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                <Zap className="w-3.5 h-3.5 fill-current" />
                New: Keyword Sponsorship Engine
              </div>
              <h2 className="text-[36px] md:text-[44px] font-black text-[#1d1d1f] tracking-tight leading-tight mb-6">
                Bid on the technical terms that <span className="text-[#0071e3]">define your agency.</span>
              </h2>
              <p className="text-[17px] text-gray-500 font-medium leading-relaxed mb-8">
                Our new self-serve sponsorship tool allows verified providers to select and bid on high-intent keywords like "RAG Implementation" or "Healthcare GenAI". Be the #1 result when it matters most.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#0071e3]">
                    <Search className="w-4 h-4" />
                    <span className="text-[13px] font-black uppercase">Direct Intent</span>
                  </div>
                  <p className="text-[12px] text-gray-400 font-medium">Target buyers searching for your specific tech stack.</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#0071e3]">
                    <Activity className="w-4 h-4" />
                    <span className="text-[13px] font-black uppercase">Live Analytics</span>
                  </div>
                  <p className="text-[12px] text-gray-400 font-medium">Track impressions and click-through rates in real-time.</p>
                </div>
              </div>

              <button 
                onClick={onSponsorshipClick}
                className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-2xl shadow-blue-500/20 transition-all flex items-center gap-2 group active:scale-95"
              >
                Access Sponsorship Engine
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="lg:w-1/2 relative group">
               {/* Mock UI Visual */}
               <div className="bg-white border border-gray-200 rounded-[32px] p-6 shadow-2xl transform lg:rotate-3 group-hover:rotate-0 transition-transform duration-700">
                  <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
                     <span className="text-[12px] font-black text-gray-400 uppercase">Engine Preview</span>
                     <div className="flex gap-1.5">
                       <div className="w-2 h-2 rounded-full bg-gray-100"></div>
                       <div className="w-2 h-2 rounded-full bg-gray-100"></div>
                       <div className="w-2 h-2 rounded-full bg-gray-100"></div>
                     </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between">
                       <div className="flex items-center gap-3">
                         {/* Fix: Plus component now correctly imported */}
                         <div className="w-8 h-8 bg-[#0071e3] rounded-lg flex items-center justify-center text-white"><Plus className="w-4 h-4" /></div>
                         <span className="text-[14px] font-bold">LLM Fine-tuning</span>
                       </div>
                       <span className="text-[13px] font-black text-[#0071e3]">$245 / Spot</span>
                    </div>
                    <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-between opacity-60">
                       <div className="flex items-center gap-3">
                         {/* Fix: Plus component now correctly imported */}
                         <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400"><Plus className="w-4 h-4" /></div>
                         <span className="text-[14px] font-bold">Custom RAG</span>
                       </div>
                       <span className="text-[13px] font-black text-gray-400">$180 / Spot</span>
                    </div>
                  </div>
                  <div className="mt-8 p-4 bg-[#1d1d1f] rounded-2xl">
                     <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                       <div className="h-full bg-[#0071e3] w-3/4"></div>
                     </div>
                     <div className="flex justify-between mt-3">
                       <span className="text-[10px] font-black text-gray-500">Monthly Budget</span>
                       <span className="text-[10px] font-black text-white">$1,500</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Placement Options Grid */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-4">Ad Placements designed for <span className="text-[#0071e3]">Performance.</span></h2>
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl mx-auto">We don't do banner ads. We integrate your agency into the search experience natively and respectfully.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Category Takeovers",
              desc: "Own the top spot in high-value categories like 'Generative AI' or 'Healthcare'. Be the first team buyers see.",
              icon: <Layout className="w-7 h-7" />,
              stat: "42% Avg. Click Share"
            },
            {
              title: "Neural Match Priority",
              desc: "Get prioritized by our neural selection engine when buyers describe projects matching your tech stack.",
              icon: <Zap className="w-7 h-7" />,
              stat: "6.5x Higher Lead Intent"
            },
            {
              title: "The Intelligence Report",
              desc: "Featured slot in our weekly newsletter sent to 25,000+ technical decision-makers and VCs.",
              icon: <Mail className="w-7 h-7" />,
              stat: "18% Avg. Open Rate"
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[40px] p-10 hover:shadow-2xl transition-all group flex flex-col">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0071e3] mb-8 group-hover:bg-[#0071e3] group-hover:text-white transition-all duration-500 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-[22px] font-black text-[#1d1d1f] mb-4">{item.title}</h3>
              <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-10 flex-grow">
                {item.desc}
              </p>
              <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                 <span className="text-[12px] font-black text-[#0071e3] uppercase tracking-widest">{item.stat}</span>
                 <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visual Demo Section */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#0071e3] opacity-5 blur-[80px] rounded-full"></div>
              <div className="relative bg-[#fbfcfd] border border-gray-200 rounded-[32px] p-4 shadow-2xl">
                 {/* Search Mockup */}
                 <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-4">
                    <div className="flex items-center justify-between mb-6">
                       <div className="h-4 w-32 bg-gray-100 rounded-full"></div>
                       <div className="h-4 w-12 bg-gray-50 rounded-full"></div>
                    </div>
                    {/* AD SPOT */}
                    <div className="bg-blue-50/50 border border-[#0071e3]/20 p-5 rounded-2xl mb-4 relative overflow-hidden">
                       <div className="absolute top-2 right-2 bg-[#0071e3] text-white px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest">Promoted</div>
                       <div className="flex gap-4 items-center">
                         <div className="w-10 h-10 bg-[#0071e3] rounded-lg"></div>
                         <div className="space-y-1.5">
                            <div className="h-3 w-40 bg-[#0071e3]/20 rounded-full"></div>
                            <div className="h-2 w-24 bg-[#0071e3]/10 rounded-full"></div>
                         </div>
                       </div>
                    </div>
                    {/* ORGANIC SPOT */}
                    <div className="bg-gray-50/30 border border-gray-100 p-5 rounded-2xl opacity-40">
                       <div className="flex gap-4 items-center">
                         <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                         <div className="space-y-1.5">
                            <div className="h-3 w-40 bg-gray-200 rounded-full"></div>
                            <div className="h-2 w-24 bg-gray-100 rounded-full"></div>
                         </div>
                       </div>
                    </div>
                 </div>
                 <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-400">
                      Visual Mockup: Search Top-Spot
                    </div>
                 </div>
              </div>
            </div>

            <div>
              <h2 className="text-[36px] font-black tracking-tight text-[#1d1d1f] mb-8">Strategic Visibility <br />without the "Ad" clutter.</h2>
              <div className="space-y-10">
                {[
                  {
                    title: "Native Integration",
                    desc: "Your agency appears as a high-trust partner, not a banner distraction.",
                    icon: <Users className="w-5 h-5 text-[#0071e3]" />
                  },
                  {
                    title: "Verified Badge Sync",
                    desc: "All advertiser spots maintain 'Verified' status, ensuring baseline credibility is never sacrificed.",
                    icon: <ShieldCheck className="w-5 h-5 text-[#0071e3]" />
                  },
                  {
                    title: "Neural Synergy",
                    desc: "Our neural matching layer prioritizes advertised agencies who meet the user's specific technical needs.",
                    icon: <Sparkles className="w-5 h-5 text-[#0071e3]" />
                  }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-[18px] font-black text-[#1d1d1f] mb-1.5">{feature.title}</h4>
                      <p className="text-[14px] text-gray-500 font-medium leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-24 bg-[#1d1d1f] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-1/2 bg-[#0071e3] opacity-10 blur-[150px] -mt-32"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <div>
              <h2 className="text-[44px] font-black tracking-tighter leading-tight mb-8">Let's build your <span className="text-[#0071e3]">Market Presence.</span></h2>
              <p className="text-[18px] text-gray-400 font-medium mb-12 max-w-lg leading-relaxed">
                Fill out the brief below and a Strategic Account Analyst will contact you within 24 hours to discuss category availability and custom pricing models.
              </p>
              
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#0071e3]">
                     <CheckCircle2 className="w-5 h-5" />
                   </div>
                   <span className="text-[14px] font-black">90-Day Guaranteed Lead Pipeline</span>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#0071e3]">
                     <CheckCircle2 className="w-5 h-5" />
                   </div>
                   <span className="text-[14px] font-black">Dedicated Campaign Analyst</span>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#0071e3]">
                     <CheckCircle2 className="w-5 h-5" />
                   </div>
                   <span className="text-[14px] font-black">Bi-Weekly Strategy Reviews</span>
                 </div>
              </div>
            </div>

            <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl relative">
              <div className="absolute top-0 right-0 p-8">
                 <Lock className="w-5 h-5 text-gray-200" />
              </div>
              <h3 className="text-[24px] font-black text-[#1d1d1f] mb-8">Campaign Inquiry</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                    <input type="text" placeholder="Jane Doe" className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Work Email</label>
                    <input type="email" placeholder="jane@agency.ai" className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Monthly Ad Budget (USD)</label>
                  <select className="w-full px-5 py-3.5 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold text-[#1d1d1f] outline-none transition-all appearance-none">
                    <option>$2,500 - $5,000</option>
                    <option>$5,000 - $15,000</option>
                    <option>$15,000 - $50,000</option>
                    <option>$50,000+</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Primary Objective</label>
                  <textarea rows={3} placeholder="Tell us which categories you want to dominate..." className="w-full px-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-medium text-[#1d1d1f] outline-none transition-all resize-none" />
                </div>
                <button className="w-full py-5 bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-2xl font-black text-[16px] shadow-2xl shadow-blue-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group">
                  Submit Campaign Request
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Banner */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <TrendingUp className="w-16 h-16 text-gray-200 mx-auto mb-8" />
          <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight mb-4">Drive Scalable Growth.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-12">
            Our Advertiser program is currently by-application only to ensure we maintain our integrity standards for all CoreIndex users.
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 grayscale opacity-30">
             <span className="font-black text-[20px] tracking-widest uppercase italic">Fortune 500 Network</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">Neural Integrity</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">Enterprise Ready</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdvertisingLanding;
