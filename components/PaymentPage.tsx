import React, { useState } from 'react';
import { ShieldCheck, Lock, CreditCard, CheckCircle2, ChevronRight, ArrowRight, Shield, Award, Star, Sparkles, Rocket } from 'lucide-react';

interface PaymentPageProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ onSuccess, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cardName, setCardName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center p-6">
        <div className="max-w-[600px] w-full text-center space-y-10 animate-in zoom-in-95 duration-700">
          <div className="relative mx-auto w-32 h-32">
             <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-20"></div>
             <div className="relative bg-[#0071e3] text-white w-32 h-32 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/40">
                <ShieldCheck className="w-16 h-16" />
             </div>
             <div className="absolute -top-2 -right-2 bg-amber-400 text-white p-2 rounded-full shadow-lg animate-bounce">
                <Star className="w-6 h-6 fill-current" />
             </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-[#0071e3] rounded-full text-[12px] font-black uppercase tracking-widest mb-6">
              <Sparkles className="w-4 h-4" />
              Upgrade Successful
            </div>
            <h1 className="text-[42px] font-black text-[#1d1d1f] tracking-tighter leading-tight mb-4">
              Welcome to the <span className="text-[#0071e3]">Verified Elite.</span>
            </h1>
            <p className="text-[18px] text-gray-500 font-medium max-w-md mx-auto leading-relaxed">
              Your transaction was successful. NeuralNexus Systems is now CoreIndex Verified.
            </p>
          </div>

          <div className="bg-[#fbfcfd] border border-gray-100 rounded-[32px] p-8 text-left space-y-4 shadow-inner">
             <h3 className="text-[13px] font-black text-gray-400 uppercase tracking-widest mb-2">Unlocked Features:</h3>
             {[
               "Verified Partner Badge active on listing",
               "Top-tier priority in search results",
               "Access to Enterprise Intent Analytics",
               "Dedicated CoreIndex Success Manager"
             ].map((feature, i) => (
               <div key={i} className="flex items-center gap-3">
                 <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                 <span className="text-[14px] font-bold text-[#1d1d1f]">{feature}</span>
               </div>
             ))}
          </div>

          <button 
            onClick={onSuccess}
            className="w-full py-5 bg-[#1d1d1f] hover:bg-black text-white rounded-2xl font-black text-[17px] shadow-2xl shadow-gray-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 group"
          >
            Access Verified Dashboard
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-[12px] text-gray-400 font-medium">
            A copy of your receipt has been sent to your work email.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fbfcfd] min-h-screen pt-12 pb-24">
      <div className="max-w-[1100px] mx-auto px-6">
        
        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-[13px] font-black text-gray-400 uppercase tracking-widest">Account</span>
          </div>
          <div className="w-12 h-px bg-gray-200"></div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#0071e3] flex items-center justify-center text-white ring-4 ring-blue-100">
              <span className="text-[13px] font-black">2</span>
            </div>
            <span className="text-[13px] font-black text-[#1d1d1f] uppercase tracking-widest">Payment</span>
          </div>
          <div className="w-12 h-px bg-gray-200"></div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
              <span className="text-[13px] font-black">3</span>
            </div>
            <span className="text-[13px] font-black text-gray-400 uppercase tracking-widest">Activation</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Checkout Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-[32px] border border-gray-100 p-8 md:p-10 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-5 blur-[60px] rounded-full -mr-16 -mt-16"></div>
              
              <div className="flex items-center justify-between mb-10 relative z-10">
                <div>
                  <h2 className="text-[28px] font-black text-[#1d1d1f] tracking-tight">Secure Checkout</h2>
                  <p className="text-[14px] text-gray-500 font-medium">Verify your agency and join the elite directory.</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
                  <ShieldCheck className="w-4 h-4 text-[#0071e3]" />
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">SSL Encrypted</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Name on Card</label>
                  <input 
                    required
                    type="text" 
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className="w-full px-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Card Information</label>
                  <div className="relative">
                    <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      required
                      type="text" 
                      placeholder="XXXX XXXX XXXX XXXX"
                      className="w-full pl-13 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <input 
                      required
                      type="text" 
                      placeholder="MM / YY"
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                    />
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input 
                        required
                        type="text" 
                        placeholder="CVC"
                        className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl text-[14px] font-bold outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-start gap-4">
                  <Shield className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
                  <p className="text-[12px] text-[#0071e3] font-medium leading-relaxed">
                    Your payment information is handled by a Tier-1 processor. CoreIndex does not store your full card details.
                  </p>
                </div>

                <button 
                  disabled={isProcessing}
                  className="w-full py-5 bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-2xl font-black text-[16px] shadow-2xl shadow-blue-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 animate-shine"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      Authorizing Verification...
                    </>
                  ) : (
                    <>
                      Pay $499.00 & Get Verified
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <button onClick={onCancel} className="text-[13px] font-bold text-gray-400 hover:text-gray-600 px-6 flex items-center gap-2">
              <ChevronRight className="w-4 h-4 rotate-180" />
              Back to plans
            </button>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
              <h3 className="text-[18px] font-black text-[#1d1d1f] mb-8">Plan Summary</h3>
              
              <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl mb-8">
                <div className="w-12 h-12 bg-[#0071e3] rounded-xl flex items-center justify-center text-white shadow-lg">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="flex-grow">
                  <h4 className="text-[15px] font-black text-[#1d1d1f]">CoreIndex Verified</h4>
                  <p className="text-[12px] text-gray-500 font-medium">Annual Subscription</p>
                </div>
                <div className="text-right">
                  <span className="text-[16px] font-black text-[#1d1d1f]">$499.00</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-[14px] font-medium text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-[#1d1d1f] font-bold">$499.00</span>
                </div>
                <div className="flex justify-between text-[14px] font-medium text-gray-500">
                  <span>Setup Fee</span>
                  <span className="text-green-600 font-bold">$0.00 (Waived)</span>
                </div>
                <div className="h-px bg-gray-100 my-2"></div>
                <div className="flex justify-between text-[20px] font-black text-[#1d1d1f]">
                  <span>Total Due</span>
                  <span>$499.00</span>
                </div>
              </div>

              <div className="p-6 bg-[#1d1d1f] rounded-2xl text-white">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-[#ffb33e] fill-current" />)}
                </div>
                <blockquote className="text-[14px] font-bold italic mb-4 leading-relaxed">
                  "The Verified badge was the single biggest driver of enterprise trust for our sales team last quarter."
                </blockquote>
                <div className="text-[11px] font-black text-[#0071e3] uppercase tracking-widest">
                  — CEO, Synthetix AI
                </div>
              </div>
            </div>

            <div className="px-4">
              <h4 className="text-[13px] font-black text-[#1d1d1f] flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-[#0071e3]" />
                Verification Benefits
              </h4>
              <ul className="space-y-3">
                {[
                  "Verified Badge on public profile",
                  "Priority ranking in search results",
                  "Verified Technical Audit reports",
                  "365-day lead analytics",
                  "Dedicated success manager"
                ].map((text, i) => (
                  <li key={i} className="flex gap-3 text-[12px] text-gray-500 font-medium leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;