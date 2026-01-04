
import React, { useState } from 'react';
import { 
  Zap, 
  Cpu, 
  Target, 
  Activity, 
  BarChart3, 
  History, 
  ChevronRight, 
  Search,
  CheckCircle2,
  Users,
  Terminal,
  Settings,
  ArrowLeft,
  SlidersHorizontal,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  Play,
  Save,
  Globe,
  Database
} from 'lucide-react';

const CmsMatchingEngine: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'config' | 'deploy'>('dashboard');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployProgress, setDeployProgress] = useState(0);

  // Mock data for recent matches
  const recentMatches = [
    { id: 'm1', user: 'sarah@medtech.io', industry: 'Healthcare', objective: 'RAG Implementation', matches: ['NeuralNexus', 'Visionary AI'], time: '2 mins ago', score: '98.4%' },
    { id: 'm2', user: 'j.wilson@investocorp.com', industry: 'Fintech', objective: 'Custom LLM', matches: ['EtherMind', 'NeuralNexus'], time: '14 mins ago', score: '94.2%' },
    { id: 'm3', user: 'ops@greenflux.energy', industry: 'Energy', objective: 'Grid Balancing', matches: ['GreenFlux', 'AutoAura'], time: '1h ago', score: '99.1%' },
    { id: 'm4', user: 'tech@apexlaw.com', industry: 'Legal', objective: 'Contract Audit', matches: ['Cognito Legal', 'EtherMind'], time: '3h ago', score: '89.5%' },
  ];

  const handleDeploy = () => {
    setIsDeploying(true);
    setDeployProgress(0);
    const interval = setInterval(() => {
      setDeployProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDeploying(false);
            setView('dashboard');
          }, 1000);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  if (view === 'config') {
    return (
      <div className="p-8 space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => setView('dashboard')} className="p-2 hover:bg-white rounded-xl transition-all text-slate-400 hover:text-slate-900">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Engine Configuration</h2>
            <p className="text-slate-500 font-medium">Global retrieval parameters and model sensitivity.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
              <h3 className="text-[18px] font-black text-slate-900 mb-6 flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-blue-500" />
                Retrieval Strategy
              </h3>
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block">Vector Search Top-K</label>
                    <input type="number" defaultValue={20} className="w-full px-4 py-3 bg-slate-50 border border-transparent focus:border-blue-500 rounded-xl text-[14px] font-bold outline-none" />
                    <p className="text-[11px] text-slate-400">Number of initial candidates pulled from the vector store.</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block">Min Match Threshold</label>
                    <input type="number" defaultValue={0.82} step={0.01} className="w-full px-4 py-3 bg-slate-50 border border-transparent focus:border-blue-500 rounded-xl text-[14px] font-bold outline-none" />
                    <p className="text-[11px] text-slate-400">Cosine similarity floor for provider relevance.</p>
                  </div>
                </div>

                <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-2xl">
                  <h4 className="text-[14px] font-black text-blue-900 mb-4 flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    Embedding Model Selection
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {['text-embedding-3-large', 'gecko-multilingual', 'neural-index-v2'].map((model, i) => (
                      <button key={i} className={`p-3 rounded-xl text-[12px] font-black border transition-all ${i === 0 ? 'bg-white border-blue-500 text-blue-600 shadow-sm' : 'bg-transparent border-slate-200 text-slate-400 hover:border-slate-300'}`}>
                        {model}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
              <h3 className="text-[18px] font-black text-slate-900 mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-500" />
                Regional Routing
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div>
                    <div className="text-[14px] font-bold text-slate-900">Geographic Bias</div>
                    <div className="text-[12px] text-slate-500">Prioritize providers in same timezone as buyer</div>
                  </div>
                  <div className="w-12 h-6 bg-blue-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div>
                    <div className="text-[14px] font-bold text-slate-900">Compliance Filtering</div>
                    <div className="text-[12px] text-slate-500">Auto-exclude providers based on GDPR/HIPAA mismatch</div>
                  </div>
                  <div className="w-12 h-6 bg-blue-500 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#1d1d1f] text-white rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-10 blur-[60px] rounded-full"></div>
              <h4 className="text-[16px] font-black mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-500" />
                Safe Deploy
              </h4>
              <p className="text-[13px] text-slate-400 leading-relaxed mb-8">
                Changes to retrieval strategy require a re-indexing of the current provider cache. This may take up to 2 minutes.
              </p>
              <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-[14px] flex items-center justify-center gap-2 hover:bg-slate-100 transition-all">
                <Save className="w-4 h-4" />
                Update Config
              </button>
            </div>
            
            <div className="p-6 bg-amber-50 border border-amber-100 rounded-[32px]">
              <div className="flex items-center gap-3 text-amber-600 mb-2">
                <AlertTriangle className="w-5 h-5" />
                <h4 className="text-[14px] font-black uppercase tracking-widest">Warning</h4>
              </div>
              <p className="text-[12px] text-amber-700 font-medium leading-relaxed">
                Adjusting Top-K directly impacts API latency. Values over 50 are not recommended for real-time chat interfaces.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'deploy') {
    return (
      <div className="p-8 space-y-8 animate-in fade-in duration-500 max-w-[800px] mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-500 mx-auto mb-6">
            <Zap className="w-8 h-8" />
          </div>
          <h2 className="text-[32px] font-black text-slate-900 tracking-tight">Deploy Neural Weights</h2>
          <p className="text-slate-500 font-medium">Fine-tune the balance of the selection algorithm.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-[40px] p-10 shadow-sm space-y-10">
          {[
            { label: 'Sector Expertise', val: 40, desc: 'Weight given to industry-specific case studies.' },
            { label: 'Tech Stack Overlap', val: 35, desc: 'Relevance of the providers reported tech stack.' },
            { label: 'Client Satisfaction', val: 20, desc: 'Sentiment and rating from verified reviews.' },
            { label: 'Geographic Distance', val: 5, desc: 'Proximity of HQ to the buyer location.' }
          ].map((w, i) => (
            <div key={i} className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="text-[16px] font-black text-slate-900">{w.label}</h4>
                  <p className="text-[12px] text-slate-500">{w.desc}</p>
                </div>
                <div className="text-[20px] font-black text-blue-600">{w.val}%</div>
              </div>
              <div className="relative h-2 bg-slate-100 rounded-full">
                <div className="absolute top-0 left-0 h-full bg-blue-500 rounded-full" style={{ width: `${w.val}%` }}></div>
                <div className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-blue-500 rounded-full shadow-lg cursor-pointer" style={{ left: `calc(${w.val}% - 12px)` }}></div>
              </div>
            </div>
          ))}

          <div className="pt-8 border-t border-slate-100">
            <button 
              onClick={handleDeploy}
              disabled={isDeploying}
              className="w-full py-5 bg-[#0071e3] text-white rounded-[24px] font-black text-[16px] shadow-2xl shadow-blue-500/20 hover:bg-[#0077ed] transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
            >
              {isDeploying ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Propagating Neural Nodes... {deployProgress}%
                </>
              ) : (
                <>
                  Deploy Weights to Production
                  <Play className="w-5 h-5" />
                </>
              )}
            </button>
            <button onClick={() => setView('dashboard')} className="w-full mt-4 text-[13px] font-bold text-slate-400 hover:text-slate-600">Cancel Deployment</button>
          </div>
        </div>

        {isDeploying && (
          <div className="bg-slate-900 rounded-3xl p-6 font-mono text-[11px] text-blue-400 space-y-1 overflow-hidden h-32">
            <div className="animate-pulse opacity-50"># Initiating global deployment protocol...</div>
            <div># Re-calculating affinity scores for 1,842 providers...</div>
            <div># Syncing weights to 4 edge regions...</div>
            {deployProgress > 50 && <div className="text-green-400"># Success: Region US-WEST-1 updated.</div>}
            {deployProgress > 80 && <div className="text-green-400"># Success: Region EU-CENTRAL-1 updated.</div>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Neural Matching Intelligence</h2>
          <p className="text-slate-500 font-medium">Monitoring selection logic and matching precision.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setView('config')}
            className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Engine Config
          </button>
          <button 
            onClick={() => setView('deploy')}
            className="px-5 py-2.5 bg-[#0071e3] text-white rounded-xl text-[13px] font-black shadow-lg shadow-blue-500/10 hover:bg-[#0077ed] transition-all"
          >
            Deploy New Weights
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Queries Processed', value: '1,284', change: '+12%', icon: <Zap className="w-5 h-5 text-blue-500" /> },
          { label: 'Avg Matching Time', value: '140ms', change: '-4ms', icon: <Activity className="w-5 h-5 text-green-500" /> },
          { label: 'Precision Rating', value: '99.2%', change: '+0.4%', icon: <Target className="w-5 h-5 text-purple-500" /> },
          { label: 'Lead Conversion', value: '14.2%', change: '+2.1%', icon: <Users className="w-5 h-5 text-amber-500" /> }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                {stat.icon}
              </div>
              <span className={`text-[11px] font-black text-green-600 uppercase`}>{stat.change}</span>
            </div>
            <div className="text-[24px] font-black text-slate-900">{stat.value}</div>
            <div className="text-[12px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Recent Matches Feed */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-[16px] font-black text-slate-900 flex items-center gap-2">
              <History className="w-5 h-5 text-slate-400" />
              Live Inference Feed
            </h3>
            <button className="text-[12px] font-black text-[#0071e3] hover:underline">View All Logs</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <th className="px-6 py-3">Requester</th>
                  <th className="px-6 py-3">Req. Context</th>
                  <th className="px-6 py-3">Matched Nodes</th>
                  <th className="px-6 py-3">Precision</th>
                  <th className="px-6 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentMatches.map((match) => (
                  <tr key={match.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-[13px] font-bold text-slate-900">{match.user}</div>
                      <div className="text-[11px] text-slate-400 font-medium">{match.time}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-[13px] font-bold text-slate-700">{match.industry}</div>
                      <div className="text-[11px] text-slate-400 font-medium">{match.objective}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1.5">
                        {match.matches.map((m, i) => (
                          <span key={i} className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-black text-slate-600 uppercase">
                            {m.slice(0, 10)}...
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[13px] font-black text-blue-600">{match.score}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex px-2 py-1 bg-green-50 text-green-700 rounded-lg text-[10px] font-black uppercase">Routed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Algorithm Weights Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8">
                <Cpu className="w-12 h-12 text-blue-500 opacity-20" />
             </div>
             <h3 className="text-[18px] font-black mb-8 relative z-10">Active Weights</h3>
             <div className="space-y-6 relative z-10">
               {[
                 { label: 'Sector Expertise', weight: 40 },
                 { label: 'Tech Stack Overlap', weight: 35 },
                 { label: 'Client Satisfaction', weight: 20 },
                 { label: 'Geographic Distance', weight: 5 }
               ].map((w, i) => (
                 <div key={i}>
                    <div className="flex justify-between text-[12px] font-bold mb-2">
                       <span className="text-slate-400">{w.label}</span>
                       <span className="text-white">{w.weight}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-500 rounded-full" style={{ width: `${w.weight}%` }}></div>
                    </div>
                 </div>
               ))}
             </div>
             <button onClick={() => setView('deploy')} className="w-full mt-8 py-3 bg-white/10 border border-white/10 rounded-xl text-[12px] font-black hover:bg-white/20 transition-all">
               Adjust Weight Distribution
             </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6">
             <h3 className="text-[15px] font-black text-slate-900 mb-4 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-400" />
                Debug Console
             </h3>
             <div className="bg-slate-50 rounded-xl p-4 font-mono text-[10px] text-slate-600 space-y-1">
                <div>[14:42:01] Inference starting...</div>
                <div>[14:42:01] Load: 0.42 ops/sec</div>
                <div>[14:42:01] Cache hit: 94%</div>
                <div>[14:42:01] Match success.</div>
                <div className="animate-pulse">_</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CmsMatchingEngine;
