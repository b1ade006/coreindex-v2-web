
import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Zap, 
  TrendingUp, 
  Users, 
  Target, 
  ChevronRight, 
  Plus, 
  X, 
  CheckCircle2, 
  Sparkles, 
  Info,
  ShieldCheck,
  Star,
  Activity,
  ArrowRight,
  PieChart,
  Layers,
  Cpu,
  Globe,
  Building2,
  Filter
} from 'lucide-react';
import { USE_CASES, INDUSTRIES } from '../constants';

interface Props {
  onBack: () => void;
}

interface Keyword {
  name: string;
  volume: string;
  difficulty: 'Low' | 'Medium' | 'High';
  price: number;
  type?: 'keyword' | 'capability' | 'sector';
}

const ProviderSponsorship: React.FC<Props> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'search' | 'capabilities' | 'sectors'>('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState<Keyword[]>([]);
  const [monthlyBudget, setMonthlyBudget] = useState(1500);
  const [isLaunching, setIsLaunching] = useState(false);
  const [success, setSuccess] = useState(false);

  const suggestedKeywords: Keyword[] = [
    { name: "Generative AI Healthcare", volume: "2.4k", difficulty: "High", price: 245, type: 'keyword' },
    { name: "RAG Implementation Services", volume: "1.8k", difficulty: "Medium", price: 180, type: 'keyword' },
    { name: "Custom LLM Fine-tuning", volume: "3.2k", difficulty: "High", price: 320, type: 'keyword' },
    { name: "Enterprise AI Security", volume: "900", difficulty: "Medium", price: 150, type: 'keyword' },
    { name: "Computer Vision Logistics", volume: "1.1k", difficulty: "Low", price: 85, type: 'keyword' },
    { name: "Agentic Workflows Consulting", volume: "1.5k", difficulty: "High", price: 210, type: 'keyword' },
  ];

  const capabilityKeywords: Keyword[] = useMemo(() => 
    USE_CASES.map(uc => ({
      name: uc.name,
      volume: "High",
      difficulty: "High",
      price: 250,
      type: 'capability'
    })), []);

  const sectorKeywords: Keyword[] = useMemo(() => 
    INDUSTRIES.map(ind => ({
      name: ind.name,
      volume: "Medium",
      difficulty: "Medium",
      price: 150,
      type: 'sector'
    })), []);

  const filteredItems = useMemo(() => {
    let source = suggestedKeywords;
    if (activeTab === 'capabilities') source = capabilityKeywords;
    if (activeTab === 'sectors') source = sectorKeywords;

    if (!searchQuery) return source;
    return source.filter(k => k.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery, activeTab, suggestedKeywords, capabilityKeywords, sectorKeywords]);

  const toggleKeyword = (keyword: Keyword) => {
    const exists = selectedKeywords.find(k => k.name === keyword.name);
    if (exists) {
      setSelectedKeywords(prev => prev.filter(k => k.name !== keyword.name));
    } else {
      setSelectedKeywords(prev => [...prev, keyword]);
    }
  };

  const handleLaunch = () => {
    setIsLaunching(true);
    setTimeout(() => {
      setIsLaunching(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6">
        <div className="max-w-[500px] w-full text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-[#0071e3] rounded-[40px] flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/40 relative">
             <div className="absolute inset-0 bg-blue-400 rounded-[40px] animate-ping opacity-20"></div>
             <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <div>
            <h1 className="text-[32px] font-black tracking-tight mb-4">Campaign Activated</h1>
            <p className="text-gray-400 text-[16px] leading-relaxed">
              Your sponsorships are being indexed. Your agency will appear as a <span className="text-white font-bold">Premium Partner</span> in relevant categories and searches starting within 2 hours.
            </p>
          </div>
          <button 
            onClick={onBack}
            className="w-full bg-white text-[#0f172a] py-5 rounded-2xl font-black text-[15px] hover:bg-gray-100 transition-all shadow-xl"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfcfd] min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 h-16 sticky top-0 z-[100] px-8 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-[#0071e3] transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-gray-100"></div>
          <h1 className="text-[15px] font-black tracking-tight text-[#1d1d1f]">Keyword & Node Sponsorship</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0071e3]" />
            <span className="text-[11px] font-black text-[#0071e3] uppercase">Verified Provider Access</span>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-8 py-10">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Selection Area - 8 cols */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071e3] opacity-5 blur-[80px] rounded-full -mr-32 -mt-32"></div>
               <div className="relative z-10">
                  <h2 className="text-[28px] font-black text-[#1d1d1f] tracking-tight mb-2">Configure Target Placements</h2>
                  <p className="text-gray-500 font-medium mb-8 max-w-xl">Choose specific keywords, technical capabilities, or industry sectors where you want your agency to be the primary recommended partner.</p>
                  
                  {/* Selection Tabs */}
                  <div className="flex gap-1 bg-gray-100 p-1 rounded-2xl mb-8 w-fit">
                    <button 
                      onClick={() => setActiveTab('search')}
                      className={`px-6 py-2.5 rounded-xl text-[13px] font-black transition-all flex items-center gap-2 ${activeTab === 'search' ? 'bg-white text-[#1d1d1f] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <Search className="w-4 h-4" />
                      Search Keywords
                    </button>
                    <button 
                      onClick={() => setActiveTab('capabilities')}
                      className={`px-6 py-2.5 rounded-xl text-[13px] font-black transition-all flex items-center gap-2 ${activeTab === 'capabilities' ? 'bg-white text-[#1d1d1f] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <Layers className="w-4 h-4" />
                      All Capabilities
                    </button>
                    <button 
                      onClick={() => setActiveTab('sectors')}
                      className={`px-6 py-2.5 rounded-xl text-[13px] font-black transition-all flex items-center gap-2 ${activeTab === 'sectors' ? 'bg-white text-[#1d1d1f] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <Building2 className="w-4 h-4" />
                      Industry Sectors
                    </button>
                  </div>

                  <div className="relative mb-8">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text"
                      placeholder={activeTab === 'search' ? "Search custom keywords..." : `Filter ${activeTab}...`}
                      className="w-full bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-2xl pl-13 pr-5 py-4 font-bold outline-none transition-all shadow-inner"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    <div className="grid grid-cols-12 px-6 py-2 text-[10px] font-black text-gray-400 uppercase tracking-widest sticky top-0 bg-white z-10">
                       <div className="col-span-6">Placement Node</div>
                       <div className="col-span-2 text-center">Volume</div>
                       <div className="col-span-2 text-center">Competition</div>
                       <div className="col-span-2 text-right">Price / Spot</div>
                    </div>
                    {filteredItems.map((k, i) => {
                      const isSelected = selectedKeywords.find(sk => sk.name === k.name);
                      return (
                        <div 
                          key={i} 
                          onClick={() => toggleKeyword(k)}
                          className={`grid grid-cols-12 items-center px-6 py-4 rounded-2xl border cursor-pointer transition-all ${
                            isSelected 
                              ? 'bg-blue-50 border-[#0071e3] shadow-md ring-1 ring-blue-100' 
                              : 'bg-white border-gray-100 hover:bg-gray-50'
                          }`}
                        >
                          <div className="col-span-6 flex items-center gap-4">
                             <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isSelected ? 'bg-[#0071e3] text-white' : 'bg-gray-100 text-gray-400'}`}>
                                {isSelected ? <CheckCircle2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                             </div>
                             <div className="min-w-0">
                                <span className={`text-[15px] font-bold block truncate ${isSelected ? 'text-[#0071e3]' : 'text-[#1d1d1f]'}`}>{k.name}</span>
                                {k.type !== 'keyword' && (
                                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{k.type} node</span>
                                )}
                             </div>
                          </div>
                          <div className="col-span-2 text-center text-[14px] font-bold text-gray-500">{k.volume}</div>
                          <div className="col-span-2 text-center">
                             <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                               k.difficulty === 'High' ? 'bg-red-50 text-red-600' : 
                               k.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600'
                             }`}>
                               {k.difficulty}
                             </span>
                          </div>
                          <div className="col-span-2 text-right text-[16px] font-black text-[#1d1d1f]">${k.price}</div>
                        </div>
                      );
                    })}
                  </div>
               </div>
            </div>

            {/* Ad Preview Section */}
            <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
               <h3 className="text-[18px] font-black text-[#1d1d1f] mb-8 flex items-center gap-2">
                 <Activity className="w-5 h-5 text-[#0071e3]" />
                 Directory Placement Preview
               </h3>
               
               <div className="bg-[#f5f5f7] border border-gray-200 rounded-3xl p-6 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-[#0071e3] text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1.5 z-20">
                    <Sparkles className="w-2.5 h-2.5" />
                    Premium Partner
                  </div>

                  <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
                     <div className="w-24 h-24 bg-white border border-gray-200 rounded-2xl flex items-center justify-center p-3 shrink-0 shadow-sm">
                        <img src="https://picsum.photos/seed/neural/200/200" alt="Logo" className="w-full h-full object-contain" />
                     </div>
                     <div className="flex-grow text-center md:text-left">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                           <h4 className="text-[20px] font-black text-[#1d1d1f]">NeuralNexus Systems</h4>
                           <div className="flex items-center gap-1 text-amber-500">
                              <Star className="w-4 h-4 fill-current" />
                              <span className="text-[14px] font-black text-[#1d1d1f]">4.9</span>
                           </div>
                        </div>
                        <p className="text-[14px] text-gray-500 font-medium mb-6 leading-relaxed max-w-xl">Empowering Enterprise with Sovereign Intelligence. Experts in high-security RAG and LLM fine-tuning.</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2">
                           <span className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-[11px] font-bold text-gray-400 uppercase tracking-widest">Fintech</span>
                           <span className="px-3 py-1 bg-white border border-gray-100 rounded-lg text-[11px] font-bold text-gray-400 uppercase tracking-widest">Sovereign Cloud</span>
                           <span className="px-3 py-1 bg-blue-50 text-[#0071e3] rounded-lg text-[11px] font-black uppercase tracking-widest">Matched for: "{selectedKeywords[0]?.name || 'Target Placement'}"</span>
                        </div>
                     </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between">
                     <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1.5">
                           <Users className="w-4 h-4 text-gray-400" />
                           <span className="text-[12px] font-bold text-[#1d1d1f]">50-249 Team</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                           <ShieldCheck className="w-4 h-4 text-green-500" />
                           <span className="text-[12px] font-bold text-green-600">Enterprise Audited</span>
                        </div>
                     </div>
                     <button className="bg-[#1d1d1f] text-white px-6 py-2 rounded-xl font-bold text-[13px] flex items-center gap-2">
                        Audit Profile
                        <ArrowRight className="w-4 h-4" />
                     </button>
                  </div>
               </div>
               
               <p className="mt-6 text-[12px] text-gray-400 text-center font-medium">
                 Your sponsored listing will appear in the directory search results and relevant category pages.
               </p>
            </div>
          </div>

          {/* Campaign Summary Sidebar - 4 cols */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            <div className="bg-[#1d1d1f] text-white rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
                 <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[60%] bg-[#0071e3] blur-[120px] rounded-full"></div>
               </div>

               <div className="relative z-10">
                  <h3 className="text-[18px] font-black mb-8 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-[#0071e3]" />
                    Campaign Summary
                  </h3>

                  <div className="space-y-6 mb-10">
                    <div className="flex justify-between items-start text-[14px]">
                      <span className="text-gray-400 font-medium">Active Targets</span>
                      <div className="text-right">
                        <span className="font-black block">{selectedKeywords.length} Nodes</span>
                        <div className="flex flex-wrap justify-end gap-1 mt-2">
                           {selectedKeywords.slice(0, 3).map((k, i) => (
                             <span key={i} className="px-2 py-0.5 bg-white/10 rounded text-[9px] font-bold text-blue-400">{k.name}</span>
                           ))}
                           {selectedKeywords.length > 3 && <span className="text-[9px] text-gray-500">+{selectedKeywords.length - 3} more</span>}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="text-gray-400 font-medium">Estimated Reach</span>
                      <span className="font-black text-blue-400">
                        High Intent
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[14px]">
                      <span className="text-gray-400 font-medium">Expected CTR</span>
                      <span className="font-black text-green-400">4.2% - 8.5%</span>
                    </div>
                    
                    <div className="pt-6 border-t border-white/10 space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="text-[12px] font-black text-gray-500 uppercase tracking-widest">Monthly Cap</label>
                        <span className="text-[18px] font-black">${monthlyBudget}</span>
                      </div>
                      <input 
                        type="range" 
                        min="500" 
                        max="10000" 
                        step="500"
                        className="w-full h-1.5 bg-gray-700 rounded-full appearance-none cursor-pointer accent-[#0071e3]"
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(parseInt(e.target.value))}
                      />
                      <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase">
                        <span>$500</span>
                        <span>$10k</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    disabled={selectedKeywords.length === 0 || isLaunching}
                    onClick={handleLaunch}
                    className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-5 rounded-2xl font-black text-[17px] shadow-xl shadow-blue-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale animate-shine overflow-hidden"
                  >
                    {isLaunching ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        Deploying Campaign...
                      </>
                    ) : (
                      <>Activate Placements <ArrowRight className="w-4 h-4" /></>
                    )}
                  </button>
               </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm">
               <h4 className="text-[15px] font-black text-[#1d1d1f] mb-6 flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-purple-500" />
                  Market Intelligence
               </h4>
               <div className="space-y-4">
                  <p className="text-[12px] text-gray-500 leading-relaxed">
                    Sponsoring "Capabilities" nodes (like <strong>Generative AI & LLM</strong>) offers 3.5x broader reach compared to specific long-tail keywords.
                  </p>
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <div className="flex items-center gap-2 text-[11px] font-black text-blue-600 uppercase tracking-widest mb-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Growth Hack
                    </div>
                    <p className="text-[12px] text-blue-800 font-medium leading-relaxed">
                      Sectors with "Medium" competition currently offer the highest ROI on budget spend.
                    </p>
                  </div>
               </div>
            </div>

            <div className="px-6 flex items-start gap-3">
               <Info className="w-4 h-4 text-gray-300 shrink-0 mt-0.5" />
               <p className="text-[11px] text-gray-400 leading-relaxed">
                 You are selecting official directory nodes for sponsorship. By launching, you agree to the <button className="text-gray-600 font-bold hover:underline">Node Sponsorship Agreement</button>.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderSponsorship;
