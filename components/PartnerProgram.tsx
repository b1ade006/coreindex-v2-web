
import React from 'react';
import { 
  Handshake, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Globe, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  TrendingUp, 
  Users,
  Trophy,
  Rocket,
  Code2
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onApply?: () => void;
}

const PartnerProgram: React.FC<Props> = ({ onBack, onApply }) => {
  const partnerTypes = [
    {
      title: "Solution Partners",
      desc: "Tier-1 AI agencies and consultancies that implement production-grade neural architectures.",
      icon: <Users className="w-6 h-6 text-[#0071e3]" />,
      benefits: ["Priority Referrals", "Co-marketing Assets", "RFP Direct Access"]
    },
    {
      title: "Technology Partners",
      desc: "Infrastructure, SaaS, and model providers building the foundation of the AI stack.",
      icon: <Layers className="w-6 h-6 text-[#0071e3]" />,
      benefits: ["Native API Integration", "Sandbox Priority", "Developer Spotlight"]
    },
    {
      title: "Strategic Partners",
      desc: "VC firms, accelerators, and enterprise innovation labs shaping the AI landscape.",
      icon: <Target className="w-6 h-6 text-[#0071e3]" />,
      benefits: ["Market Sentiment Data", "Deal-flow Insights", "Index Sponsorship"]
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-24">
      {/* Dynamic Hero Section */}
      <section className="bg-[#0f172a] text-white pt-12 pb-24 lg:pb-32 relative overflow-hidden">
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
                <Handshake className="w-3.5 h-3.5 text-[#0071e3]" />
                Building the Global AI Engine
              </div>
              <h1 className="text-[54px] lg:text-[84px] font-black tracking-tighter leading-[0.95] mb-8">
                The <span className="text-[#0071e3]">CoreIndex</span> <br />Partner Program.
              </h1>
              <p className="text-[22px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                Join a selected network of innovators. We provide the data, visibility, and enterprise connections to scale your impact on the AI market.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onApply}
                  className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-5 rounded-[20px] font-black text-[16px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95 flex items-center justify-center gap-2 group"
                >
                  Apply for Partnership
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-[20px] font-black text-[16px] transition-all hover:bg-white/10">
                  View Case Studies
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative hidden lg:block">
               <div className="relative bg-white/5 border border-white/10 rounded-[48px] p-12 backdrop-blur-2xl overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-20 blur-[60px] rounded-full"></div>
                  <div className="space-y-10 relative z-10">
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-[#0071e3] rounded-[22px] flex items-center justify-center shadow-xl shadow-blue-500/20 animate-shine overflow-hidden">
                           <ShieldCheck className="w-8 h-8 text-white" />
                        </div>
                        <div>
                           <div className="text-[20px] font-black tracking-tight">Vetted Status</div>
                           <div className="text-[14px] text-gray-400 font-medium">Earn the seal of enterprise trust.</div>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/10 rounded-[22px] flex items-center justify-center text-[#0071e3]">
                           <TrendingUp className="w-8 h-8" />
                        </div>
                        <div>
                           <div className="text-[20px] font-black tracking-tight">Market Growth</div>
                           <div className="text-[14px] text-gray-400 font-medium">3x average conversion on referrals.</div>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/10 rounded-[22px] flex items-center justify-center text-[#0071e3]">
                           <Globe className="w-8 h-8" />
                        </div>
                        <div>
                           <div className="text-[20px] font-black tracking-tight">Global Reach</div>
                           <div className="text-[14px] text-gray-400 font-medium">Access 250k+ monthly active buyers.</div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Tiers Grid */}
      <section className="py-24 max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-4">Ways to <span className="text-[#0071e3]">Partner.</span></h2>
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Whether you build models, implement solutions, or invest in the future, we have a tier designed for your growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partnerTypes.map((tier, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[40px] p-10 hover:shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="w-16 h-16 rounded-[24px] bg-blue-50 flex items-center justify-center text-[#0071e3] mb-10 group-hover:bg-[#0071e3] group-hover:text-white transition-all duration-500">
                {tier.icon}
              </div>
              <h3 className="text-[24px] font-black text-[#1d1d1f] mb-4">{tier.title}</h3>
              <p className="text-[16px] text-gray-500 font-medium leading-relaxed mb-10 flex-grow">
                {tier.desc}
              </p>
              <div className="space-y-4 pt-10 border-t border-gray-50">
                 {tier.benefits.map((benefit, bIdx) => (
                   <div key={bIdx} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="text-[14px] font-bold text-[#1d1d1f]">{benefit}</span>
                   </div>
                 ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Narrative Section: Ecosystem Value */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#0071e3] opacity-5 blur-[80px] rounded-full"></div>
              <div className="relative bg-[#f8f9fa] border border-gray-200 rounded-[60px] p-12 shadow-2xl">
                 <div className="flex flex-col gap-10">
                    <div className="p-8 bg-white rounded-[32px] shadow-sm border border-gray-100">
                       <div className="flex items-center gap-4 mb-4">
                          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]"><Rocket className="w-5 h-5" /></div>
                          <h4 className="font-black text-[18px]">Onboarding Flow</h4>
                       </div>
                       <div className="space-y-6">
                          {['Application Audit', 'Technical Vetting', 'Node Sync', 'Network Activation'].map((step, i) => (
                            <div key={i} className="flex items-center gap-4">
                               <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[10px] font-black text-[#0071e3]">{i+1}</div>
                               <span className="text-[14px] font-bold text-gray-700">{step}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                    <div className="flex items-center justify-center">
                       <div className="text-center px-10">
                          <div className="text-[42px] font-black text-[#1d1d1f]">15min</div>
                          <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Avg. Application Review</div>
                       </div>
                       <div className="w-px h-16 bg-gray-200"></div>
                       <div className="text-center px-10">
                          <div className="text-[42px] font-black text-[#0071e3]">100%</div>
                          <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Secure Data Pipeline</div>
                       </div>
                    </div>
                 </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-[42px] font-black tracking-tighter text-[#1d1d1f] leading-tight">Scale your <span className="text-[#0071e3]">market influence.</span></h2>
              <p className="text-[18px] text-gray-600 leading-relaxed font-medium">
                We believe in a connected AI future. Our partner program is more than a directory listing; it's a collaborative engine designed to surface the best engineering and technology to the world's most innovative enterprises.
              </p>
              <ul className="space-y-6">
                 <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[#0071e3] shrink-0 mt-1"><Zap className="w-3.5 h-3.5 fill-current" /></div>
                    <p className="text-[16px] text-gray-500 font-medium">Access the <span className="text-[#1d1d1f] font-bold">Neural Matching Engine</span> to receive high-intent project leads matched to your specific expertise.</p>
                 </li>
                 <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[#0071e3] shrink-0 mt-1"><Zap className="w-3.5 h-3.5 fill-current" /></div>
                    <p className="text-[16px] text-gray-500 font-medium">Leverage our <span className="text-[#1d1d1f] font-bold">Verified Trust Protocol</span> to instantly differentiate your brand in a crowded market.</p>
                 </li>
                 <li className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-[#0071e3] shrink-0 mt-1"><Zap className="w-3.5 h-3.5 fill-current" /></div>
                    <p className="text-[16px] text-gray-500 font-medium">Participate in <span className="text-[#1d1d1f] font-bold">Global AI Index Awards</span> and gain industry-wide recognition for technical excellence.</p>
                 </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof/Referral Bar */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <Trophy className="w-16 h-16 text-amber-400 mx-auto mb-8 animate-float" />
          <h2 className="text-[36px] font-black text-[#1d1d1f] tracking-tight mb-4">Recognizing the Elite.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-12">
            "CoreIndex is the primary source of truth for our internal innovation lab when selecting new vendors."
          </p>
          <div className="flex items-center justify-center gap-4">
             <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold">JD</div>
             <div className="text-left">
                <div className="text-[14px] font-black text-[#1d1d1f]">John Doe</div>
                <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Head of AI, Global Pharma</div>
             </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Card */}
      <section className="max-w-[1200px] mx-auto px-6">
         <div className="bg-[#1d1d1f] rounded-[60px] p-12 md:p-24 relative overflow-hidden text-center shadow-2xl">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
            <div className="relative z-10">
               <div className="w-20 h-20 bg-[#0071e3] rounded-[30px] flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-blue-500/20">
                  <Handshake className="w-10 h-10 text-white" />
               </div>
               <h2 className="text-[44px] md:text-[60px] font-black text-white tracking-tighter leading-[1.1] mb-8">
                  Let's shape the <br /><span className="text-[#0071e3]">Future of AI together.</span>
               </h2>
               <p className="text-[20px] text-gray-400 font-medium mb-12 max-w-2xl mx-auto">
                  Applications for the 2025 Partner Cohort are now open. Secure your node in the global intelligence network.
               </p>
               <button 
                onClick={onApply}
                className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-12 py-5 rounded-[24px] font-black text-[18px] shadow-2xl shadow-blue-500/30 transition-all active:scale-95"
               >
                  Start Your Application
               </button>
            </div>
         </div>
      </section>
    </div>
  );
};

// Internal icon proxy for consistency
const Target = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
  </svg>
);

export default PartnerProgram;
