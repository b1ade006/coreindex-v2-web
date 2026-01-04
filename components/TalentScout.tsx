import React from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Search, 
  ShieldCheck, 
  Target, 
  Zap, 
  Users, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Globe, 
  Lock, 
  Activity,
  Code2,
  Trophy,
  UserCheck
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onNeuralMatching?: () => void;
}

const TalentScout: React.FC<Props> = ({ onBack, onNeuralMatching }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80';
  };

  const services = [
    {
      title: "Fractional AI Leadership",
      desc: "Hire vetted fractional CTOs and Heads of AI to steer your technical roadmap and implementation strategy.",
      icon: <Target className="w-6 h-6 text-[#0071e3]" />,
      stats: "15+ Years Avg Exp"
    },
    {
      title: "Elite Neural Engineers",
      desc: "Source individual contributors specialized in RAG, transformer fine-tuning, and scalable inference loops.",
      icon: <Code2 className="w-6 h-6 text-[#0071e3]" />,
      stats: "Top 1% Engineering Node"
    },
    {
      title: "Embedded Team Pods",
      desc: "Rapidly deploy pre-vetted teams of 2-4 engineers to accelerate specific product features or technical debt audits.",
      icon: <Layers className="w-6 h-6 text-[#0071e3]" />,
      stats: "Deploy in < 72 Hours"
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
            Back to Directory
          </button>

          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-blue-100 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                Headhunting for the Neural Age
              </div>
              <h1 className="text-[54px] lg:text-[84px] font-black tracking-tighter leading-[0.95] mb-8">
                Hire the top 1% <br /><span className="text-[#0071e3]">AI Talent globally.</span>
              </h1>
              <p className="text-[22px] text-gray-400 font-medium leading-relaxed max-w-2xl mb-12">
                Standard recruiters lack technical depth. We use neural auditing to source, interview, and verify elite AI contractors and leadership for your enterprise.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onNeuralMatching}
                  className="bg-[#1d1d1f] hover:bg-black text-white px-10 py-5 rounded-[24px] font-black text-[16px] shadow-2xl shadow-gray-200 transition-all active:scale-95 flex items-center justify-center gap-2 group"
                >
                  Source Talent Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white border border-gray-200 text-[#1d1d1f] px-10 py-5 rounded-[24px] font-black text-[16px] transition-all hover:border-[#0071e3]">
                  View Vetting Protocol
                </button>
              </div>
            </div>

            {/* Visual Column */}
            <div className="lg:col-span-5 relative hidden lg:block">
              <div className="relative group">
                <div className="absolute -inset-4 bg-blue-500/10 blur-[80px] rounded-full opacity-40"></div>
                
                <div className="relative z-10 bg-white border border-gray-100 rounded-[60px] p-4 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden">
                  <div className="aspect-[4/5] rounded-[48px] overflow-hidden relative">
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80" 
                      className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-110 grayscale opacity-80" 
                      alt="Technical Talent Sourcing" 
                      onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f]/90 via-transparent to-transparent"></div>
                    
                    {/* Floating Talent Nodes */}
                    <div className="absolute top-12 left-8 bg-white/95 backdrop-blur-md p-4 rounded-[24px] shadow-2xl border border-white/20 animate-float max-w-[180px]">
                      <div className="flex items-center gap-2 mb-2">
                        <UserCheck className="w-4 h-4 text-[#0071e3]" />
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Vetted Node</span>
                      </div>
                      <div className="text-[14px] font-black text-slate-900 leading-tight">Lead ML Engineer [H100 Focus]</div>
                    </div>

                    <div className="absolute bottom-12 left-10 right-10 text-white">
                      <div className="flex items-center gap-2 mb-4">
                        <ShieldCheck className="w-6 h-6 text-[#0071e3]" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-white/70">Verified Expertise</span>
                      </div>
                      <h3 className="text-[24px] font-black leading-tight tracking-tight">Access talent that standard job boards never see.</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Network Stats */}
      <section className="py-24 bg-white border-b border-gray-50">
        <div className="max-w-[1200px] mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              {[
                { label: 'Vetted Experts', value: '420+', icon: <Users className="w-5 h-5" /> },
                { label: 'Avg Placement', value: '14 Days', icon: <Zap className="w-5 h-5" /> },
                { label: 'System Audits', value: '1,200+', icon: <Activity className="w-5 h-5" /> },
                { label: 'Success Rate', value: '98.2%', icon: <Trophy className="w-5 h-5" /> }
              ].map((stat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-center text-[#0071e3] mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-[32px] font-black text-[#1d1d1f] tracking-tight">{stat.value}</div>
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Service Tiers */}
      <section className="py-24 max-w-[1400px] mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-[42px] font-black tracking-tight text-[#1d1d1f] mb-4">Targeted <span className="text-[#0071e3]">Placement.</span></h2>
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            From visionary leadership to ground-level engineering nodes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[40px] p-10 hover:shadow-2xl transition-all duration-500 group flex flex-col">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#0071e3] mb-10 group-hover:bg-[#0071e3] group-hover:text-white transition-all duration-500 shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-[24px] font-black text-[#1d1d1f] mb-4">{service.title}</h3>
              <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-10 flex-grow">
                {service.desc}
              </p>
              <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                 <span className="text-[11px] font-black text-[#0071e3] uppercase tracking-widest">{service.stats}</span>
                 <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology: The Audit Process */}
      <section className="bg-[#1d1d1f] py-24 text-white overflow-hidden relative border-y border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
               <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                    <Activity className="w-3.5 h-3.5" />
                    Neural Talent Validation
                  </div>
                  <h2 className="text-[42px] font-black tracking-tighter leading-tight mb-8">Auditing expertise <br />at the code layer.</h2>
                  <p className="text-[18px] text-gray-400 font-medium leading-relaxed">
                    We don't rely on resumes. Our selection process includes private GitHub audits, technical reasoning evaluations, and production delivery validation.
                  </p>
               </div>

               <div className="grid gap-8">
                  <div className="flex gap-6 items-start">
                     <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#0071e3]">
                        <Cpu className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="text-[18px] font-black mb-1">Architecture Review</h4>
                        <p className="text-[14px] text-gray-500 leading-relaxed">Candidates are vetted for their ability to design scalable, secure neural infrastructure.</p>
                     </div>
                  </div>
                  <div className="flex gap-6 items-start">
                     <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#0071e3]">
                        <Lock className="w-6 h-6" />
                     </div>
                     <div>
                        <h4 className="text-[18px] font-black mb-1">Domain Precision</h4>
                        <p className="text-[14px] text-gray-500 leading-relaxed">We match talent based on specific industry depth—from healthcare privacy to fintech compliance.</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[48px] p-10 backdrop-blur-md">
               <h3 className="text-[20px] font-black mb-8 flex items-center gap-3">
                  <Search className="w-5 h-5 text-[#0071e3]" />
                  Talent Matching Cycle
               </h3>
               <div className="space-y-6">
                  {[
                    { step: "Profile Mapping", time: "24h", done: true },
                    { step: "Technical Node Audit", time: "48h", done: true },
                    { step: "Cultural Alignment Call", time: "24h", done: false },
                    { step: "Onboarding & Launch", time: "12h", done: false }
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:border-[#0071e3]/30 transition-all cursor-default">
                       <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-black ${s.done ? 'bg-green-500 text-white' : 'bg-white/10 text-gray-500'}`}>
                             {i+1}
                          </div>
                          <span className="text-[14px] font-bold text-gray-300">{s.step}</span>
                       </div>
                       <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{s.time}</span>
                    </div>
                  ))}
               </div>
               <button 
                onClick={onNeuralMatching}
                className="w-full mt-10 py-4 bg-[#0071e3] text-white rounded-2xl font-black text-[14px] shadow-xl shadow-blue-500/20 hover:bg-[#0077ed] transition-all flex items-center justify-center gap-2"
               >
                  Launch Neural Headhunter
                  <ArrowRight className="w-4 h-4" />
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Global CTA Section */}
      <section className="py-32 text-center bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 opacity-20 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-2xl mx-auto px-6 relative z-10">
          <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl border border-blue-100">
             <Zap className="w-10 h-10 text-[#0071e3]" />
          </div>
          <h2 className="text-[44px] font-black text-[#1d1d1f] tracking-tighter mb-6 leading-tight">Elite nodes for elite projects.</h2>
          <p className="text-[20px] text-gray-500 font-medium mb-12">
            Describe your engineering bottleneck and we'll surface the top 3 candidates from our global vetted network.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
              onClick={onNeuralMatching}
              className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-12 py-5 rounded-[24px] font-black text-[17px] shadow-2xl shadow-blue-500/20 transition-all active:scale-95"
             >
                Start Neural Sourcing
             </button>
             <button 
              onClick={onBack}
              className="bg-white border border-gray-200 hover:border-[#0071e3] text-[#1d1d1f] px-12 py-5 rounded-[24px] font-black text-[17px] transition-all"
             >
                Browse All Nodes
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TalentScout;