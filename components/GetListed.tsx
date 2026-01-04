import React, { useState } from 'react';
import { 
  Check, 
  Rocket, 
  ChevronDown,
  Plus,
  ShieldCheck,
  Trophy,
  BarChart3,
  Star,
  X,
  Lock,
  ArrowRight
} from 'lucide-react';
import ProviderSignupModal from './ProviderSignupModal';

interface Props {
  onBack: () => void;
  onViewAdvertising?: () => void;
  onProviderLogin?: (role: 'provider', tier?: string) => void;
}

const GetListed: React.FC<Props> = ({ onBack, onViewAdvertising, onProviderLogin }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [currentTier, setCurrentTier] = useState<string | null>(null);

  const pricingTiers = [
    {
      name: "Basic",
      subtitle: "Set Up Company Profile",
      price: "Free",
      cta: "Create a Free Profile",
      description: "Basic includes:",
      features: [
        { text: "Basic Company Information", included: true },
        { text: "Basic Analytics", included: true },
        { text: "Limited Case Studies", included: true },
        { text: "CoreIndex Verification", included: false },
        { text: "No Competitor Ads on Profile", included: false },
        { text: "Priority Directory Placement", included: false },
        { text: "Website Link from Directories", included: false }
      ],
      popular: false
    },
    {
      name: "Verified",
      subtitle: "Build Credibility & Buyer Trust",
      price: "$499/year",
      cta: "Get Verified",
      description: "Everything in Basic, and:",
      features: [
        { text: "Verification Builds Credibility", included: true },
        { text: "Greater Visibility above Non-Verified", included: true },
        { text: "No Competitors on Your Profile", included: true },
        { text: "Link to Website from Directory Pages", included: true },
        { text: "Custom URLs on Directory Page", included: true },
        { text: "Unlimited Case Studies", included: true },
        { text: "365-Day Performance Data", included: true },
        { text: "Dedicated Support Rep", included: true }
      ],
      popular: true
    },
    {
      name: "Advertiser",
      subtitle: "Boost Visibility on Directories",
      price: "Custom Pricing",
      cta: "Learn About Advertising",
      description: "Everything in Verified, and:",
      features: [
        { text: "Priority Placement on Service Pages", included: true },
        { text: "Robust Targeting Options", included: true },
        { text: "90-day Strategic Onboarding", included: true },
        { text: "Dedicated Success Analyst", included: true }
      ],
      popular: false,
      isAd: true
    }
  ];

  const faqs = [
    {
      q: "How much does it cost to get listed?",
      a: "Creating a basic profile and being listed in our directory is completely free. We also offer Verified and Advertiser tiers for agencies looking for advanced analytics and priority visibility."
    },
    {
      q: "How does the review verification work?",
      a: "We use a multi-step verification process. For high-value reviews, our analysts conduct phone interviews with your clients. For others, we verify identity via LinkedIn and proof of work documentation."
    },
    {
      q: "Can I manage my own profile updates?",
      a: "Yes. Once your agency is claimed, you have full access to a dashboard to update your service focus, add new case studies, and track your ranking progress."
    },
    {
      q: "How long does it take to get verified?",
      a: "Basic profiles are usually approved within 24-48 hours. The verification of your first client reviews typically takes 5-7 business days depending on client availability."
    }
  ];

  const handleSignupSuccess = () => {
    if (onProviderLogin) {
      onProviderLogin('provider', currentTier || undefined);
    }
  };

  return (
    <div className="bg-[#fbfcfd] min-h-screen selection:bg-[#0071e3]/10 selection:text-[#0071e3]">
      <section className="relative pt-12 pb-10 overflow-hidden bg-white">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            <Rocket className="w-3 h-3" />
            Join the elite
          </div>
          <h1 className="text-[38px] lg:text-[54px] font-extrabold tracking-tighter text-[#1d1d1f] leading-[1.1] mb-8">
            Grow your AI agency <br />with <span className="text-[#0071e3]">Verified Trust.</span>
          </h1>
          <p className="text-[17px] text-gray-500 font-medium mx-auto mb-[60px]">
            Get listed on the world's most trusted marketplace for AI service providers.
          </p>
        </div>
      </section>

      <section className="relative pb-24 -mt-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {pricingTiers.map((tier, i) => (
              <div 
                key={i} 
                className={`flex flex-col bg-white rounded-[28px] border transition-all duration-300 relative ${
                  tier.popular 
                    ? 'border-[#0071e3] shadow-[0_32px_64px_-12px_rgba(0,113,227,0.15)] ring-2 ring-[#0071e3]/10 scale-[1.02] z-10' 
                    : 'border-gray-200 shadow-sm hover:shadow-xl'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#0071e3] text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                    Most Popular
                  </div>
                )}
                
                <div className="p-7 border-b border-gray-50 text-center">
                  <h3 className="text-[22px] font-black text-[#1d1d1f] mb-0.5">{tier.name}</h3>
                  <p className="text-[12px] text-gray-500 font-bold mb-5">{tier.subtitle}</p>
                  <div className="text-[36px] font-black text-[#1d1d1f] tracking-tighter mb-6">
                    {tier.price}
                  </div>
                  <button 
                    type="button"
                    onClick={() => {
                      if (tier.isAd && onViewAdvertising) {
                        onViewAdvertising();
                      } else {
                        setCurrentTier(tier.name);
                        setIsSignupOpen(true);
                      }
                    }}
                    className={`w-full py-3.5 rounded-xl font-black text-[14px] transition-all active:scale-95 shadow-md ${
                    tier.popular 
                      ? 'bg-[#0071e3] text-white hover:bg-[#0077ed] shadow-blue-500/20' 
                      : 'bg-[#1d1d1f] text-white hover:bg-black'
                  }`}>
                    {tier.cta}
                  </button>
                </div>

                <div className="p-7 flex-grow">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-5">{tier.description}</p>
                  <ul className="space-y-3.5">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${tier.popular ? 'text-[#0071e3]' : 'text-green-500'}`} />
                        ) : (
                          <X className="w-3.5 h-3.5 mt-0.5 text-gray-300 shrink-0" />
                        )}
                        <span className={`text-[12px] font-bold ${feature.included ? 'text-[#1d1d1f]' : 'text-gray-400'}`}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {tier.popular && (
                  <div className="px-7 pb-7">
                    <button className="text-[11px] font-black text-[#0071e3] hover:underline flex items-center gap-1 mx-auto">
                      Learn more about CoreIndex Verified <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#1d1d1f] text-white overflow-hidden relative border-t border-gray-800">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0071e3]/10 blur-[150px] rounded-full -mr-64 -mt-64"></div>
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-[38px] font-black tracking-tighter mb-8 leading-tight">
                Market leaders are built on <br /><span className="text-[#0071e3]">Verified Evidence.</span>
              </h2>
              <div className="space-y-10">
                {[
                  {
                    icon: <ShieldCheck className="w-6 h-6 text-white" />,
                    title: "The Badge of Trust",
                    desc: "Agencies with the Verified Badge receive 4x more profile views and 3x higher direct inquiry rates."
                  },
                  {
                    icon: <Trophy className="w-6 h-6 text-white" />,
                    title: "Leaderboard Recognition",
                    desc: "Our annual Global AI Index awards are the industry standard for recognizing technical excellence."
                  },
                  {
                    icon: <BarChart3 className="w-6 h-6 text-white" />,
                    title: "Deep Intent Analytics",
                    desc: "Identify exactly which Fortune 500 companies are auditing your capabilities in real-time."
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div 
                      className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center 
                                 bg-gradient-to-br from-[#0071e3] to-[#004a99] 
                                 border border-white/20 
                                 shadow-[0_0_20px_rgba(0,113,227,0.4)] 
                                 animate-shine animate-float"
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-[18px] font-black mb-1.5 tracking-tight">{item.title}</h4>
                      <p className="text-gray-400 font-medium leading-relaxed text-[14px]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[36px] p-8 md:p-10 backdrop-blur-md">
              <div className="bg-white rounded-[24px] p-8 text-[#1d1d1f] shadow-2xl relative">
                 <div className="flex items-center gap-4 mb-6">
                   <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center font-black text-lg">L</div>
                   <div>
                     <h5 className="font-black text-[15px]">Lumina AI Labs</h5>
                     <div className="flex gap-0.5">
                       {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 text-[#ffb33e] fill-current" />)}
                     </div>
                   </div>
                 </div>
                 <blockquote className="text-[16px] font-bold italic leading-relaxed mb-6">
                   "Since getting verified on CoreIndex, we've seen a massive shift in lead quality. We're now talking directly to CTOs at Global 2000s."
                 </blockquote>
                 <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                   <div>
                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Growth ROI</span>
                     <span className="text-[16px] font-black text-green-600">+340%</span>
                   </div>
                   <div className="text-right">
                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Status</span>
                     <span className="text-[13px] font-black text-[#0071e3] flex items-center gap-1">
                       <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED
                     </span>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-[760px] mx-auto px-6">
          <h2 className="text-[32px] font-black tracking-tight text-[#1d1d1f] mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-3.5">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-[15px] font-black text-[#1d1d1f]">{faq.q}</span>
                  <div className={`transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`}>
                    <Plus className={`w-4 h-4 ${activeFaq === i ? 'text-[#0071e3] rotate-45' : 'text-gray-400'}`} />
                  </div>
                </button>
                {activeFaq === i && (
                  <div className="p-5 pt-0 text-[14px] text-gray-500 font-medium leading-relaxed animate-in fade-in slide-in-from-top-1 duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProviderSignupModal 
        isOpen={isSignupOpen} 
        onClose={() => setIsSignupOpen(false)} 
        onSuccess={handleSignupSuccess}
      />

    </div>
  );
};

export default GetListed;