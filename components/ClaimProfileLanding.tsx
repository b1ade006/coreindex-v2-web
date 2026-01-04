
import React from 'react';
import { Provider } from '../types';
import { 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Zap, 
  Lock, 
  Search,
  Sparkles,
  Award,
  Globe,
  Database,
  Fingerprint
} from 'lucide-react';

interface Props {
  provider: Provider;
  onBack: () => void;
  onSelectTier: (tier: string) => void;
}

const ClaimProfileLanding: React.FC<Props> = ({ provider, onBack, onSelectTier }) => {
  const steps = [
    {
      icon: <Search className="w-5 h-5" />,
      title: "Identify Business",
      desc: "Connect your official work email associated with " + provider.website.replace('https://', '')
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Verify Authority",
      desc: "Complete our 3-step verification via LinkedIn or DNS to prove ownership."
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Activate Nodes",
      desc: "Access your dashboard to update capabilities and manage high-intent inquiries."
    }
  ];

  const tiers = [
    {
      name: "Basic",
      subtitle: "Manage Profile",
      price: "Free",
      description: "Essential tools for maintaining your presence.",
      cta: "Claim for Free",
      features: [
        "Official 'Claimed' Status",
        "Update Portfolio & Cases",
        "Respond to Client Reviews",
        "Basic Engagement Analytics"
      ],
      popular: false
    },
    {
      name: "Verified",
      subtitle: "Enterprise Trust",
      price: "$499/year",
      description: "The gold standard for high-intent Fortune 500 leads.",
      cta: "Get Verified Status",
      features: [
        "Verified Partner Badge",
        "Priority Search Placement",
        "Full Intent Analytics",
        "No Competitor Ads",
        "Verified Client Reviews"
      ],
      popular: true
    }
  ];

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-20">
      {/* Tightened Hero Section */}
      <section className="bg-white border-b border-gray-100 pt-6 pb-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50 opacity-40 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] hover:text-[#0071e3] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Profile Detail
          </button>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 xl:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                <Lock className="w-3 h-3" />
                Identity Sovereignty
              </div>
              <h1 className="text-[44px] lg:text-[62px] font-black text-[#1d1d1f] tracking-tighter leading-[1] mb-6">
                Claim your status as <br />a <span className="text-[#0071e3]">Verified Leader.</span>
              </h1>
              <p className="text-[19px] text-gray-500 font-medium leading-relaxed max-w-xl mb-10">
                Unlock the <span className="text-[#1d1d1f] font-bold">{provider.name}</span> technical listing and start receiving audited enterprise inquiries from our global buyer network.
              </p>
              
              <div className="flex flex-wrap gap-10 py-8 border-t border-gray-50">
                 <div className="flex flex-col">
                    <span className="text-[28px] font-black text-[#1d1d1f] leading-none mb-1">1,842</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Providers</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[28px] font-black text-[#0071e3] leading-none mb-1">94%</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Trust Index</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[28px] font-black text-[#1d1d1f] leading-none mb-1">25k+</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Buyers</span>
                 </div>
              </div>
            </div>
            
            {/* COMPACT & BETTER HERO IMAGE: Verified Partner Certificate Graphic */}
            <div className="lg:col-span-6 xl:col-span-5 relative group">
               <div className="absolute -inset-4 bg-[#0071e3]/10 blur-[80px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
               
               <div className="relative z-10 bg-white border border-gray-100 rounded-[48px] p-2 shadow-2xl overflow-hidden transform lg:rotate-1 group-hover:rotate-0 transition-all duration-700">
                  <div className="aspect-[4/3] rounded-[40px] overflow-hidden relative">
                    <img 
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" 
                      className="w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-110" 
                      alt="Neural Engineering Trust" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0071e3]/90 via-[#0071e3]/60 to-black/80"></div>
                    
                    {/* Immersive Badge Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                       <div className="w-24 h-24 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] flex items-center justify-center mb-6 shadow-2xl relative overflow-hidden animate-shine">
                          <ShieldCheck className="w-12 h-12 text-white" />
                       </div>
                       <h3 className="text-white text-[24px] font-black tracking-tight mb-2">Verified AI Partner</h3>
                       <p className="text-blue-100/70 text-[11px] font-black uppercase tracking-[0.3em] mb-10">COREINDEX TRUST PROTOCOL</p>
                       
                       <div className="w-full max-w-[280px] space-y-3">
                          <div className="flex items-center gap-3 p-3 bg-black/20 backdrop-blur rounded-2xl border border-white/5">
                             <div className="w-8 h-8 bg-white rounded-lg p-1.5 flex items-center justify-center shadow-sm">
                                <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
                             </div>
                             <div className="text-left">
                                <div className="text-[13px] font-black text-white leading-tight">{provider.name}</div>
                                <div className="text-[9px] font-bold text-blue-200/60 uppercase">Provisioned ID: 48291-C</div>
                             </div>
                          </div>
                          <div className="flex items-center justify-center gap-2 pt-2">
                             <Fingerprint className="w-4 h-4 text-green-400" />
                             <span className="text-[10px] font-black text-green-400 uppercase tracking-widest">Biometric Identity Verified</span>
                          </div>
                       </div>
                    </div>
                  </div>
               </div>

               {/* Accents */}
               <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-amber-400 rounded-full blur-[60px] opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Tighter Process Section */}
      <section className="py-16 max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-[32px] p-8 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0071e3] mb-6 shadow-sm">
                {step.icon}
              </div>
              <h3 className="text-[18px] font-black text-[#1d1d1f] mb-3">{step.title}</h3>
              <p className="text-[14px] text-gray-500 font-medium leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Options - Compact Grid */}
      <section className="py-12 bg-white border-y border-gray-50">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-black text-[#1d1d1f] tracking-tight">Select your <span className="text-[#0071e3]">Trust Level.</span></h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {tiers.map((tier, i) => (
              <div 
                key={i} 
                className={`bg-[#fbfcfd] rounded-[40px] p-10 transition-all duration-500 border ${
                  tier.popular ? 'border-[#0071e3]/30 ring-4 ring-[#0071e3]/5 shadow-2xl' : 'border-gray-100'
                }`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-[24px] font-black text-[#1d1d1f]">{tier.name}</h3>
                    <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest">{tier.subtitle}</p>
                  </div>
                  {tier.popular && (
                    <div className="bg-[#0071e3] text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
                      Recommended
                    </div>
                  )}
                </div>

                <div className="mb-8">
                  <div className="text-[38px] font-black text-[#1d1d1f] tracking-tighter leading-none mb-2">{tier.price}</div>
                  <p className="text-[14px] text-gray-500 font-medium">{tier.description}</p>
                </div>

                <button 
                  onClick={() => onSelectTier(tier.name)}
                  className={`w-full py-4 rounded-2xl font-black text-[15px] transition-all active:scale-[0.98] shadow-xl mb-8 flex items-center justify-center gap-2 ${
                    tier.popular 
                      ? 'bg-[#0071e3] text-white hover:bg-[#0077ed]' 
                      : 'bg-[#1d1d1f] text-white hover:bg-black'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="space-y-3.5">
                  {tier.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${tier.popular ? 'text-[#0071e3]' : 'text-green-500'}`} />
                      <span className="text-[13px] font-bold text-[#1d1d1f]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tighter Trust Bar */}
      <section className="py-16 text-center">
        <div className="max-w-[800px] mx-auto px-8">
          <ShieldCheck className="w-12 h-12 text-[#0071e3] mx-auto mb-6" />
          <h2 className="text-[28px] font-black text-[#1d1d1f] tracking-tight mb-4">Engineering Integrity</h2>
          <p className="text-[16px] text-gray-500 font-medium leading-relaxed max-w-xl mx-auto mb-10">
            We prioritize accurate engineering data over advertising revenue. Every claim is verified to ensure technical nodes match production results.
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 grayscale opacity-30">
             <span className="font-black text-[16px] tracking-widest uppercase italic">ISO 27001</span>
             <span className="font-black text-[16px] tracking-widest uppercase italic">SOC2 TYPE II</span>
             <span className="font-black text-[16px] tracking-widest uppercase italic">GDPR READY</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClaimProfileLanding;
