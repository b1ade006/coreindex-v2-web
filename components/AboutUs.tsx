
import React from 'react';
import { 
  ShieldCheck, 
  Target, 
  Globe, 
  Zap, 
  Users, 
  Cpu, 
  ArrowLeft, 
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle2,
  Database,
  Activity,
  Lock,
  Search
} from 'lucide-react';

interface Props {
  onBack: () => void;
}

const AboutUs: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-24">
      {/* Premium Dark Hero */}
      <section className="bg-[#1d1d1f] text-white pt-12 pb-24 lg:pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 opacity-5 blur-[80px] rounded-full -ml-32 -mb-32"></div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest hover:text-white transition-colors mb-16"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </button>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-white/5 shadow-xl">
                <Globe className="w-3.5 h-3.5 text-[#0071e3]" />
                The AI Trust Infrastructure
              </div>
              <h1 className="text-[54px] lg:text-[84px] font-black tracking-tighter leading-[0.95] mb-8">
                Organizing the <br /><span className="text-[#0071e3]">World's AI Expertise.</span>
              </h1>
              <p className="text-[22px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                CoreIndex.AI was founded on a simple principle: enterprise AI selection shouldn't be a gamble. We build the data-driven bridge between elite engineering teams and global innovators.
              </p>
              
              <div className="flex flex-wrap gap-12 pt-10 border-t border-white/10">
                 <div className="flex flex-col">
                    <span className="text-[32px] font-black text-white leading-none mb-2">2023</span>
                    <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Founded</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[32px] font-black text-[#0071e3] leading-none mb-2">1,842</span>
                    <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Vetted Providers</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[32px] font-black text-white leading-none mb-2">12k+</span>
                    <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Audited Projects</span>
                 </div>
              </div>
            </div>

            {/* Right Graphic: Neural Trust Node Visualization */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative h-[500px] w-full flex items-center justify-center">
                {/* Central Hub */}
                <div className="relative z-20 w-32 h-32 bg-[#0071e3] rounded-[40px] flex items-center justify-center shadow-[0_0_100px_rgba(0,113,227,0.4)] animate-shine overflow-hidden border border-blue-400/30">
                   <ShieldCheck className="w-16 h-16 text-white relative z-10" />
                </div>

                {/* Orbiting Satellite Cards */}
                <div className="absolute top-10 right-0 animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl">
                    <div className="w-10 h-10 bg-[#0071e3]/20 rounded-xl flex items-center justify-center text-[#0071e3]">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tech Stack</div>
                      <div className="text-[13px] font-bold text-white">Vetted Architecture</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-20 left-0 animate-float" style={{ animationDelay: '1.2s' }}>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl">
                    <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center text-green-500">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Reviews</div>
                      <div className="text-[13px] font-bold text-white">100% Phone Verified</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: '0.8s' }}>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Performance</div>
                      <div className="text-[13px] font-bold text-white">ROI Audited</div>
                    </div>
                  </div>
                </div>

                {/* Additional Satellite 1: Compliance */}
                <div className="absolute bottom-4 right-10 animate-float" style={{ animationDelay: '1.5s' }}>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl">
                    <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-500">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Compliance</div>
                      <div className="text-[13px] font-bold text-white">SOC2 & GDPR</div>
                    </div>
                  </div>
                </div>

                {/* Additional Satellite 2: Data Quality */}
                <div className="absolute top-1/2 left-[-40px] -translate-y-1/2 animate-float" style={{ animationDelay: '2s' }}>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-2xl">
                    <div className="w-10 h-10 bg-blue-400/20 rounded-xl flex items-center justify-center text-blue-400">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Engineering</div>
                      <div className="text-[13px] font-bold text-white">4.2k+ Node Audits</div>
                    </div>
                  </div>
                </div>

                {/* Connecting Lines (SVG Decorative) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 500 500">
                  <path d="M250 250 L400 100" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M250 250 L100 400" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M250 250 L150 150" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M250 250 L400 420" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M250 250 L80 250" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                  
                  <circle cx="400" cy="100" r="4" fill="#0071e3" className="animate-pulse" />
                  <circle cx="100" cy="400" r="4" fill="green" className="animate-pulse" />
                  <circle cx="150" cy="150" r="4" fill="purple" className="animate-pulse" />
                  <circle cx="400" cy="420" r="4" fill="orange" className="animate-pulse" />
                  <circle cx="80" cy="250" r="4" fill="cyan" className="animate-pulse" />
                </svg>

                {/* Subtle Pulsing Rings */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-[#0071e3]/20 rounded-full animate-ping opacity-10"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-[#0071e3]/10 rounded-full animate-pulse opacity-5"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-4">Our Core <span className="text-[#0071e3]">Principles.</span></h2>
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            In a market saturated with marketing fluff, CoreIndex stands for verifiable evidence and technical integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              title: "Technical Sovereignty",
              desc: "We don't just list agencies; we audit their code quality, deployment security, and neural architecture depth.",
              icon: <Cpu className="w-8 h-8" />
            },
            {
              title: "Radical Transparency",
              desc: "Reviews are phone-verified. Case studies are ROI-audited. Performance data is updated every 48 hours.",
              icon: <Zap className="w-8 h-8" />
            },
            {
              title: "Integrity Standards",
              desc: "We prioritize vendor quality over advertising revenue. Our 'Verified' badge is earned through proof, not just payment.",
              icon: <ShieldCheck className="w-8 h-8" />
            }
          ].map((val, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[40px] p-10 hover:shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0071e3] mb-8 group-hover:bg-[#0071e3] group-hover:text-white transition-all duration-500">
                {val.icon}
              </div>
              <h3 className="text-[24px] font-black text-[#1d1d1f] mb-4">{val.title}</h3>
              <p className="text-[16px] text-gray-500 font-medium leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Narrative Section with Image */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#0071e3] opacity-5 blur-[80px] rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80" 
                alt="Our Vision" 
                className="relative rounded-[48px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-8 -right-8 bg-[#1d1d1f] text-white p-10 rounded-[32px] shadow-2xl hidden md:block max-w-xs">
                 <Sparkles className="w-8 h-8 text-[#0071e3] mb-4" />
                 <p className="text-[14px] font-bold leading-relaxed">
                   "We aren't just a directory. We are the intelligence layer for the AI revolution."
                 </p>
                 <div className="mt-4 text-[11px] font-black text-[#0071e3] uppercase tracking-widest">— The Founder's Vision</div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-[36px] font-black tracking-tight text-[#1d1d1f]">Why we built CoreIndex.AI</h2>
              <p className="text-[18px] text-gray-600 leading-relaxed font-medium">
                In late 2023, we noticed a massive disconnect. Enterprise CTOs were being bombarded with 'AI Agencies' that were often just wrappers or unskilled teams chasing the hype.
              </p>
              <p className="text-[18px] text-gray-600 leading-relaxed font-medium">
                Meanwhile, brilliant boutique engineering firms—the ones actually building custom transformers and production-ready RAG pipelines—were getting lost in the noise.
              </p>
              <div className="pt-8 border-t border-gray-100">
                 <div className="grid grid-cols-2 gap-8">
                    <div>
                       <div className="text-[32px] font-black text-[#1d1d1f] mb-1">94.2%</div>
                       <div className="text-[12px] font-black text-gray-400 uppercase tracking-widest">Match Precision</div>
                    </div>
                    <div>
                       <div className="text-[32px] font-black text-[#0071e3] mb-1">48h</div>
                       <div className="text-[12px] font-black text-gray-400 uppercase tracking-widest">Audit Cycle</div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Banner */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <Globe className="w-16 h-16 text-gray-200 mx-auto mb-8" />
          <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight mb-4">A Global Perspective.</h2>
          <p className="text-[18px] text-gray-500 font-medium mb-12">
            Based in San Francisco, with a technical audit team spanning 12 countries. We cover the entire global AI landscape.
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 grayscale opacity-30">
             <span className="font-black text-[20px] tracking-widest uppercase italic">San Francisco</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">London</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">Berlin</span>
             <span className="font-black text-[20px] tracking-widest uppercase italic">Tokyo</span>
          </div>
        </div>
      </section>

      {/* The Integrity Promise */}
      <section className="py-24 bg-blue-50/50">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
           <Award className="w-12 h-12 text-[#0071e3] mx-auto mb-8" />
           <h2 className="text-[36px] font-black text-[#1d1d1f] tracking-tight mb-6">Our Integrity Promise</h2>
           <p className="text-[18px] text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto mb-16">
             CoreIndex will never compromise its ranking algorithm for financial gain. We believe the future of AI depends on trust, and trust depends on accurate, unbiased data.
           </p>
           
           <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={onBack}
                className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-4 rounded-2xl font-black text-[15px] transition-all shadow-xl active:scale-95"
              >
                Join the Directory
              </button>
              <button 
                onClick={onBack}
                className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-10 py-4 rounded-2xl font-black text-[15px] transition-all shadow-sm"
              >
                Explore Providers
              </button>
           </div>
        </div>
      </section>

      {/* Footer Accents */}
      <div className="pt-24 border-t border-gray-100 flex justify-center gap-12 opacity-20 grayscale scale-90">
         <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" className="h-6" alt="Partner" />
         <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg" className="h-6" alt="Partner" />
         <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-6" alt="Partner" />
      </div>
    </div>
  );
};

export default AboutUs;
