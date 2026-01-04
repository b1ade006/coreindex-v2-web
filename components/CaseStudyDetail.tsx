import React from 'react';
import { 
  ChevronRight, 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  Globe, 
  Cpu, 
  Database, 
  Zap, 
  Lock, 
  Terminal, 
  BarChart3, 
  TrendingUp, 
  ArrowRight,
  Sparkles,
  Layers,
  Activity
} from 'lucide-react';
import { MOCK_PROVIDERS } from '../constants';
import { Provider } from '../types';

interface Props {
  onBack: () => void;
  onViewProvider?: (provider: Provider) => void;
}

const CaseStudyDetail: React.FC<Props> = ({ onBack, onViewProvider }) => {
  const provider = MOCK_PROVIDERS[0]; // NeuralNexus

  const handleProviderClick = () => {
    if (onViewProvider) {
      onViewProvider(provider);
    }
  };

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Immersive Hero Header */}
      <section className="bg-[#1d1d1f] text-white pt-10 pb-20 relative overflow-hidden">
        {/* Abstract background graphics */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500 opacity-5 blur-[100px] rounded-full -ml-48 -mb-48"></div>

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest hover:text-white transition-colors mb-12"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </button>

          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="bg-[#0071e3] text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                Vetted Intelligence
              </div>
              <div className="bg-white/10 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-white/80">
                Fintech
              </div>
              <div className="bg-white/10 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-white/80">
                Enterprise RAG
              </div>
            </div>

            <h1 className="text-[44px] md:text-[64px] font-black tracking-tighter leading-[1.1] mb-8">
              Secure RAG Implementation for <span className="text-[#0071e3]">Sovereign Wealth.</span>
            </h1>

            <div className="flex flex-col sm:flex-row items-center gap-12 pt-8 border-t border-white/10">
              <div 
                className="flex items-center gap-4 group cursor-pointer"
                onClick={handleProviderClick}
              >
                <div className="w-12 h-12 bg-white rounded-xl p-2 flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-blue-500/20 transition-all">
                  <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
                </div>
                <div>
                   <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                     Implementation Partner
                     <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                   </div>
                   <div className="text-[16px] font-black group-hover:text-[#0071e3] transition-colors">{provider.name}</div>
                </div>
              </div>

              <div className="flex items-center gap-10">
                 <div className="h-10 w-px bg-white/10 hidden sm:block"></div>
                 <div>
                    <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Global Accuracy</div>
                    <div className="text-[28px] font-black text-[#0071e3]">94.2%</div>
                 </div>
                 <div>
                    <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Latency</div>
                    <div className="text-[28px] font-black text-[#0071e3]">&lt;180ms</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Detailed Content Deep Dive */}
          <div className="flex-grow space-y-20">
            
            {/* The Challenge */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[11px] font-black uppercase tracking-widest">
                <Zap className="w-3.5 h-3.5" />
                Strategic Challenge
              </div>
              <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight">Processing 1M+ sensitive financial assets without cloud exposure.</h2>
              <p className="text-[18px] text-gray-500 font-medium leading-relaxed">
                The client, a leading sovereign wealth fund, required an intelligent retrieval system for their multi-decade archive of investment research, legal memos, and transaction data. The core difficulty lay in the extreme data sensitivity—standard OpenAI or Anthropic cloud endpoints were strictly prohibited by government oversight.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                <div className="p-6 bg-white border border-gray-100 rounded-2xl">
                  <div className="text-[13px] font-black text-[#1d1d1f] mb-2 uppercase tracking-wide">Legacy Complexity</div>
                  <p className="text-[14px] text-gray-500 leading-relaxed font-medium">Over 15 distinct document formats across 40 years of financial history.</p>
                </div>
                <div className="p-6 bg-white border border-gray-100 rounded-2xl">
                  <div className="text-[13px] font-black text-[#1d1d1f] mb-2 uppercase tracking-wide">Security Threshold</div>
                  <p className="text-[14px] text-gray-500 leading-relaxed font-medium">Zero-trust environment requiring air-gapped on-premise execution.</p>
                </div>
              </div>
            </div>

            {/* The Solution Architecture */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[11px] font-black uppercase tracking-widest">
                <Cpu className="w-3.5 h-3.5" />
                Neural Architecture
              </div>
              <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight">On-premise custom Transformer pipeline with Vectorized metadata.</h2>
              
              {/* Technical Diagram Mockup */}
              <div className="bg-[#1d1d1f] rounded-[32px] p-10 overflow-hidden relative border border-gray-800">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-20 blur-[50px] rounded-full"></div>
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                      <Database className="w-8 h-8 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-[14px] font-black text-white">Unstructured Core</div>
                      <div className="text-[11px] text-gray-500 font-bold uppercase">1.2 TB Repository</div>
                    </div>
                  </div>
                  <ArrowRight className="text-white/20 w-8 h-8 hidden md:block" />
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="w-16 h-16 bg-[#0071e3] rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
                      <Terminal className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-[14px] font-black text-white">Neural Nexus RAG Engine</div>
                      <div className="text-[11px] text-gray-500 font-bold uppercase">Custom BERT-Encoder</div>
                    </div>
                  </div>
                  <ArrowRight className="text-white/20 w-8 h-8 hidden md:block" />
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-amber-400" />
                    </div>
                    <div>
                      <div className="text-[14px] font-black text-white">Semantic UI</div>
                      <div className="text-[11px] text-gray-500 font-bold uppercase">Human-in-the-loop</div>
                    </div>
                  </div>
                </div>
                <div className="mt-12 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6">
                   <div>
                     <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Vector Store</div>
                     <div className="text-[14px] font-black text-white">Milvus (On-Prem)</div>
                   </div>
                   <div>
                     <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Embedding</div>
                     <div className="text-[14px] font-black text-white">Custom Llama-3 8B</div>
                   </div>
                   <div>
                     <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Infra</div>
                     <div className="text-[14px] font-black text-white">H100 Cluster</div>
                   </div>
                   <div>
                     <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Security</div>
                     <div className="text-[14px] font-black text-white">Air-Gapped Proxy</div>
                   </div>
                </div>
              </div>

              <p className="text-[17px] text-gray-500 font-medium leading-relaxed">
                We deployed a proprietary RAG (Retrieval-Augmented Generation) layer that utilizes a dual-path retrieval strategy. High-precision keyword matching is blended with semantic embedding searches to ensure that subtle investment relationships—often missed by generic LLMs—are surfaced with 99% accuracy.
              </p>
            </div>

            {/* The Outcome */}
            <div className="space-y-8 pb-12">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-[11px] font-black uppercase tracking-widest">
                <BarChart3 className="w-3.5 h-3.5" />
                The Impact
              </div>
              <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight">4,000+ Analyst hours saved per quarter.</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
                    <TrendingUp className="w-8 h-8 text-green-500 mb-4" />
                    <div className="text-[32px] font-black text-[#1d1d1f] leading-tight">12x</div>
                    <div className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">Speed Increase</div>
                    <p className="mt-4 text-[14px] text-gray-500 font-medium leading-relaxed">In document review speed compared to previous manual indexing efforts.</p>
                 </div>
                 <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
                    <Layers className="w-8 h-8 text-blue-500 mb-4" />
                    <div className="text-[32px] font-black text-[#1d1d1f] leading-tight">100%</div>
                    <div className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">Data Sovereignty</div>
                    <p className="mt-4 text-[14px] text-gray-500 font-medium leading-relaxed">Zero packets left the secure enterprise perimeter during inference.</p>
                 </div>
                 <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
                    <Activity className="w-8 h-8 text-[#0071e3] mb-4" />
                    <div className="text-[32px] font-black text-[#1d1d1f] leading-tight">&lt;2s</div>
                    <div className="text-[13px] font-bold text-gray-400 uppercase tracking-widest">Search Response</div>
                    <p className="mt-4 text-[14px] text-gray-500 font-medium leading-relaxed">Average retrieval time across 1.2M financial records and archives.</p>
                 </div>
              </div>

              <blockquote className="bg-[#fbfcfd] p-10 rounded-[32px] border-l-4 border-[#0071e3] italic text-[20px] font-medium text-gray-600 leading-relaxed shadow-sm">
                "The NeuralNexus implementation has completely transformed how our sovereign strategy team interacts with legacy data. What used to take a team of interns two weeks now takes an analyst thirty seconds."
                <footer className="mt-6 not-italic">
                  <div className="text-[14px] font-black text-[#1d1d1f]">Director of Data Strategy</div>
                  <div className="text-[12px] font-bold text-gray-400 uppercase tracking-widest">Global Asset Management</div>
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Sticky Sidebar Info */}
          <div className="lg:w-80 shrink-0 space-y-8">
            <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm sticky top-32">
              <h3 className="text-[16px] font-black text-[#1d1d1f] mb-6 uppercase tracking-wider border-b border-gray-50 pb-4">Project Vitals</h3>
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Primary Domain</span>
                  <div className="text-[15px] font-bold text-[#1d1d1f]">Investment Banking</div>
                </div>

                <div>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Technical Audit Status</span>
                  <div className="flex items-center gap-2 text-green-600 font-bold text-[14px]">
                    <CheckCircle2 className="w-4 h-4" />
                    Passed Audit 100%
                  </div>
                </div>

                <div 
                  className="group cursor-pointer p-3 -mx-3 rounded-2xl hover:bg-gray-50 transition-colors"
                  onClick={handleProviderClick}
                >
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Vetted Partner</span>
                  <div className="flex items-center justify-between">
                    <div className="text-[15px] font-bold text-[#0071e3] group-hover:underline">{provider.name}</div>
                    <ChevronRight className="w-4 h-4 text-[#0071e3] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1.5">Tech Stack</span>
                  <div className="flex flex-wrap gap-2">
                    {['PyTorch', 'Milvus', 'Ray', 'CUDA'].map(t => (
                      <span key={t} className="px-2.5 py-1 bg-gray-50 rounded-lg text-[11px] font-bold text-[#1d1d1f] border border-gray-100">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50">
                   <button className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-4 rounded-xl font-black text-[13px] shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 group">
                      Request Similar Audit
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[50px] rounded-full"></div>
               <Globe className="w-10 h-10 mb-6 opacity-40" />
               <h4 className="text-[20px] font-black leading-tight mb-4">Enterprise AI Matching</h4>
               <p className="text-[13px] text-white/70 font-medium mb-8">
                 Looking for a partner with deep expertise in Sovereign Finance or RAG security?
               </p>
               <button className="w-full bg-white text-blue-700 py-3 rounded-xl font-black text-[12px] uppercase tracking-widest transition-all hover:bg-blue-50">
                 Speak with an Analyst
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Cross-Sell */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-[32px] font-black text-[#1d1d1f] tracking-tight">Related Proof Points</h2>
              <p className="text-[16px] text-gray-500 font-medium">More technical successes in private infrastructure.</p>
            </div>
            <button className="text-[14px] font-black text-[#0071e3] hover:underline flex items-center gap-1 group">
              View Directory
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-[#fcfcfd] border border-gray-100 p-8 rounded-[40px] hover:shadow-xl transition-all cursor-pointer">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[9px] font-black uppercase tracking-widest mb-6">
                  Healthcare
               </div>
               <h3 className="text-[24px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors mb-4">AI-Augmented Radiology for Oncology</h3>
               <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-8">Diagnostic speed increased by 35% with Zero-Shot classification.</p>
               <div className="flex items-center gap-2 text-[14px] font-black text-[#1d1d1f]">
                 View Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </div>
            </div>
            <div className="group bg-[#fcfcfd] border border-gray-100 p-8 rounded-[40px] hover:shadow-xl transition-all cursor-pointer">
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[9px] font-black uppercase tracking-widest mb-6">
                  Legal
               </div>
               <h3 className="text-[24px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors mb-4">Automated M&A Due Diligence Suite</h3>
               <p className="text-[15px] text-gray-500 font-medium leading-relaxed mb-8">Saving paralegal teams 12,000 hours per acquisition cycle.</p>
               <div className="flex items-center gap-2 text-[14px] font-black text-[#1d1d1f]">
                 View Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetail;