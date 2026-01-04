
import React, { useState } from 'react';
import { 
  Megaphone, 
  Target, 
  TrendingUp, 
  BarChart3, 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  DollarSign, 
  Activity,
  Zap,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
  Edit,
  Trash2,
  Pause,
  Play,
  Plus
} from 'lucide-react';
import { MOCK_PROVIDERS } from '../constants';
import CmsAddPlacement from './CmsAddPlacement';

const CmsAdvertisers: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'active' | 'pending' | 'analytics'>('active');
  const [isAddingPlacement, setIsAddingPlacement] = useState(false);

  const activeAds = [
    { id: 'ad1', company: 'NeuralNexus Systems', campaign: 'RAG Takeover', impressions: '124k', clicks: '5.2k', ctr: '4.19%', spend: '$4,250', status: 'Running' },
    { id: 'ad2', company: 'Visionary AI Lab', campaign: 'Computer Vision Keyword', impressions: '82k', clicks: '2.8k', ctr: '3.41%', spend: '$2,100', status: 'Running' },
    { id: 'ad3', company: 'EtherMind AI', campaign: 'Research Lead Gen', impressions: '45k', clicks: '1.2k', ctr: '2.66%', spend: '$1,800', status: 'Paused' },
    { id: 'ad4', company: 'OmniScan Health', campaign: 'Healthcare Vertical takeover', impressions: '110k', clicks: '4.8k', ctr: '4.36%', spend: '$3,900', status: 'Running' },
  ];

  const pendingApplications = [
    { id: 'app1', company: 'Lumina AI', contact: 'Mark Davies', budget: '$2.5k - $5k', objective: 'Category Placement', applied: '4h ago' },
    { id: 'app2', company: 'Synthetix', contact: 'Sarah Low', budget: '$15k+', objective: 'Full Network Sponsorship', applied: '1d ago' },
    { id: 'app3', company: 'Quantum Logic', contact: 'Eric Wu', budget: '$5k - $15k', objective: 'Keyword Bidding', applied: '2d ago' },
  ];

  if (isAddingPlacement) {
    return <CmsAddPlacement onBack={() => setIsAddingPlacement(false)} />;
  }

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Ad Inventory Management</h2>
          <p className="text-slate-500 font-medium">Control sponsored placements, keywords, and campaign approvals.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveSubTab('active')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all ${activeSubTab === 'active' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Active Campaigns
          </button>
          <button 
            onClick={() => setActiveSubTab('pending')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all relative ${activeSubTab === 'pending' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Applications
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-[10px] rounded-full flex items-center justify-center border-2 border-white shadow-sm">3</span>
          </button>
          <button 
            onClick={() => setActiveSubTab('analytics')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all ${activeSubTab === 'analytics' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Performance
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Campaigns', value: '24', change: '+2', icon: <Megaphone className="w-5 h-5 text-blue-500" /> },
          { label: 'Avg. CTR', value: '3.82%', change: '+0.15%', icon: <Activity className="w-5 h-5 text-green-500" /> },
          { label: 'Ad Revenue (MTD)', value: '$42,800', change: '+12%', icon: <DollarSign className="w-5 h-5 text-purple-500" /> },
          { label: 'Inventory Fill', value: '68%', change: '-4%', icon: <Target className="w-5 h-5 text-amber-500" /> }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                {stat.icon}
              </div>
              <span className={`text-[11px] font-black ${stat.change.includes('+') ? 'text-green-600' : 'text-amber-600'}`}>{stat.change}</span>
            </div>
            <div className="text-[24px] font-black text-slate-900">{stat.value}</div>
            <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      {activeSubTab === 'active' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Filter campaigns..." 
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium outline-none transition-all"
              />
            </div>
            <button 
              onClick={() => setIsAddingPlacement(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#1d1d1f] text-white rounded-xl text-[13px] font-black hover:bg-black"
            >
              <Plus className="w-4 h-4" />
              New Placement
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Advertiser & Campaign</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Impressions</th>
                  <th className="px-6 py-4">CTR</th>
                  <th className="px-6 py-4">Spend (MTD)</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeAds.map((ad) => (
                  <tr key={ad.id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                           <Megaphone className="w-5 h-5 text-slate-400" />
                         </div>
                         <div>
                            <div className="text-[14px] font-black text-slate-900">{ad.company}</div>
                            <div className="text-[12px] font-medium text-slate-500">{ad.campaign}</div>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${ad.status === 'Running' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'} rounded-lg text-[10px] font-black uppercase tracking-wider`}>
                        {ad.status === 'Running' ? <Play className="w-2.5 h-2.5" /> : <Pause className="w-2.5 h-2.5" />}
                        {ad.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-[14px] font-bold text-slate-700">{ad.impressions}</td>
                    <td className="px-6 py-5 text-[14px] font-black text-blue-600">{ad.ctr}</td>
                    <td className="px-6 py-5 text-[14px] font-black text-slate-900">{ad.spend}</td>
                    <td className="px-6 py-5 text-right">
                       <div className="flex items-center justify-end gap-2">
                          <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-[#0071e3] transition-all">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-red-500 transition-all">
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
      )}

      {activeSubTab === 'pending' && (
        <div className="grid gap-6 animate-in fade-in slide-in-from-right-4">
          <div className="flex items-center justify-between">
             <h3 className="text-[18px] font-black text-slate-900">Campaign Applications</h3>
             <span className="text-[12px] font-bold text-slate-400 uppercase">Awaiting Technical Review</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingApplications.map((app) => (
              <div key={app.id} className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm hover:shadow-xl transition-all group">
                <div className="flex items-center justify-between mb-6">
                   <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0071e3]">
                     <Megaphone className="w-6 h-6" />
                   </div>
                   <div className="text-right">
                     <span className="text-[10px] font-black text-gray-400 uppercase block mb-1">Applied</span>
                     <span className="text-[13px] font-bold text-slate-700">{app.applied}</span>
                   </div>
                </div>

                <h4 className="text-[20px] font-black text-slate-900 mb-1">{app.company}</h4>
                <p className="text-[14px] text-slate-500 font-medium mb-6">Contact: {app.contact}</p>

                <div className="space-y-4 mb-8">
                   <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <span className="text-[11px] font-black text-slate-400 uppercase">Monthly Budget</span>
                      <span className="text-[14px] font-black text-green-600">{app.budget}</span>
                   </div>
                   <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <span className="text-[11px] font-black text-slate-400 uppercase">Target</span>
                      <span className="text-[14px] font-black text-blue-600">{app.objective}</span>
                   </div>
                </div>

                <div className="flex gap-2">
                   <button className="flex-1 py-3 bg-[#1d1d1f] text-white rounded-xl text-[13px] font-black hover:bg-black transition-all">
                     Approve & Reach
                   </button>
                   <button className="px-4 py-3 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all">
                     <XCircle className="w-5 h-5" />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'analytics' && (
        <div className="grid lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-2">
          {/* Performance Chart */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
             <div className="flex items-center justify-between mb-10">
                <div>
                   <h3 className="text-[18px] font-black text-slate-900">Network Ad Performance</h3>
                   <p className="text-[13px] text-slate-400 font-medium">Aggregated CTR and Impression data across all slots.</p>
                </div>
                <select className="bg-slate-50 border-none rounded-xl px-4 py-2 text-[12px] font-bold outline-none">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
             </div>
             
             <div className="h-64 flex items-end gap-2 pb-2">
                {[30, 45, 60, 55, 80, 95, 75, 85, 90, 70, 60, 100].map((h, i) => (
                  <div key={i} className="flex-grow bg-blue-500/20 rounded-t-lg hover:bg-blue-500 transition-all group relative cursor-pointer" style={{ height: `${h}%` }}>
                     <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#1d1d1f] text-white text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {h * 4}k Imp
                     </div>
                  </div>
                ))}
             </div>
             <div className="flex justify-between mt-4 text-[10px] font-black text-slate-300 uppercase tracking-widest px-2">
                <span>Monday</span>
                <span>Thursday</span>
                <span>Sunday</span>
             </div>
          </div>

          {/* Revenue Breakdown */}
          <div className="lg:col-span-4 bg-[#1d1d1f] text-white rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-48 h-48 bg-[#0071e3] opacity-20 blur-[60px] rounded-full -mr-24 -mt-24"></div>
             <div className="relative z-10">
                <div className="w-12 h-12 bg-[#0071e3] rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                   <DollarSign className="w-6 h-6" />
                </div>
                <h3 className="text-[20px] font-black tracking-tight mb-8">Yield Intelligence</h3>
                <div className="space-y-8">
                   <div>
                      <div className="flex justify-between items-end mb-2">
                         <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest">Inventory Fill Rate</span>
                         <span className="text-[18px] font-black">68%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-[#0071e3] rounded-full" style={{ width: '68%' }}></div>
                      </div>
                   </div>
                   <div>
                      <div className="flex justify-between items-end mb-2">
                         <span className="text-[12px] font-bold text-gray-400 uppercase tracking-widest">Revenue Realization</span>
                         <span className="text-[18px] font-black">$42,800</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-green-500 rounded-full" style={{ width: '92%' }}></div>
                      </div>
                   </div>
                   <div className="pt-4 space-y-4">
                      <div className="flex items-center gap-3">
                         <CheckCircle2 className="w-4 h-4 text-green-500" />
                         <span className="text-[13px] font-bold">12 Active Keyword Bids</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <CheckCircle2 className="w-4 h-4 text-green-500" />
                         <span className="text-[13px] font-bold">4 Sector Takeovers Active</span>
                      </div>
                   </div>
                </div>
                <button className="w-full mt-10 py-4 bg-white text-[#1d1d1f] rounded-2xl font-black text-[14px] flex items-center justify-center gap-2 hover:bg-gray-100 transition-all">
                   Optimize Pricing
                   <Zap className="w-4 h-4" />
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CmsAdvertisers;
