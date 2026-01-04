
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Send, 
  RefreshCw, 
  CheckCircle2, 
  Sparkles,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  Apple,
  TrendingUp
} from 'lucide-react';

interface FooterProps {
  onListAgency?: () => void;
  onProviderLogin?: () => void;
  onProviderVerifiedLogin?: () => void;
  onLoginClick?: () => void;
  onNeuralMatching?: () => void;
  onCmsClick?: () => void;
  onAdvertisingClick?: () => void;
  onAboutClick?: () => void;
  onNewsletterClick?: () => void;
  onPartnerProgramClick?: () => void;
  onHowToHireClick?: () => void;
  onProjectCatalogClick?: () => void;
  onSafetySecurityClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ 
  onListAgency, 
  onProviderLogin, 
  onProviderVerifiedLogin,
  onLoginClick,
  onNeuralMatching, 
  onCmsClick, 
  onAdvertisingClick, 
  onAboutClick, 
  onNewsletterClick, 
  onPartnerProgramClick,
  onHowToHireClick,
  onProjectCatalogClick,
  onSafetySecurityClick
}) => {
  const [email, setEmail] = useState('');
  const [captchaChallenge, setCaptchaChallenge] = useState({ a: 0, b: 0 });
  const [captchaInput, setCaptchaInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isError, setIsError] = useState(false);

  // Generate a new captcha on mount or reset
  const generateCaptcha = () => {
    setCaptchaChallenge({
      a: Math.floor(Math.random() * 10) + 1,
      b: Math.floor(Math.random() * 10) + 1
    });
    setCaptchaInput('');
    setIsError(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const answer = captchaChallenge.a + captchaChallenge.b;
    
    if (parseInt(captchaInput) !== answer) {
      setIsError(true);
      return;
    }

    // Simulate API call
    setIsSubscribed(true);
    setEmail('');
    setIsError(false);
  };

  const scrollToNewsletter = () => {
    const el = document.getElementById('newsletter-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Optional: highlight the email field
      const input = el.querySelector('input[type="email"]') as HTMLInputElement;
      if (input) setTimeout(() => input.focus(), 800);
    }
  };

  const handleNewsletterLink = () => {
    if (onNewsletterClick) {
      onNewsletterClick();
    } else {
      scrollToNewsletter();
    }
  };

  return (
    <footer className="bg-[#0f172a] text-white pt-20 pb-8 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-16">
          
          {/* Compact Newsletter Card - Positioned Left */}
          <div id="newsletter-section" className="w-full lg:w-[456px] shrink-0 scroll-mt-24 self-start">
            <div className="px-8 py-7 rounded-[32px] bg-white/5 border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-10 blur-[60px] rounded-full -mr-16 -mt-16"></div>
              
              <div className="relative z-10">
                <h3 className="text-[24px] font-black tracking-tight mb-2 leading-tight">
                  The <span className="text-[#0071e3]">Intelligence</span> Report.
                </h3>
                <p className="text-[14px] text-[#94a3b8] font-medium leading-relaxed mb-6">
                  Vetted insights on top performing AI agencies delivered weekly to 25,000+ technical leaders.
                </p>

                {isSubscribed ? (
                  <div className="bg-green-50/10 border border-green-500/20 p-5 rounded-2xl flex items-center gap-3 animate-in zoom-in-95 duration-300">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                    <div>
                      <h4 className="font-black text-[14px]">Subscribed</h4>
                      <p className="text-[12px] text-green-500/80 font-medium">Check your inbox.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-3.5">
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-[#0071e3] transition-colors" />
                      <input 
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work Email"
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 focus:border-[#0071e3] focus:bg-white/10 rounded-2xl text-[13px] font-semibold outline-none transition-all placeholder:text-gray-500"
                      />
                    </div>

                    {/* Neural Captcha Challenge */}
                    <div className={`p-3.5 rounded-2xl border transition-all ${isError ? 'bg-red-500/5 border-red-500/30' : 'bg-white/5 border-white/10'}`}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-[#0071e3] flex items-center justify-center">
                            <ShieldCheck className="w-3.5 h-3.5 text-white" />
                          </div>
                          <span className="text-[13px] font-black">
                            {captchaChallenge.a} + {captchaChallenge.b}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <input 
                            required
                            type="number"
                            value={captchaInput}
                            onChange={(e) => setCaptchaInput(e.target.value)}
                            placeholder="?"
                            className="w-12 px-2 py-1.5 bg-black/20 border border-white/10 rounded-lg text-[13px] font-black text-center outline-none focus:border-[#0071e3] transition-all"
                          />
                          <button 
                            type="button"
                            onClick={generateCaptcha}
                            className="p-1.5 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all"
                          >
                            <RefreshCw className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      {isError && (
                        <p className="text-[9px] font-black text-red-400 uppercase tracking-widest mt-2">
                          Retry verification
                        </p>
                      )}
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-3 rounded-2xl font-black text-[14px] shadow-xl shadow-blue-500/10 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                      Subscribe
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3 mb-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#0071e3]" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Global Reach</span>
                  </div>
                  <p className="text-[11px] text-[#94a3b8] font-medium leading-relaxed">
                    Based in San Francisco. Analyzing market signals for enterprise AI since 2023.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Directory Links Grid - Right. Adjusted to 5 columns for Demo section. */}
          <div className="flex-grow">
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-y-12 gap-x-8">
              <div>
                <h4 className="text-[16px] font-bold mb-6">For Buyers</h4>
                <ul className="space-y-4 text-sm text-[#94a3b8]">
                  <li>
                    <button 
                      type="button"
                      onClick={onNeuralMatching} 
                      className="flex items-center gap-2 text-[#0071e3] hover:text-blue-400 transition-colors font-bold group whitespace-nowrap"
                    >
                      <Sparkles className="w-3.5 h-3.5 group-hover:animate-pulse" />
                      Neural Matching
                    </button>
                  </li>
                  <li><button type="button" onClick={onHowToHireClick} className="hover:text-white transition-colors">How to Hire</button></li>
                  <li><button type="button" onClick={onProjectCatalogClick} className="hover:text-white transition-colors">Project Catalog</button></li>
                  <li><button type="button" onClick={handleNewsletterLink} className="hover:text-white transition-colors font-bold text-[#0071e3]">Join Newsletter</button></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-[16px] font-bold mb-6">For Providers</h4>
                <ul className="space-y-4 text-sm text-[#94a3b8]">
                  <li><button type="button" onClick={onListAgency} className="hover:text-white transition-colors text-left font-medium">Get Listed</button></li>
                  <li><button type="button" onClick={onAdvertisingClick} className="hover:text-white transition-colors text-left">Advertising</button></li>
                  <li><button type="button" onClick={onPartnerProgramClick} className="hover:text-white transition-colors text-left">Partner Program</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[16px] font-bold mb-6">Company</h4>
                <ul className="space-y-4 text-sm text-[#94a3b8]">
                  <li><button type="button" onClick={onAboutClick} className="hover:text-white transition-colors">About Us</button></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  <li><button type="button" onClick={onSafetySecurityClick} className="hover:text-white transition-colors">Safety & Security</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[16px] font-bold mb-6">Support</h4>
                <ul className="space-y-4 text-sm text-[#94a3b8]">
                  <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">System Status</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-[16px] font-bold mb-6">Demo</h4>
                <ul className="space-y-4 text-sm text-[#94a3b8]">
                  <li><button type="button" onClick={onLoginClick} className="hover:text-white transition-colors text-left">User Login</button></li>
                  <li><button type="button" onClick={onProviderLogin} className="hover:text-white transition-colors text-left">Provider Free Login</button></li>
                  <li><button type="button" onClick={onProviderVerifiedLogin} className="hover:text-white transition-colors text-left">Provider Verified Login</button></li>
                  <li><button type="button" onClick={onCmsClick} className="hover:text-white transition-colors text-left">CMS</button></li>
                </ul>
              </div>
            </div>

            <div className="mt-16 flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-12 gap-8">
              <div className="flex gap-4">
                {[
                  { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                  { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
                  { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
                  { icon: <Instagram className="w-4 h-4" />, label: "Instagram" }
                ].map((item, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#0071e3] hover:border-[#0071e3] transition-all cursor-pointer group" aria-label={item.label}>
                    <span className="text-[#94a3b8] group-hover:text-white transition-colors">{item.icon}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-end">
                <span className="text-[11px] text-gray-500 font-black uppercase tracking-widest hidden xl:block">Download Native App:</span>
                
                {/* App Store Button */}
                <a 
                  href="#" 
                  className="flex items-center gap-2.5 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-[#0071e3]/50 transition-all group"
                  aria-label="Download on the App Store"
                >
                  <Apple className="w-5 h-5 text-white" />
                  <div className="text-left">
                    <div className="text-[7px] font-black text-gray-400 uppercase leading-none mb-0.5">Download on the</div>
                    <div className="text-[11px] font-black text-white leading-none">App Store</div>
                  </div>
                </a>

                {/* Google Play Button */}
                <a 
                  href="#" 
                  className="flex items-center gap-2.5 px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-[#0071e3]/50 transition-all group"
                  aria-label="Get it on Google Play"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.609 22.186c-.18.23-.281.521-.281.814 0 .11.01.221.03.331l10.454-10.454L21.328 20.3c.31.18.66.279 1.01.279.16 0 .321-.02.481-.06l-9.027-9.027 9.027-9.027c-.16-.04-.321-.06-.481-.06-.35 0-.7.1-1.01.279L13.812 11.123 3.358.669c-.02-.11-.03-.221-.03-.331 0-.293.101-.584.281-.814l.001.29zM14.6 12.8l7.2 7.2c.1.1.2.1.3.1.2 0 .4-.1.5-.2l-8-8zM14.6 11.2l8-8c-.1-.1-.3-.2-.5-.2-.1 0-.2 0-.3.1l-7.2 7.2z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[7px] font-black text-gray-400 uppercase leading-none mb-0.5">Get it on</div>
                    <div className="text-[11px] font-black text-white leading-none">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[12px] text-[#64748b] gap-4">
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <p>© 2025 CoreIndex.AI® Global Inc.</p>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0071e3]" />
            <p className="font-bold">Member of the Global AI Integrity Council</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
