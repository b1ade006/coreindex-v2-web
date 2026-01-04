
import React, { useState } from 'react';
import { 
  Mail, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  Target, 
  ShieldCheck, 
  ArrowRight, 
  FileText, 
  TrendingUp, 
  Users,
  BarChart3,
  Clock
} from 'lucide-react';

interface Props {
  onBack: () => void;
}

const NewsletterLanding: React.FC<Props> = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubscribed(true);
    }, 1200);
  };

  const benefits = [
    {
      title: "Vetted Agency Spotlights",
      desc: "Get deep-dives into 2 elite agencies every week, including audited technical debt reports.",
      icon: <ShieldCheck className="w-6 h-6 text-[#0071e3]" />
    },
    {
      title: "Pricing Benchmarks",
      desc: "Stay updated on hourly rates and project minimums across different AI sectors.",
      icon: <BarChart3 className="w-6 h-6 text-[#0071e3]" />
    },
    {
      title: "Market Shift Alerts",
      desc: "Be the first to know when high-demand sectors (like Agentic Workflows) see new leaders.",
      icon: <TrendingUp className="w-6 h-6 text-[#0071e3]" />
    },
    {
      title: "RFP Templates",
      desc: "Exclusive access to project brief templates used by Fortune 500 innovation leads.",
      icon: <FileText className="w-6 h-6 text-[#0071e3]" />
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-24">
      {/* Dark Hero Section */}
      <section className="bg-[#1d1d1f] text-white pt-12 pb-24 lg:pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 opacity-5 blur-[80px] rounded-full -ml-32 -mb-32"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-black text-gray-400 uppercase tracking-widest hover:text-white transition-colors mb-16"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-white/5 shadow-xl">
                <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
                Join 25,000+ AI Decision Makers
              </div>
              <h1 className="text-[54px] lg:text-[84px] font-black tracking-tighter leading-[0.95] mb-8">
                The <span className="text-[#0071e3]">Intelligence</span> <br />Report.
              </h1>
              <p className="text-[22px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                A weekly 5-minute brief on the elite AI vendor landscape. No fluff. Just audited data, pricing shifts, and vetted partners.
              </p>

              {!isSubscribed ? (
                <form onSubmit={handleSubscribe} className="max-w-md">
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-[#0071e3] transition-colors" />
                    <input 
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work Email"
                      className="w-full pl-13 pr-40 py-5 bg-white/5 border border-white/10 focus:border-[#0071e3] focus:bg-white/10 rounded-2xl text-[16px] font-semibold outline-none transition-all placeholder:text-gray-500"
                    />
                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="absolute right-2 top-2 bottom-2 bg-[#0071e3] hover:bg-[#0077ed] text-white px-8 rounded-xl font-black text-[14px] shadow-xl transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                      {isLoading ? <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : 'Subscribe'}
                      {!isLoading && <ArrowRight className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="mt-4 text-[11px] text-gray-500 font-bold uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Zero Spam. One click unsubscribe.
                  </p>
                </form>
              ) : (
                <div className="bg-green-500/10 border border-green-500/20 p-8 rounded-3xl inline-flex flex-col items-start gap-4 animate-in zoom-in-95 duration-500">
                  <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20">
                    <CheckCircle2 className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-black text-white mb-1">Welcome to the Network.</h3>
                    <p className="text-[14px] text-green-500/80 font-medium">Check your inbox for Issue #42: The RAG Renaissance.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Newsletter Preview Card */}
            <div className="lg:col-span-5 relative group hidden lg:block">
              <div className="absolute -inset-4 bg-[#0071e3]/20 blur-[60px] rounded-full opacity-50"></div>
              <div className="relative bg-white text-[#1d1d1f] rounded-[40px] p-8 shadow-2xl transform rotate-2 group-hover:rotate-0 transition-transform duration-1000">
                <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#1d1d1f] rounded-lg flex items-center justify-center text-white text-[10px] font-black">CI</div>
                    <span className="text-[12px] font-black tracking-tight uppercase">Issue #42</span>
                  </div>
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Oct 24, 2025</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-[20px] font-black tracking-tight mb-2">The Sovereign Cloud Shift.</h4>
                    <p className="text-[13px] text-gray-500 font-medium leading-relaxed">
                      This week, we audit 3 agencies specializing in air-gapped LLM deployments for European fintech giants...
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                       <Zap className="w-4 h-4 text-[#0071e3]" />
                       <span className="text-[11px] font-black uppercase tracking-widest text-[#0071e3]">Market Pulse</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-[13px] font-bold text-gray-600">RAG Hourly Rates</span>
                       <span className="text-[14px] font-black text-green-600">+$12.50 YoY</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                      <img src="https://picsum.photos/seed/n/100/100" className="w-full h-full object-cover" alt="Editor" />
                    </div>
                    <div>
                      <div className="text-[13px] font-black text-[#1d1d1f]">Sarah Chen</div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Editor-in-Chief</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <p className="text-[12px] font-black text-gray-400 uppercase tracking-[0.2em] mb-8">Trusted by technical leads from</p>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale scale-90">
             <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" className="h-6" alt="Meta" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-6" alt="Google" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg" className="h-6" alt="OpenAI" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/X_logo_2023.svg" className="h-5" alt="X" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" className="h-6" alt="Netflix" />
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-4">Signal, <span className="text-[#0071e3]">Not Noise.</span></h2>
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Stop digging through generic blogs. Our team of technical analysts audits the market daily so you don't have to.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[32px] p-8 hover:shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0071e3] mb-8 group-hover:bg-[#0071e3] group-hover:text-white transition-all duration-500 shadow-sm">
                {benefit.icon}
              </div>
              <h3 className="text-[20px] font-black text-[#1d1d1f] mb-4">{benefit.title}</h3>
              <p className="text-[14px] text-gray-500 font-medium leading-relaxed">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Narrative Section: What to expect */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-[36px] font-black text-[#1d1d1f] tracking-tight">The 5-Minute Technical Edge.</h2>
                <p className="text-[18px] text-gray-600 leading-relaxed font-medium">
                  In the time it takes to drink your morning coffee, you'll be briefed on the agencies actually delivering results, model performance breakthroughs, and market rate fluctuations.
                </p>
              </div>

              <div className="space-y-8">
                 <div className="flex gap-6">
                   <div className="shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#0071e3]">
                      <Clock className="w-5 h-5" />
                   </div>
                   <div>
                     <h4 className="text-[16px] font-black text-[#1d1d1f]">Every Thursday Morning</h4>
                     <p className="text-[14px] text-gray-500 font-medium">Timed to hit your inbox right before your technical standup.</p>
                   </div>
                 </div>
                 <div className="flex gap-6">
                   <div className="shrink-0 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#0071e3]">
                      <Users className="w-5 h-5" />
                   </div>
                   <div>
                     <h4 className="text-[16px] font-black text-[#1d1d1f]">Community of Experts</h4>
                     <p className="text-[14px] text-gray-500 font-medium">Join a list that includes CTOs from the Fortune 500 and leading AI startups.</p>
                   </div>
                 </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-[#0071e3] opacity-5 blur-[80px] rounded-full"></div>
              <div className="bg-[#fbfcfd] border border-gray-200 rounded-[48px] p-12 shadow-2xl relative overflow-hidden">
                 <div className="text-[12px] font-black text-gray-400 uppercase tracking-widest mb-6">Inside the next issue:</div>
                 <div className="space-y-10">
                    <div className="flex items-start gap-6">
                       <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 font-black shadow-sm shrink-0 border border-gray-100">01</div>
                       <div>
                          <h4 className="text-[18px] font-black text-[#1d1d1f]">The RAG Efficiency Audit</h4>
                          <p className="text-[14px] text-gray-500 font-medium leading-relaxed">Comparison of retrieval latency across Pinecone, Milvus, and Weaviate.</p>
                       </div>
                    </div>
                    <div className="flex items-start gap-6">
                       <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-900 font-black shadow-sm shrink-0 border border-gray-100">02</div>
                       <div>
                          <h4 className="text-[18px] font-black text-[#1d1d1f]">Provider Deep Dive: Lumina AI</h4>
                          <p className="text-[14px] text-gray-500 font-medium leading-relaxed">How they delivered a 300% efficiency gain for UnitedHealth.</p>
                       </div>
                    </div>
                 </div>
                 <div className="mt-12 p-6 bg-blue-50 border border-blue-100 rounded-3xl flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#0071e3]">Coming Oct 24th</span>
                    <Target className="w-5 h-5 text-[#0071e3]" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 text-center relative overflow-hidden">
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <div className="w-20 h-20 bg-[#1d1d1f] rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-gray-200 animate-float">
             <Mail className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-[42px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Master the AI market.</h2>
          <p className="text-[20px] text-gray-500 font-medium mb-12">
            The Intelligence Report is free to join and takes 5 minutes to read. Your competitive advantage is one subscription away.
          </p>
          {!isSubscribed && (
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <input 
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-grow px-8 py-5 bg-white border border-gray-200 rounded-2xl text-[16px] font-semibold outline-none focus:border-[#0071e3] transition-all shadow-sm"
              />
              <button 
                type="submit"
                disabled={isLoading}
                className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-5 rounded-2xl font-black text-[16px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-70"
              >
                Join Now
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default NewsletterLanding;
