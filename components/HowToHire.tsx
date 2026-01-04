
import React from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  ChevronRight, 
  Search, 
  ShieldCheck, 
  Target, 
  Zap, 
  Users, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  MessageSquare, 
  Layers, 
  FileText, 
  Award,
  Globe,
  Lock,
  Activity,
  UserCheck
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onNeuralMatching?: () => void;
}

const HowToHire: React.FC<Props> = ({ onBack, onNeuralMatching }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80';
  };

  const steps = [
    {
      id: '01',
      title: "Define Technical Objectives",
      desc: "Identify whether you need a 'wrapper' solution, custom model training, or a complex RAG implementation. Clear goals attract elite partners.",
      icon: <Target className="w-6 h-6 text-[#0071e3]" />,
      tags: ["RFP Prep", "Technical Scope"]
    },
    {
      id: '02',
      title: "Discovery & Matching",
      desc: "Use our directory or Neural Matching engine to shortlist 3-5 partners who have audited expertise in your specific industry vertical.",
      icon: <Search className="w-6 h-6 text-[#0071e3]" />,
      tags: ["Sector Depth", "Match Score"]
    },
    {
      id: '03',
      title: "Audit Past Performance",
      desc: "Don't trust marketing decks. Review phone-verified client testimonials and audited case studies available on CoreIndex.",
      icon: <ShieldCheck className="w-6 h-6 text-[#0071e3]" />,
      tags: ["Verified Reviews", "Audit Logs"]
    },
    {
      id: '04',
      title: "Validation & Contract",
      desc: "Perform a technical discovery session. Finalize your NDA and security protocols before signing. Ensure your ROI metrics are agreed upon.",
      icon: <Handshake className="w-6 h-6 text-[#0071e3]" />,
      tags: ["NDA Protocol", "SLA Guardrails"]
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-100 pt-12 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50 opacity-40 blur-[120px] rounded-full -mr-64 -mt-64"></div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-black text-gray-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-blue-100 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                Hiring AI Expertise is Different
              </div>
              <h1 className="text-[54px] lg:text-[84px] font-black tracking-tighter leading-[0.95] mb-8">
                The Blueprint for <br /><span className="text-[#0071e3]">AI Selection.</span>
              </h1>
              <p className="text-[22px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                Traditional vendor selection fails when applied to AI. We've built the industry standard framework for auditing technical depth and selecting partners that deliver real ROI.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onNeuralMatching}
                  className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-5 rounded-[24px] font-black text-[16px] shadow-2xl shadow-gray-200 transition-all active:scale-95 flex items-center justify-center gap-2 group"
                >
                  Start Neural Matching
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white border border-gray-200 text-[#1d1d1f] px-10 py-5 rounded-[24px] font-black text-[16px] transition-all hover:border-[#0071e3]">
                  Browse Vetting Protocol
                </button>
              </div>
            </div>

            {/* Visual Column - Fixed with high-impact image and floating elements */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative group">
                <div className="absolute -inset-4 bg-blue-500/10 blur-[80px] rounded-full opacity-40"></div>
                
                <div className="relative z-10 bg-white border border-gray-100 rounded-[60px] p-4 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden">
                  <div className="aspect-[4/5] rounded-[48px] overflow-hidden relative">
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80" 
                      className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110" 
                      alt="Technical Partnership Audit" 
                      onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/90 via-transparent to-transparent"></div>
                    
                    {/* Floating Trust Badge */}
                    <div className="absolute top-8 left-8 bg-white/95 backdrop-blur-md p-5 rounded-[24px] shadow-2xl border border-white/20 animate-float max-w-[200px]">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                          <UserCheck className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Partner Vetted</span>
                      </div>
                      <div className="text-[18px] font-black text-slate-900 leading-tight">Audited for Code Integrity</div>
                    </div>

                    <div className="absolute bottom-10 left-10 right-10 text-white">
                      <div className="flex items-center gap-2 mb-4">
                        <ShieldCheck className="w-6 h-6 text-[#0071e3]" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-white/70">Verified Intelligence</span>
                      </div>
                      <h3 className="text-[24px] font-black leading-tight tracking-tight">Vetting technical debt and neural depth at every step.</h3>
                    </div>
                  </div>
                </div>

                {/* Satellite Decorative Node */}
                <div className="absolute -right-6 bottom-12 bg-[#1d1d1f] rounded-2xl p-4 shadow-2xl z-20 animate-float border border-white/10" style={{ animationDelay: '1s' }}>
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#0071e3] rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                        <Zap className="w-4 h-4 fill-current" />
                      </div>
                      <div>
                        <div className="text-[12px] font-black text-white">Match Score Index</div>
                        <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Live Integration</div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Workflow */}
      <section className="py-24 max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-4">The Selection <span className="text-[#0071e3]">Framework.</span></h2>
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Follow our enterprise-grade sequence to minimize risk and maximize implementation success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[40px] p-10 hover:shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0071e3] mb-8 group-hover:bg-[#0071e3] group-hover:text-white transition-all duration-500 shadow-sm">
                <span className="text-[20px] font-black">{step.id}</span>
              </div>
              <h3 className="text-[22px] font-black text-[#1d1d1f] mb-4">{step.title}</h3>
              <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-8 flex-grow">
                {step.desc}
              </p>
              <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-50">
                 {step.tags.map(tag => (
                   <span key={tag} className="px-3 py-1 bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest rounded-lg">{tag}</span>
                 ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The "AI Difference" Section */}
      <section className="bg-[#1d1d1f] py-24 text-white overflow-hidden relative border-y border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
               <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                    <Activity className="w-3.5 h-3.5" />
                    Market Reality Check
                  </div>
                  <h2 className="text-[42px] font-black tracking-tighter leading-tight mb-8">Hiring AI is not like <br />hiring software.</h2>
                  <p className="text-[18px] text-gray-400 font-medium leading-relaxed">
                    Standard software agencies often 'wrapper' existing models. True AI implementation requires depth in data engineering, GPU infrastructure optimization, and bespoke neural training.
                  </p>
               </div>

               <div className="grid gap-8">
                  <div className="flex gap-6 items-start">
                     <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#0071e3]">
                        <Cpu className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="text-[18px] font-black mb-1">Architecture Audit</h4>
                        <p className="text-[14px] text-gray-500 leading-relaxed">We vet partners based on their ability to build sovereign, on-prem infrastructure for high-security sectors.</p>
                     </div>
                  </div>
                  <div className="flex gap-6 items-start">
                     <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#0071e3]">
                        <Lock className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="text-[18px] font-black mb-1">Data Sovereignty</h4>
                        <p className="text-[14px] text-gray-500 leading-relaxed">Ensure your partner understands enterprise privacy constraints and zero-knowledge inference.</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[48px] p-10 backdrop-blur-md">
               <h3 className="text-[20px] font-black mb-8 flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#0071e3]" />
                  The AI Interview Checklist
               </h3>
               <div className="space-y-6">
                  {[
                    "How do you handle hallucination in production RAG?",
                    "What is your stack for vector database orchestration?",
                    "Can you show a SOC2-compliant on-prem deployment?",
                    "How do you benchmark ROI for non-deterministic builds?",
                    "What is your strategy for technical debt in LLM wrappers?"
                  ].map((q, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-[#0071e3]/30 transition-all cursor-default">
                       <span className="text-[14px] font-bold text-gray-300">{q}</span>
                       <CheckCircle2 className="w-4 h-4 text-green-500 opacity-40" />
                    </div>
                  ))}
               </div>
               <button className="w-full mt-10 py-4 bg-[#0071e3] text-white rounded-2xl font-black text-[14px] shadow-xl shadow-blue-500/20 hover:bg-[#0077ed] transition-all flex items-center justify-center gap-2">
                  Download Full Hiring Guide
                  <ArrowRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* The CoreIndex Advantage */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="bg-white border border-gray-100 rounded-[60px] p-12 md:p-24 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50 opacity-40 blur-[100px] rounded-full -mr-40 -mt-40"></div>
          
          <div className="max-w-3xl relative z-10">
            <div className="w-16 h-16 bg-[#1d1d1f] rounded-2xl flex items-center justify-center mb-10 shadow-xl shadow-gray-200">
               <ShieldCheck className="w-8 h-8 text-[#0071e3]" />
            </div>
            <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-8 leading-tight">Selection built on <br /><span className="text-[#0071e3]">Neural Intelligence.</span></h2>
            <p className="text-[20px] text-gray-500 font-medium leading-relaxed mb-12">
              Our platform uses a proprietary selection algorithm that analyzes millions of data points—from GitHub commit quality to verified client budget variance—to ensure you hire a partner that actually delivers.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               <div>
                  <div className="text-[32px] font-black text-[#1d1d1f]">100%</div>
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Verified</div>
               </div>
               <div>
                  <div className="text-[32px] font-black text-[#1d1d1f]">12k+</div>
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Audits Completed</div>
               </div>
               <div>
                  <div className="text-[32px] font-black text-[#1d1d1f]">94%</div>
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Match Precision</div>
               </div>
               <div>
                  <div className="text-[32px] font-black text-[#1d1d1f]">48h</div>
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Update Cycle</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global CTA Section */}
      <section className="py-32 text-center bg-[#fcfcfd]">
        <div className="max-w-2xl mx-auto px-6">
          <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl border border-blue-100">
             <Zap className="w-10 h-10 text-[#0071e3]" />
          </div>
          <h2 className="text-[44px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Ready to build?</h2>
          <p className="text-[20px] text-gray-500 font-medium mb-12">
            Let our neural matching engine shortlist your top 3 implementation partners in under 60 seconds.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
              onClick={onNeuralMatching}
              className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-12 py-5 rounded-[24px] font-black text-[17px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95"
             >
                Launch Neural Matcher
             </button>
             <button 
              onClick={onBack}
              className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-12 py-5 rounded-[24px] font-black text-[17px] transition-all"
             >
                Browse Directory
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// Internal icon proxy for local handshakes
const Handshake = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 013 0m-6 3V11m0-5.5v-1a1.5 1.5 0 113 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"></path>
  </svg>
);

export default HowToHire;
