
import React from 'react';
import { 
  ShieldCheck, 
  BarChart3, 
  Users, 
  CheckCircle2, 
  Search, 
  Zap, 
  Award, 
  Microscope, 
  ChevronRight,
  Star,
  Shield,
  Target,
  Trophy,
  ArrowRight,
  // Added TrendingUp to solve error on line 202
  TrendingUp
} from 'lucide-react';

interface Props {
  onBack: () => void;
}

const Methodology: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-[#fcfcfd] border-b border-gray-100 py-4">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-wider">
            <button onClick={onBack} className="hover:text-[#0071e3]">Home</button> 
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0071e3]">Our Methodology</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-20 pb-24 border-b border-gray-50">
        <div className="max-w-[1000px] mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[11px] font-black uppercase tracking-widest mb-8">
            <ShieldCheck className="w-3.5 h-3.5" />
            Vetting Excellence
          </div>
          <h1 className="text-[48px] lg:text-[64px] font-extrabold tracking-tighter text-[#1d1d1f] leading-[1.1] mb-8">
            The CoreIndex <br /><span className="text-[#0071e3]">Verification Engine.</span>
          </h1>
          <p className="text-[20px] text-gray-500 font-medium leading-relaxed max-w-3xl mx-auto">
            We don't just list agencies; we audit them. Our data-driven methodology ensures enterprise buyers connect with partners who possess genuine technical depth and proven delivery capabilities.
          </p>
        </div>
      </section>

      {/* 4 Pillars of Vetting */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-[32px] font-black tracking-tight text-[#1d1d1f] mb-6">Our 4-Pillar <br />Vetting Protocol</h2>
              <p className="text-gray-500 text-[16px] font-medium mb-10 leading-relaxed">
                Every provider on CoreIndex goes through a rigorous onboarding cycle. Those who fail to meet our minimum technical or ethical standards are excluded from the directory.
              </p>
              
              <div className="space-y-8">
                {[
                  {
                    icon: <Users className="w-6 h-6 text-[#0071e3]" />,
                    title: "Verified Client Reviews",
                    desc: "We perform direct interviews with previous clients to verify project scope, budget accuracy, and technical results."
                  },
                  {
                    icon: <Microscope className="w-6 h-6 text-[#0071e3]" />,
                    title: "Technical Debt Audit",
                    desc: "Our engineers review case studies and architecture diagrams to ensure scalability and modern AI practices."
                  },
                  {
                    icon: <Search className="w-6 h-6 text-[#0071e3]" />,
                    title: "Market Presence & Stability",
                    desc: "We analyze financial stability, employee retention, and industry focus to ensure long-term partnership viability."
                  },
                  {
                    icon: <CheckCircle2 className="w-6 h-6 text-[#0071e3]" />,
                    title: "Compliance & Security",
                    desc: "Agencies are vetted for GDPR, SOC2, and HIPAA compliance readiness, critical for enterprise-scale AI."
                  }
                ].map((pillar, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="shrink-0 w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <div>
                      <h3 className="text-[18px] font-black text-[#1d1d1f] mb-1">{pillar.title}</h3>
                      <p className="text-[14px] text-gray-500 leading-relaxed font-medium">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-[#f5f5f7] rounded-[40px] p-12 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071e3] opacity-5 blur-[80px] rounded-full -mr-32 -mt-32"></div>
               <h3 className="text-[20px] font-black text-[#1d1d1f] mb-8">The Ranking Algorithm</h3>
               <div className="space-y-6">
                 {[
                   { label: "Client Satisfaction", weight: "40%", color: "bg-[#0071e3]" },
                   { label: "Market Presence", weight: "25%", color: "bg-[#1d1d1f]" },
                   { label: "Technical Capabilities", weight: "20%", color: "bg-[#0071e3]" },
                   { label: "Research/Awards", weight: "15%", color: "bg-[#1d1d1f]" }
                 ].map((stat, i) => (
                   <div key={i}>
                     <div className="flex justify-between items-end mb-2">
                       <span className="text-[13px] font-bold text-gray-600">{stat.label}</span>
                       <span className="text-[15px] font-black text-[#1d1d1f]">{stat.weight}</span>
                     </div>
                     <div className="w-full h-3 bg-white rounded-full overflow-hidden shadow-inner">
                       <div className={`h-full ${stat.color} transition-all duration-1000`} style={{ width: stat.weight }}></div>
                     </div>
                   </div>
                 ))}
               </div>
               <div className="mt-12 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                 <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest mb-2">Dynamic Equilibrium</p>
                 <p className="text-[13px] text-gray-600 font-medium leading-relaxed">
                   Our rankings are updated in real-time. A provider's position is a living metric that responds to new reviews and updated technical achievements.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: The Verified Badge Marketing Section */}
      <section className="py-24 bg-[#fbfcfd] border-y border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Badge Visual Column */}
            <div className="lg:col-span-5">
              <div className="relative group">
                {/* Background Ambience */}
                <div className="absolute inset-0 bg-[#0071e3] opacity-10 blur-[100px] rounded-full scale-110 group-hover:scale-125 transition-transform duration-700"></div>
                
                {/* The "Physical" Badge Mockup */}
                <div className="relative bg-white border border-gray-100 rounded-[60px] p-12 shadow-[0_40px_100px_-20px_rgba(0,113,227,0.15)] flex flex-col items-center text-center overflow-hidden animate-float">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
                  
                  <div className="w-32 h-32 bg-[#0071e3] rounded-[40px] flex items-center justify-center shadow-2xl shadow-blue-500/40 mb-10 relative overflow-hidden animate-shine">
                    <ShieldCheck className="w-16 h-16 text-white relative z-10" />
                  </div>

                  <h3 className="text-[28px] font-black text-[#1d1d1f] tracking-tight mb-2">Verified Partner</h3>
                  <p className="text-[13px] font-black text-[#0071e3] uppercase tracking-[0.2em] mb-8">Official Trust Seal</p>
                  
                  <div className="w-full space-y-4 text-left">
                    {[
                      "Technical Debt Audit: PASSED",
                      "Client Reference: VERIFIED",
                      "Compliance Check: VALID",
                      "Operational Stability: CONFIRMED"
                    ].map((status, i) => (
                      <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        <span className="text-[12px] font-bold text-gray-400 font-mono uppercase">{status}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 pt-8 border-t border-gray-100 w-full">
                     <p className="text-[11px] text-gray-400 font-medium leading-relaxed italic">
                       "The Verified Badge is the industry's most rigorous seal of engineering excellence."
                     </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm border border-amber-100">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  The Gold Standard
                </div>
                <h2 className="text-[42px] lg:text-[52px] font-black text-[#1d1d1f] tracking-tighter leading-[1.1]">
                  A Badge Earned, <br /><span className="text-[#0071e3]">Not Just Purchased.</span>
                </h2>
                <p className="text-[18px] text-gray-500 font-medium leading-relaxed max-w-xl">
                  Unlike typical directories that sell placement, the CoreIndex Verified Badge is a dynamic trust certificate that requires ongoing technical validation and production audits.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#0071e3]">
                    <Target className="w-5 h-5" />
                  </div>
                  <h4 className="text-[18px] font-black text-[#1d1d1f]">For Buyers</h4>
                  <p className="text-[14px] text-gray-500 font-medium leading-relaxed">
                    Identify agencies with audited security protocols and verified technical depth. Lower your risk profile when selecting complex AI implementation partners.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h4 className="text-[18px] font-black text-[#1d1d1f]">For Providers</h4>
                  <p className="text-[14px] text-gray-500 font-medium leading-relaxed">
                    Verified agencies receive 400% more profile views and 3.5x higher direct inquiry volume. Join the top 5% of elite technical agencies worldwide.
                  </p>
                </div>
              </div>

              <div className="pt-8 flex flex-wrap gap-4">
                 <button className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-2xl shadow-gray-200 transition-all flex items-center gap-2 group">
                   Audit Verification Process
                   <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </button>
                 <button className="bg-white border border-gray-200 hover:border-[#0071e3] hover:text-[#0071e3] text-[#1d1d1f] px-10 py-4 rounded-2xl font-black text-[15px] transition-all">
                   Download Trust Report
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Review Verification Process */}
      <section className="py-24 bg-[#1d1d1f] text-white overflow-hidden relative">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#0071e3] opacity-10 blur-[150px] -mb-32"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-[36px] font-black tracking-tight mb-4">Zero-Tolerance Review Integrity</h2>
            <p className="text-gray-400 text-[18px] font-medium max-w-2xl mx-auto">Unlike other directories, we don't allow "anonymous" or "unverified" reviews. Every star is earned through data.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Zap className="w-8 h-8 text-[#0071e3]" />,
                title: "Neural Fraud Detection",
                desc: "Our AI systems analyze review metadata to flag suspicious patterns, bot behavior, or competitor manipulation."
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-[#0071e3]" />,
                title: "Mandatory Proof of Work",
                desc: "Reviewers must provide non-NDA project identifiers or contract confirmations before a review is processed."
              },
              {
                icon: <Award className="w-8 h-8 text-[#0071e3]" />,
                title: "Manual Quality Check",
                desc: "A human analyst reviews every submission above a certain 'Impact Score' to ensure nuance and qualitative depth."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-[20px] font-black mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-medium text-[15px]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white text-center">
        <div className="max-w-[700px] mx-auto px-6">
          <h2 className="text-[36px] font-black tracking-tight mb-6">Built for the Enterprise.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-12 leading-relaxed">
            CoreIndex.AI serves as the primary intelligence layer for Global 2000 companies selecting their next AI implementation partner.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={onBack} className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-4 rounded-full font-black text-[16px] transition-all">
              Start Searching
            </button>
            <button className="bg-white border border-gray-200 hover:border-[#0071e3] hover:text-[#0071e3] text-[#1d1d1f] px-10 py-4 rounded-full font-black text-[16px] transition-all">
              Download Full Report
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Methodology;
