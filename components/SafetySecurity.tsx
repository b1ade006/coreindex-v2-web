import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  ShieldAlert, 
  Database, 
  CheckCircle2, 
  ArrowLeft, 
  Fingerprint, 
  Globe, 
  Zap, 
  Search, 
  Activity, 
  Shield, 
  Award,
  ChevronRight,
  ArrowRight,
  Server,
  Cloud,
  // Fix: Added missing Target icon import
  Target
} from 'lucide-react';

interface Props {
  onBack: () => void;
}

const SafetySecurity: React.FC<Props> = ({ onBack }) => {
  const securityPillars = [
    {
      title: "Data Sovereignty",
      desc: "Our zero-knowledge matching protocol ensures your internal project requirements never leave our encrypted administrative vault.",
      icon: <Lock className="w-6 h-6 text-[#0071e3]" />,
      tags: ["AES-256", "TLS 1.3"]
    },
    {
      title: "Technical Audits",
      desc: "Verified partners undergo rigorous code quality and infrastructure security reviews performed by our internal engineering team.",
      icon: <Server className="w-6 h-6 text-[#0071e3]" />,
      tags: ["Code Scan", "SOC2 Readiness"]
    },
    {
      title: "Neural Fraud Detection",
      desc: "Our platform employs AI to analyze review metadata, flagging suspicious patterns and bot behavior to ensure 100% review integrity.",
      icon: <Fingerprint className="w-6 h-6 text-[#0071e3]" />,
      tags: ["Sybil Protection", "ML Moderation"]
    },
    {
      title: "Identity Protection",
      desc: "Buyers have granular control over their professional visibility. Choose what data you share with agencies during the matching process.",
      icon: <Eye className="w-6 h-6 text-[#0071e3]" />,
      tags: ["Granular ACL", "Privacy First"]
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-24">
      {/* Immersive Hero */}
      <section className="bg-[#0f172a] text-white pt-12 pb-24 lg:pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 opacity-5 blur-[80px] rounded-full -ml-32 -mb-32"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-black text-gray-400 uppercase tracking-widest hover:text-white transition-colors mb-16"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </button>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-white/5 shadow-xl">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0071e3]" />
                Technical Trust & Integrity
              </div>
              <h1 className="text-[54px] lg:text-[84px] font-black tracking-tighter leading-[0.95] mb-8">
                The Security Standard <br /><span className="text-[#0071e3]">for AI Selection.</span>
              </h1>
              <p className="text-[22px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                Hiring an AI partner requires deep trust in data privacy and engineering quality. We've built the industry's most rigorous vetting and protection layers.
              </p>
              
              <div className="flex flex-wrap gap-8 pt-10 border-t border-white/10">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0071e3]/20 flex items-center justify-center text-[#0071e3]">
                       <Lock className="w-5 h-5" />
                    </div>
                    <div>
                       <div className="text-[18px] font-black">100%</div>
                       <div className="text-[10px] font-bold text-gray-500 uppercase">Encrypted Inquiries</div>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-500">
                       <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                       <div className="text-[18px] font-black">Verified</div>
                       <div className="text-[10px] font-bold text-gray-500 uppercase">Identity Network</div>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-500">
                       <Activity className="w-5 h-5" />
                    </div>
                    <div>
                       <div className="text-[18px] font-black">Active</div>
                       <div className="text-[10px] font-bold text-gray-500 uppercase">Fraud Prevention</div>
                    </div>
                 </div>
              </div>
            </div>

            <div className="lg:col-span-4 relative hidden lg:block">
               <div className="relative bg-white/5 border border-white/10 rounded-[48px] p-12 backdrop-blur-2xl overflow-hidden group shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-20 blur-[60px] rounded-full"></div>
                  <div className="space-y-10 relative z-10">
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-[#0071e3] rounded-[22px] flex items-center justify-center shadow-xl shadow-blue-500/20 animate-shine overflow-hidden">
                           <Shield className="w-8 h-8 text-white" />
                        </div>
                        <div>
                           <div className="text-[20px] font-black tracking-tight">Trust Protocol</div>
                           <div className="text-[14px] text-gray-400 font-medium">Standardized technical audits.</div>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/10 rounded-[22px] flex items-center justify-center text-[#0071e3]">
                           <Database className="w-8 h-8" />
                        </div>
                        <div>
                           <div className="text-[20px] font-black tracking-tight">Vetted Infra</div>
                           <div className="text-[14px] text-gray-400 font-medium">Security-first architecture checks.</div>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/10 rounded-[22px] flex items-center justify-center text-[#0071e3]">
                           <Globe className="w-8 h-8" />
                        </div>
                        <div>
                           <div className="text-[20px] font-black tracking-tight">GDPR & SOC2</div>
                           <div className="text-[14px] text-gray-400 font-medium">Enterprise compliance focus.</div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Security Pillars Grid */}
      <section className="py-24 max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-4">The Four Pillars of <span className="text-[#0071e3]">Integrity.</span></h2>
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Our platform is built on a zero-trust model. We assume no vendor claim is true until our engineering and analyst teams verify it with technical evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {securityPillars.map((pillar, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[40px] p-10 hover:shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="w-16 h-16 rounded-[24px] bg-blue-50 flex items-center justify-center text-[#0071e3] mb-10 group-hover:bg-[#0071e3] group-hover:text-white transition-all duration-500 shadow-sm">
                {pillar.icon}
              </div>
              <h3 className="text-[24px] font-black text-[#1d1d1f] mb-4">{pillar.title}</h3>
              <p className="text-[16px] text-gray-500 font-medium leading-relaxed mb-10 flex-grow">
                {pillar.desc}
              </p>
              <div className="flex flex-wrap gap-2 pt-10 border-t border-gray-50">
                 {pillar.tags.map((tag, tIdx) => (
                   <span key={tIdx} className="px-3 py-1 bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest rounded-lg">{tag}</span>
                 ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12-Point Technical Audit Visualization */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#0071e3] opacity-5 blur-[80px] rounded-full"></div>
              <div className="relative bg-[#f8f9fa] border border-gray-200 rounded-[60px] p-8 md:p-16 shadow-2xl overflow-hidden">
                 <div className="absolute top-0 right-0 p-8">
                    <ShieldCheck className="w-12 h-12 text-[#0071e3] opacity-20" />
                 </div>
                 <h3 className="text-[28px] font-black text-[#1d1d1f] mb-10 leading-tight">12-Point Technical <br />Vetting Checklist</h3>
                 <div className="space-y-6">
                    {[
                      { label: "Identity & DNS Validation", status: true },
                      { label: "Executive Leadership Interview", status: true },
                      { label: "Technical Debt Review", status: true },
                      { label: "GitHub Engineering Audit", status: true },
                      { label: "SOC2/ISO Compliance Scan", status: true },
                      { label: "Client Reference Phoning", status: true },
                      { label: "Financial Stability Check", status: "pending" }
                    ].map((step, i) => (
                      <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${step.status === true ? 'bg-white border-gray-100 shadow-sm' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
                         <span className="text-[14px] font-bold text-gray-700">{step.label}</span>
                         {step.status === true ? (
                           <CheckCircle2 className="w-5 h-5 text-green-500" />
                         ) : (
                           <div className="w-5 h-5 rounded-full border-2 border-gray-200 animate-pulse"></div>
                         )}
                      </div>
                    ))}
                 </div>
                 <div className="mt-12 flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4 text-[#0071e3] animate-pulse" />
                    <span className="text-[11px] font-black text-[#0071e3] uppercase tracking-widest">Real-time Node Verification active</span>
                 </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-[42px] font-black tracking-tighter text-[#1d1d1f] leading-tight">Verification is a <span className="text-[#0071e3]">Technical Audit.</span></h2>
              <p className="text-[18px] text-gray-600 leading-relaxed font-medium">
                Unlike traditional B2B directories that rely on self-reported data, CoreIndex performs deep-dives into a provider's production history.
              </p>
              <p className="text-[18px] text-gray-600 leading-relaxed font-medium">
                Our analysts don't just read case studies—they review the underlying architecture and verify the ROI with direct stakeholder interviews.
              </p>
              <div className="pt-8 flex flex-wrap gap-4">
                 <button className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-2xl transition-all flex items-center gap-2 group">
                   Read Vetting Whitepaper
                   <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Vulnerability Disclosure Section */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="bg-[#1d1d1f] rounded-[60px] p-12 md:p-20 relative overflow-hidden text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-start">
             <div>
                <div className="w-16 h-16 bg-[#0071e3] rounded-[24px] flex items-center justify-center mb-8 shadow-xl">
                   <ShieldAlert className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-[36px] font-black tracking-tight mb-6">Security Researchers</h2>
                <p className="text-[18px] text-gray-400 font-medium leading-relaxed mb-10">
                  We maintain a bug bounty program and welcome responsible disclosure from the community. If you've identified a vulnerability within our platform, we want to hear from you.
                </p>
                <button className="bg-white text-[#1d1d1f] px-10 py-4 rounded-2xl font-black text-[15px] hover:bg-gray-100 transition-all shadow-xl active:scale-95">
                   Report a Vulnerability
                </button>
             </div>
             
             <div className="space-y-10">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
                   <h4 className="text-[18px] font-black mb-4 flex items-center gap-3 text-blue-400">
                      <Zap className="w-5 h-5 fill-current" />
                      Platform Hardening
                   </h4>
                   <p className="text-[14px] text-gray-400 font-medium leading-relaxed">
                      Our frontend and neural selection services are audited quarterly by third-party security firms. We maintain an A+ rating on global security benchmarks.
                   </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
                   <h4 className="text-[18px] font-black mb-4 flex items-center gap-3 text-blue-400">
                      <Target className="w-5 h-5" />
                      Fraud Counter-Measures
                   </h4>
                   <p className="text-[14px] text-gray-400 font-medium leading-relaxed">
                      CoreIndex uses specialized ML models to monitor user behavior and review submissions. Fake accounts and bot-driven engagement are automatically purged hourly.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance Bar */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <Globe className="w-16 h-16 text-gray-200 mx-auto mb-8 animate-float" />
          <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight mb-4">Adhering to Global Standards.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-12">
            We operate under strict compliance frameworks to ensure the safety of enterprise data across all jurisdictions.
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 grayscale opacity-30">
             <span className="font-black text-[20px] tracking-widest uppercase italic">ISO 27001</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">GDPR</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">SOC2 Type II</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">HIPAA</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white relative overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 opacity-20 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl border border-blue-100">
             <ShieldCheck className="w-10 h-10 text-[#0071e3]" />
          </div>
          <h2 className="text-[44px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Trust is our product.</h2>
          <p className="text-[20px] text-gray-500 font-medium mb-12">
            Experience the directory where technical depth and integrity are the only metrics that matter.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
              onClick={onBack}
              className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-12 py-5 rounded-[24px] font-black text-[17px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95"
             >
                Explore Vetted Partners
             </button>
             <button 
              onClick={onBack}
              className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-12 py-5 rounded-[24px] font-black text-[17px] transition-all"
             >
                Learn More
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SafetySecurity;