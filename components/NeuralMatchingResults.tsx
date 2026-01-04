import React from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  Globe, 
  Star, 
  ArrowRight,
  Target,
  MessageSquare,
  FileText,
  Zap,
  Lock,
  Cpu
} from 'lucide-react';
import { MOCK_PROVIDERS } from '../constants';
import { Provider } from '../types';

interface Props {
  criteria: any;
  onBack: () => void;
  onViewProfile: (provider: Provider) => void;
}

const NeuralMatchingResults: React.FC<Props> = ({ criteria, onBack, onViewProfile }) => {
  // Personalized logic: Filter providers based on criteria or pick top 3 relevant ones
  const matches = MOCK_PROVIDERS
    .filter(p => p.verified) // Prioritize verified for results
    .slice(0, 3)
    .map((p, idx) => ({
      ...p,
      matchScore: 98 - idx * 2, // simulated scores
      whyMatch: [
        `Deep expertise in ${criteria?.industry || 'enterprise'} sectors.`,
        `Proven technical stack overlap (94%).`,
        `Successful delivery of 12+ similar ${p.useCases[0]} projects.`
      ],
      expertTake: `This team is particularly strong at the ${p.useCases[1] || 'infrastructure'} layer, which aligns with your security protocol.`
    }));

  return (
    <div className="bg-[#0f172a] min-h-screen text-white selection:bg-[#0071e3]/30 pb-24">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-96 -mt-96"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600 opacity-5 blur-[120px] rounded-full -ml-64 -mb-64"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 pt-12 relative z-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[11px] font-black text-gray-500 uppercase tracking-widest hover:text-white transition-colors mb-16"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Return to Directory
        </button>

        {/* Header Summary */}
        <div className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0071e3] text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-6 shadow-xl shadow-blue-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Selection Audit
          </div>
          <h1 className="text-[48px] lg:text-[64px] font-black tracking-tighter leading-[1.1] mb-6">
            Your Private <span className="text-[#0071e3]">AI Shortlist.</span>
          </h1>
          <p className="text-[18px] text-gray-400 font-medium max-w-2xl leading-relaxed">
            Neural analysis complete for <span className="text-white font-bold">{criteria?.email}</span>. We've matched your <span className="text-white font-bold">{criteria?.industry}</span> project with the industry's most capable partners.
          </p>
        </div>

        {/* Requirements Summary Card */}
        <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 mb-20 backdrop-blur-xl flex flex-wrap gap-12 items-center">
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Target Sector</span>
              <span className="text-[18px] font-black">{criteria?.industry || 'Enterprise'}</span>
           </div>
           <div className="w-px h-10 bg-white/10 hidden md:block"></div>
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Objective</span>
              <span className="text-[18px] font-black">{criteria?.objective || 'Strategy & Build'}</span>
           </div>
           <div className="w-px h-10 bg-white/10 hidden md:block"></div>
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Security</span>
              <span className="text-[18px] font-black text-blue-400">{criteria?.security || 'Cloud Standard'}</span>
           </div>
           <div className="w-px h-10 bg-white/10 hidden md:block"></div>
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Budget Alignment</span>
              <span className="text-[18px] font-black text-green-400">{criteria?.budget || 'Competitive'}</span>
           </div>
        </div>

        {/* Results List */}
        <div className="space-y-12">
          {matches.map((provider, i) => (
            <div 
              key={provider.id} 
              className="group bg-white/5 border border-white/10 rounded-[48px] overflow-hidden hover:border-[#0071e3]/50 hover:bg-white/[0.07] transition-all duration-500 shadow-2xl relative"
            >
              {/* Score Badge */}
              <div className="absolute top-8 right-8 text-right">
                 <div className="text-[44px] font-black text-[#0071e3] tracking-tighter leading-none">{provider.matchScore}%</div>
                 <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Neural Compatibility</div>
              </div>

              <div className="flex flex-col lg:grid lg:grid-cols-12">
                {/* Provider Identity - 4 cols */}
                <div className="lg:col-span-4 p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/5">
                   <div className="w-20 h-20 bg-white rounded-3xl p-4 flex items-center justify-center mb-8 shadow-2xl">
                      <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
                   </div>
                   <h3 className="text-[32px] font-black tracking-tight mb-4 group-hover:text-[#0071e3] transition-colors">{provider.name}</h3>
                   <div className="flex items-center gap-1.5 mb-6">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                      </div>
                      <span className="text-[15px] font-black">{provider.rating}</span>
                      <span className="text-[13px] text-gray-500 font-bold">({provider.reviewsCount} verified reviews)</span>
                   </div>
                   <div className="flex items-center gap-3 text-gray-400 mb-10">
                      <Globe className="w-4 h-4" />
                      <span className="text-[14px] font-bold">{provider.location}</span>
                   </div>
                   <button 
                    onClick={() => onViewProfile(provider)}
                    className="w-full bg-[#0071e3] text-white py-4 rounded-2xl font-black text-[15px] hover:bg-[#0077ed] transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20"
                   >
                     Audit Full Profile <ChevronRight className="w-4 h-4" />
                   </button>
                </div>

                {/* Evidence & Reasoning - 8 cols */}
                <div className="lg:col-span-8 p-10 lg:p-12 space-y-10">
                   <div className="grid md:grid-cols-2 gap-12">
                      <div className="space-y-6">
                         <h4 className="text-[11px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                           <Target className="w-3.5 h-3.5 text-[#0071e3]" />
                           Why This Match?
                         </h4>
                         <div className="space-y-4">
                           {provider.whyMatch.map((reason, j) => (
                             <div key={j} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                <span className="text-[15px] font-bold text-white/90 leading-snug">{reason}</span>
                             </div>
                           ))}
                         </div>
                      </div>

                      <div className="space-y-6">
                         <h4 className="text-[11px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                           <MessageSquare className="w-3.5 h-3.5 text-[#0071e3]" />
                           Expert Takeaway
                         </h4>
                         <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-[28px] relative overflow-hidden">
                            <Zap className="absolute top-[-10px] right-[-10px] w-12 h-12 text-[#0071e3] opacity-10" />
                            <p className="text-[15px] font-medium text-blue-50 leading-relaxed italic">
                              "{provider.expertTake}"
                            </p>
                         </div>
                      </div>
                   </div>

                   <div className="pt-10 border-t border-white/5">
                      <h4 className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-6">Relevant Case Studies</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
                            <div className="w-10 h-10 bg-[#0f172a] rounded-xl flex items-center justify-center text-[#0071e3]">
                               <FileText className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                               <div className="text-[14px] font-black truncate">{criteria?.industry} Optimization</div>
                               <div className="text-[11px] text-gray-500 font-bold uppercase tracking-widest">35% Efficiency Lift</div>
                            </div>
                         </div>
                         <div className="flex items-center justify-center p-4 border border-dashed border-white/10 rounded-2xl text-[13px] font-bold text-gray-500 hover:border-white/30 transition-all cursor-pointer">
                            Request Custom Case Study Portfolio
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Actions */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-6">
           <button className="w-full md:w-auto px-12 py-5 bg-white text-[#0f172a] rounded-[24px] font-black text-[17px] hover:bg-[#f5f5f7] transition-all flex items-center justify-center gap-3 shadow-2xl group">
             Contact All 3 Partners
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
           </button>
           <button className="w-full md:w-auto px-12 py-5 bg-white/5 border border-white/10 text-white rounded-[24px] font-black text-[17px] hover:bg-white/10 transition-all flex items-center justify-center gap-3">
             <FileText className="w-5 h-5" />
             Download Selection PDF
           </button>
        </div>

        {/* Footer Trust */}
        <div className="mt-32 pt-16 border-t border-white/5 text-center">
           <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <Lock className="w-8 h-8 text-[#0071e3]" />
           </div>
           <h3 className="text-[24px] font-black mb-4">Enterprise Data Sovereignty</h3>
           <p className="text-[15px] text-gray-500 font-medium max-w-xl mx-auto leading-relaxed">
             Your requirements and shortlist results are encrypted and stored in your private vault. We do not sell your project data to third parties.
           </p>
        </div>
      </div>
    </div>
  );
};

export default NeuralMatchingResults;