import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight,
  ChevronRight, 
  CheckCircle2, 
  Search, 
  Cpu, 
  Globe, 
  Zap, 
  ShieldCheck, 
  Database,
  Users,
  Target,
  BarChart3,
  Terminal,
  Lock,
  MessageSquare
} from 'lucide-react';
import { INDUSTRIES, USE_CASES } from '../constants';

interface Props {
  onBack: () => void;
  onComplete?: (data: any) => void;
}

const NeuralMatchingLanding: React.FC<Props> = ({ onBack, onComplete }) => {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    industry: '',
    objective: '',
    description: '',
    budget: '',
    security: 'Standard Cloud',
    email: ''
  });

  const [simulatedMetrics, setSimulatedMetrics] = useState({
    scanned: 1842,
    filtering: 0,
    matches: 0
  });

  useEffect(() => {
    if (step === 2) {
      const interval = setInterval(() => {
        setSimulatedMetrics(prev => ({
          ...prev,
          filtering: Math.min(prev.filtering + 5, 100),
          matches: Math.floor(Math.random() * 5) + 3
        }));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      setIsProcessing(true);
      setTimeout(() => {
        // Success would normally trigger results, but for now we'll just show a success state
        setStep(4);
        setIsProcessing(false);
      }, 2000);
    }
  };

  const industries = INDUSTRIES.map(i => i.name);
  const objectives = [
    "Build a new AI product MVP",
    "Scale an existing ML pipeline",
    "Enterprise RAG implementation",
    "Technical Debt Audit",
    "Custom Transformer Fine-tuning"
  ];

  return (
    <div className="bg-[#0f172a] min-h-screen text-white selection:bg-[#0071e3]/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0071e3] opacity-5 blur-[150px] rounded-full -mr-96 -mt-96"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600 opacity-5 blur-[120px] rounded-full -ml-64 -mb-64"></div>
        {/* Animated Grid lines */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-24 relative z-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[11px] font-black text-gray-500 uppercase tracking-widest hover:text-white transition-colors mb-16"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Directory
        </button>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Main Flow Content */}
          <div className="lg:col-span-7">
            {step < 4 ? (
              <div className="space-y-12">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0071e3] text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
                    <Sparkles className="w-3.5 h-3.5" />
                    Neural Matcher Beta
                  </div>
                  <h1 className="text-[48px] lg:text-[64px] font-black tracking-tighter leading-[1.1]">
                    The intelligence layer for your <br /><span className="text-[#0071e3]">AI Selection.</span>
                  </h1>
                  <p className="text-[18px] text-gray-400 font-medium leading-relaxed max-w-xl">
                    Describe your project vision. Our neural selection engine audits technical profiles to find your perfect implementation partner.
                  </p>
                </div>

                {/* Progress Indicators */}
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map(i => (
                    <div 
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        step >= i ? 'w-12 bg-[#0071e3]' : 'w-6 bg-white/10'
                      }`}
                    />
                  ))}
                </div>

                <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12 backdrop-blur-xl shadow-2xl">
                  {step === 1 && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                       <div className="space-y-6">
                          <label className="text-[12px] font-black text-gray-500 uppercase tracking-widest block">Project Context</label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-3">
                                <span className="text-[14px] font-bold text-white/80">Primary Industry</span>
                                <select 
                                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 font-bold outline-none focus:border-[#0071e3] transition-all appearance-none text-white"
                                  value={formData.industry}
                                  onChange={(e) => setFormData({...formData, industry: e.target.value})}
                                >
                                  <option value="">Select Industry</option>
                                  {industries.map(i => <option key={i} value={i}>{i}</option>)}
                                </select>
                             </div>
                             <div className="space-y-3">
                                <span className="text-[14px] font-bold text-white/80">Goal</span>
                                <select 
                                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 font-bold outline-none focus:border-[#0071e3] transition-all appearance-none text-white"
                                  value={formData.objective}
                                  onChange={(e) => setFormData({...formData, objective: e.target.value})}
                                >
                                  <option value="">Select Objective</option>
                                  {objectives.map(o => <option key={o} value={o}>{o}</option>)}
                                </select>
                             </div>
                          </div>
                       </div>
                       
                       <div className="space-y-6">
                          <label className="text-[12px] font-black text-gray-500 uppercase tracking-widest block">Technical Requirement (Natural Language)</label>
                          <textarea 
                            rows={4}
                            placeholder="e.g. 'We need a team experienced in fine-tuning Llama-3 for high-security healthcare diagnostics using on-prem clusters...'"
                            className="w-full bg-white/5 border border-white/10 rounded-[28px] px-6 py-5 font-medium outline-none focus:border-[#0071e3] transition-all resize-none text-white placeholder:text-gray-600"
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                          />
                       </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                       <div className="space-y-6">
                          <label className="text-[12px] font-black text-gray-500 uppercase tracking-widest block">Financial & Time Scope</label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div className="space-y-3">
                                <span className="text-[14px] font-bold text-white/80">Anticipated Budget</span>
                                <select 
                                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 font-bold outline-none focus:border-[#0071e3] transition-all appearance-none text-white"
                                  value={formData.budget}
                                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                                >
                                  <option value="">Select Range</option>
                                  <option>$10k - $25k</option>
                                  <option>$25k - $50k</option>
                                  <option>$50k - $100k</option>
                                  <option>$100k - $250k</option>
                                  <option>$250k+</option>
                                </select>
                             </div>
                             <div className="space-y-3">
                                <span className="text-[14px] font-bold text-white/80">Security Protocol</span>
                                <select 
                                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 font-bold outline-none focus:border-[#0071e3] transition-all appearance-none text-white"
                                  value={formData.security}
                                  onChange={(e) => setFormData({...formData, security: e.target.value})}
                                >
                                  <option>Standard Cloud</option>
                                  <option>Private Virtual Cloud (VPC)</option>
                                  <option>Full On-Prem / Air-Gapped</option>
                                </select>
                             </div>
                          </div>
                       </div>

                       <div className="p-6 bg-[#0071e3]/10 border border-[#0071e3]/20 rounded-[28px] flex items-start gap-4">
                          <ShieldCheck className="w-6 h-6 text-[#0071e3] shrink-0 mt-1" />
                          <div>
                            <h4 className="text-[15px] font-black text-white mb-1">Security Audit Enabled</h4>
                            <p className="text-[13px] text-gray-400 font-medium leading-relaxed">
                              Our matching engine will only surface providers with audited compliance records matching your security protocol.
                            </p>
                          </div>
                       </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
                       <div className="text-center space-y-4">
                          <div className="w-20 h-20 bg-[#0071e3] rounded-[32px] flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/30 animate-pulse">
                             <CheckCircle2 className="w-10 h-10 text-white" />
                          </div>
                          <h3 className="text-[24px] font-black text-white tracking-tight">Requirement Finalized</h3>
                          <p className="text-[15px] text-gray-400 font-medium">Please enter your work email to receive the full technical audit and shortlist.</p>
                       </div>
                       
                       <div className="max-w-sm mx-auto space-y-4">
                          <div className="relative">
                             <Terminal className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                             <input 
                               type="email" 
                               placeholder="alex@enterprise.com" 
                               className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-5 py-4 font-bold outline-none focus:border-[#0071e3] transition-all text-white"
                               value={formData.email}
                               onChange={(e) => setFormData({...formData, email: e.target.value})}
                             />
                          </div>
                          <div className="flex items-center gap-3 px-1 text-[11px] text-gray-500 font-bold uppercase tracking-widest">
                             <Lock className="w-3 h-3" />
                             End-to-End Encrypted Data
                          </div>
                       </div>
                    </div>
                  )}

                  <div className="mt-12 flex justify-between items-center pt-8 border-t border-white/5">
                    <button 
                      onClick={() => setStep(Math.max(1, step - 1))}
                      className={`text-[13px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors ${step === 1 ? 'invisible' : ''}`}
                    >
                      Back
                    </button>
                    <button 
                      onClick={handleNext}
                      disabled={isProcessing || (step === 1 && (!formData.industry || !formData.objective)) || (step === 3 && !formData.email)}
                      className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-2xl shadow-blue-500/20 transition-all active:scale-[0.98] flex items-center gap-2 disabled:opacity-30"
                    >
                      {isProcessing ? 'Processing Engine...' : step === 3 ? 'Generate Matches' : 'Next Step'}
                      {!isProcessing && <ChevronRight className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Step 4: Success State */
              <div className="space-y-12 animate-in zoom-in-95 duration-700">
                <div className="bg-white/5 border border-[#0071e3]/30 rounded-[48px] p-12 text-center backdrop-blur-2xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071e3] opacity-10 blur-[80px] rounded-full"></div>
                   
                   <div className="w-24 h-24 bg-[#0071e3] rounded-[40px] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-500/40 relative">
                      <div className="absolute inset-0 bg-blue-400 rounded-[40px] animate-ping opacity-20"></div>
                      <Target className="w-12 h-12 text-white" />
                   </div>
                   
                   <h2 className="text-[36px] md:text-[48px] font-black text-white tracking-tighter leading-tight mb-4">Matching Complete.</h2>
                   <p className="text-[18px] text-gray-400 font-medium max-w-md mx-auto mb-10">
                     We've analyzed your project and identified <span className="text-[#0071e3] font-bold">3 elite partners</span> that exceed your technical criteria.
                   </p>

                   <div className="grid gap-4 max-w-sm mx-auto mb-12">
                      {[
                        "Sector expertise validated (100%)",
                        "Technical stack verified (94%)",
                        "Budget alignment confirmed",
                        "Security protocols audited"
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 text-left p-4 bg-white/5 rounded-2xl border border-white/5">
                           <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                           <span className="text-[14px] font-bold text-white/90">{item}</span>
                        </div>
                      ))}
                   </div>

                   <button 
                    onClick={() => onComplete?.(formData)}
                    className="w-full bg-white text-[#1d1d1f] py-5 rounded-[24px] font-black text-[17px] hover:bg-[#f5f5f7] transition-all flex items-center justify-center gap-3 group shadow-2xl"
                   >
                     Access Private Selection
                     <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                   </button>
                   
                   <p className="mt-6 text-[12px] text-gray-500 font-bold uppercase tracking-widest">A copy has been sent to your dashboard</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Metrics & Engine Status */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
            <div className="bg-[#1d1d1f] border border-white/10 rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8">
                  <BarChart3 className="w-5 h-5 text-blue-500 opacity-50" />
               </div>
               
               <h3 className="text-[16px] font-black uppercase tracking-widest text-gray-500 mb-8">Selection Engine Status</h3>
               
               <div className="space-y-8">
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-[13px] font-bold text-white">Candidates Scanned</span>
                      <span className="text-[20px] font-black text-[#0071e3] font-mono">{simulatedMetrics.scanned}</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-[#0071e3] transition-all duration-1000" style={{ width: '100%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-[13px] font-bold text-white">Requirement Analysis</span>
                      <span className="text-[20px] font-black text-[#0071e3] font-mono">{simulatedMetrics.filtering}%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-[#0071e3] transition-all" style={{ width: `${simulatedMetrics.filtering}%` }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-[13px] font-bold text-white">Precision Threshold</span>
                      <span className="text-[20px] font-black text-green-500 font-mono">99.8%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-green-500" style={{ width: '99%' }}></div>
                    </div>
                  </div>
               </div>

               <div className="mt-12 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-4 text-gray-500">
                     <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full border-2 border-[#1d1d1f] bg-gray-800 flex items-center justify-center text-[10px] font-black">
                            {String.fromCharCode(64 + i)}
                          </div>
                        ))}
                     </div>
                     <p className="text-[11px] font-bold">128 companies matched this hour</p>
                  </div>
               </div>
            </div>

            <div className="bg-blue-600/10 border border-blue-500/20 rounded-[32px] p-8">
               <h4 className="text-[15px] font-black text-white mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#0071e3]" />
                  Neutral Integrity
               </h4>
               <p className="text-[13px] text-gray-400 font-medium leading-relaxed">
                  Our neural matcher is strictly non-sponsored. Partners are selected based on technical evidence, client satisfaction, and sector expertise. We do not accept payment for placement in selection results.
               </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                  <Users className="w-5 h-5 text-purple-400 mb-2" />
                  <div className="text-[18px] font-black text-white">42k+</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Inquiries Routed</div>
               </div>
               <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                  <MessageSquare className="w-5 h-5 text-amber-400 mb-2" />
                  <div className="text-[18px] font-black text-white">15min</div>
                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Avg Response</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeuralMatchingLanding;