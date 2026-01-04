
import React, { useState } from 'react';
import { 
  Layers, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  CheckCircle2, 
  Globe, 
  Cpu, 
  Sparkles, 
  Building2, 
  Zap, 
  Megaphone, 
  ChevronRight,
  Target,
  BarChart3,
  TrendingUp,
  X,
  Info,
  RefreshCw,
  Users,
  Grid
} from 'lucide-react';
import { INDUSTRIES, USE_CASES } from '../constants';

const CmsTaxonomy: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'industries' | 'capabilities'>('industries');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', description: '', iconName: 'Cpu' });

  // Mock taxonomy data extended with ad sync info
  const industries = INDUSTRIES.map(ind => ({
    ...ind,
    activeAds: Math.floor(Math.random() * 5),
    searchVolume: 'High',
    providerCount: ind.count
  }));

  const capabilities = USE_CASES.map(uc => ({
    ...uc,
    activeAds: Math.floor(Math.random() * 8),
    searchVolume: 'Medium-High',
    providerCount: 40 + Math.floor(Math.random() * 100)
  }));

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate adding to system
    setShowAddModal(false);
    setNewItem({ name: '', description: '', iconName: 'Cpu' });
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header with Stats Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Taxonomy & Categories</h2>
          <p className="text-slate-500 font-medium">Define search sectors, capabilities, and advertiser targeting nodes.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveSubTab('industries')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all ${activeSubTab === 'industries' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Sectors ({INDUSTRIES.length})
          </button>
          <button 
            onClick={() => setActiveSubTab('capabilities')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all ${activeSubTab === 'capabilities' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Capabilities ({USE_CASES.length})
          </button>
        </div>
      </div>

      {/* Sync Status Banner with Detailed Node Counts */}
      <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#0071e3] shadow-sm">
            <RefreshCw className="w-6 h-6 animate-spin-slow text-[#0071e3]" />
          </div>
          <div>
            <h4 className="text-[16px] font-black text-[#1d1d1f] tracking-tight">Targeting Sync Active</h4>
            <p className="text-[13px] text-blue-600 font-medium">New categories are automatically propagated to the Ad Bidding Engine and Neural Matcher.</p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="text-right hidden sm:block border-r border-blue-100 pr-8">
             <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Active Sectors</div>
             <div className="text-[18px] font-black text-slate-900">{INDUSTRIES.length} Nodes</div>
          </div>
          <div className="text-right hidden sm:block">
             <div className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Capabilities</div>
             <div className="text-[18px] font-black text-slate-900">{USE_CASES.length} Nodes</div>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-[#1d1d1f] hover:bg-black text-white px-6 py-3 rounded-xl font-black text-[13px] transition-all flex items-center gap-2 shadow-xl shadow-slate-900/10"
          >
            <Plus className="w-4 h-4" />
            Add New Node
          </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder={`Filter ${activeSubTab}...`} 
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 focus:border-[#0071e3] rounded-xl text-[14px] font-medium outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Index Health:</span>
              <span className="flex items-center gap-1 text-[11px] font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-lg uppercase">
                <CheckCircle2 className="w-3 h-3" /> Published
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                <th className="px-8 py-4">Identity & Icon</th>
                <th className="px-8 py-4">Providers</th>
                <th className="px-8 py-4">Ad Targeting</th>
                <th className="px-8 py-4">Search Index</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {(activeSubTab === 'industries' ? industries : capabilities).map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-[#0071e3] group-hover:text-white transition-all">
                        {React.isValidElement(item.icon) ? React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-5 h-5" }) : <Cpu className="w-5 h-5" />}
                      </div>
                      <div>
                        <div className="text-[14px] font-black text-slate-900">{item.name}</div>
                        <div className="text-[12px] font-medium text-slate-400 line-clamp-1 max-w-[200px]">{item.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-black text-slate-700">{item.providerCount}</span>
                      <Users className="w-3.5 h-3.5 text-slate-300" />
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1.5 text-[13px] font-bold text-slate-700">
                        <Megaphone className="w-3.5 h-3.5 text-amber-500" />
                        {item.activeAds} Active Bids
                      </div>
                      <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">CPC: $12.50 Avg</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                     <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-[10px] font-black uppercase tracking-wider">
                       Healthy
                     </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-[#0071e3] transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Analytics Mini-Grid */}
      <div className="grid md:grid-cols-3 gap-6">
         <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <h3 className="text-[16px] font-black text-slate-900 mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              Rising Sectors
            </h3>
            <div className="space-y-4">
               {['Bio-Informatics', 'Legal LLMs', 'Robotic Vision'].map((s, i) => (
                 <div key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <span className="text-[13px] font-bold text-slate-700">{s}</span>
                    <span className="text-[11px] font-black text-green-600">+142%</span>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-slate-900 text-white rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-10 blur-[60px] rounded-full"></div>
            <h3 className="text-[16px] font-black mb-6 flex items-center gap-2 relative z-10">
              <Sparkles className="w-5 h-5 text-[#0071e3]" />
              Smart Suggestions
            </h3>
            <p className="text-[13px] text-slate-400 leading-relaxed mb-6 relative z-10">
              Based on global search intent, we recommend adding these taxonomy nodes to capture high-intent traffic.
            </p>
            <div className="space-y-3 relative z-10">
               <button className="w-full text-left p-3 bg-white/5 border border-white/10 rounded-xl text-[12px] font-bold hover:bg-white/10 transition-all flex items-center justify-between group">
                  Edge AI Containers
                  <Plus className="w-3.5 h-3.5 group-hover:text-blue-400" />
               </button>
               <button className="w-full text-left p-3 bg-white/5 border border-white/10 rounded-xl text-[12px] font-bold hover:bg-white/10 transition-all flex items-center justify-between group">
                  Neural Search RAG
                  <Plus className="w-3.5 h-3.5 group-hover:text-blue-400" />
               </button>
            </div>
         </div>

         <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <h3 className="text-[16px] font-black text-slate-900 mb-6 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" />
              Taxonomy Integrity
            </h3>
            <p className="text-[13px] text-slate-500 leading-relaxed">
              Maintain lean categories. Duplicate nodes reduce SEO authority and confuse the Neural Matcher's selection logic.
            </p>
            <button className="mt-8 text-[12px] font-black text-[#0071e3] hover:underline flex items-center gap-2">
              Run De-duplication Audit <ChevronRight className="w-4 h-4" />
            </button>
         </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-[440px] bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-[20px] font-black text-slate-900">Add Taxonomy Node</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-50 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleAddItem} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Type</label>
                <div className="flex p-1 bg-slate-100 rounded-xl">
                  <button type="button" className="flex-1 py-2 rounded-lg bg-white shadow-sm text-[12px] font-black">Sector</button>
                  <button type="button" className="flex-1 py-2 text-[12px] font-black text-slate-500">Capability</button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Display Name</label>
                <input 
                  required
                  type="text"
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                  placeholder="e.g. Bio-Informatics"
                  value={newItem.name}
                  onChange={e => setNewItem({...newItem, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Teaser Description</label>
                <textarea 
                  required
                  rows={3}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium outline-none transition-all resize-none"
                  placeholder="Summarize the market scope..."
                  value={newItem.description}
                  onChange={e => setNewItem({...newItem, description: e.target.value})}
                />
              </div>
              
              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-start gap-3">
                 <Target className="w-5 h-5 text-[#0071e3] shrink-0 mt-0.5" />
                 <p className="text-[11px] text-[#0071e3] font-medium leading-relaxed">
                   Syncing this node will make it immediately available for ad targeting and provider profile updates.
                 </p>
              </div>

              <div className="pt-4">
                <button className="w-full py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] shadow-xl hover:bg-black transition-all flex items-center justify-center gap-2">
                  Publish Taxonomy Node
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CmsTaxonomy;
