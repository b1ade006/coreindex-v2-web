
import React, { useState } from 'react';
import { 
  Star, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Trash2, 
  MessageSquare, 
  ThumbsUp, 
  TrendingUp, 
  ShieldCheck, 
  Eye,
  MoreVertical,
  Flag,
  ArrowUpRight,
  ShieldAlert,
  // Added Zap to fix "Cannot find name 'Zap'" error on line 144
  Zap
} from 'lucide-react';

const CmsReviews: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'flagged'>('all');

  // Mock Review Data for CMS
  const mockCmsReviews = [
    { 
      id: 'r1', 
      provider: 'NeuralNexus Systems', 
      customer: 'Alex Johnson', 
      company: 'Global FinTech Corp',
      rating: 5, 
      status: 'Published', 
      date: '2h ago', 
      comment: "Outstanding technical depth on our RAG implementation. Security was handled flawlessly.",
      identityVerified: true,
      sentiment: 'Positive'
    },
    { 
      id: 'r2', 
      provider: 'Visionary AI Lab', 
      customer: 'Sarah Chen', 
      company: 'MedTech Global',
      rating: 4, 
      status: 'Pending', 
      date: '5h ago', 
      comment: "Solid delivery on computer vision nodes, though timeline shifted by 2 weeks.",
      identityVerified: true,
      sentiment: 'Neutral'
    },
    { 
      id: 'r3', 
      provider: 'DataPulse Analytics', 
      customer: 'Unknown User', 
      company: 'Self-Employed',
      rating: 1, 
      status: 'Flagged', 
      date: '1d ago', 
      comment: "Terrible communication. Don't use them.",
      identityVerified: false,
      sentiment: 'Negative'
    },
    { 
      id: 'r4', 
      provider: 'EtherMind AI', 
      customer: 'Michael Smith', 
      company: 'Auto Dynamics',
      rating: 5, 
      status: 'Published', 
      date: '2d ago', 
      comment: "EtherMind is the real deal for custom transformer research.",
      identityVerified: true,
      sentiment: 'Positive'
    },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Review Moderation</h2>
          <p className="text-slate-500 font-medium">Verify project audits, monitor sentiment, and manage directory integrity.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setActiveFilter('all')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all ${activeFilter === 'all' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            All Audits
          </button>
          <button 
            onClick={() => setActiveFilter('pending')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all relative ${activeFilter === 'pending' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Pending
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-[10px] rounded-full flex items-center justify-center border-2 border-white">1</span>
          </button>
          <button 
            onClick={() => setActiveFilter('flagged')}
            className={`px-5 py-2.5 rounded-xl text-[13px] font-black transition-all relative ${activeFilter === 'flagged' ? 'bg-[#1d1d1f] text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
          >
            Flagged
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center border-2 border-white">1</span>
          </button>
        </div>
      </div>

      {/* Review Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Avg. Network Rating', value: '4.82', change: '+0.04', icon: <Star className="w-5 h-5 text-amber-500" /> },
          { label: 'Integrity Score', value: '99.4%', change: '+0.1%', icon: <ShieldCheck className="w-5 h-5 text-[#0071e3]" /> },
          { label: 'Flag Rate', value: '1.2%', change: '-0.4%', icon: <ShieldAlert className="w-5 h-5 text-red-500" /> },
          { label: 'Review Sentiment', value: 'Pos.', change: 'High', icon: <TrendingUp className="w-5 h-5 text-green-500" /> }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                {stat.icon}
              </div>
              <span className={`text-[11px] font-black ${stat.change.includes('+') || stat.change === 'High' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
            <div className="text-[24px] font-black text-slate-900">{stat.value}</div>
            <div className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Reviews Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by provider or customer..." 
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-[#0071e3] rounded-lg text-[11px] font-black uppercase tracking-wider">
               <Zap className="w-3.5 h-3.5" />
               Neural Fraud Detection Active
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-6 py-4">Reviewer & Context</th>
                <th className="px-6 py-4">Target Provider</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockCmsReviews.filter(r => activeFilter === 'all' || r.status.toLowerCase() === activeFilter).map((rev) => (
                <tr key={rev.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm shrink-0 ${rev.identityVerified ? 'bg-blue-50 text-[#0071e3]' : 'bg-slate-100 text-slate-400'}`}>
                        {rev.customer.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[14px] font-black text-slate-900">{rev.customer}</span>
                          {rev.identityVerified && <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />}
                        </div>
                        <div className="text-[12px] font-medium text-slate-500 mb-2">{rev.company}</div>
                        <p className="text-[13px] text-slate-600 line-clamp-2 italic leading-relaxed">"{rev.comment}"</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-[14px] font-bold text-slate-900">{rev.provider}</div>
                    <div className="text-[11px] font-medium text-slate-400 uppercase tracking-widest">{rev.date}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5">
                       <span className="text-[15px] font-black text-slate-900">{rev.rating}</span>
                       <Star className="w-3.5 h-3.5 text-amber-500 fill-current" />
                    </div>
                    <div className={`text-[10px] font-black uppercase tracking-wider ${rev.sentiment === 'Positive' ? 'text-green-600' : rev.sentiment === 'Negative' ? 'text-red-600' : 'text-slate-400'}`}>
                      {rev.sentiment} Sentiment
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                      rev.status === 'Published' ? 'bg-green-50 text-green-700' : 
                      rev.status === 'Pending' ? 'bg-blue-50 text-blue-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {rev.status === 'Published' ? <CheckCircle2 className="w-2.5 h-2.5" /> : 
                       rev.status === 'Pending' ? <Clock className="w-2.5 h-2.5" /> : <AlertTriangle className="w-2.5 h-2.5" />}
                      {rev.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                       {rev.status === 'Pending' && (
                         <button className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all" title="Approve">
                           <CheckCircle2 className="w-4 h-4" />
                         </button>
                       )}
                       <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-[#0071e3] transition-all" title="View Detail">
                         <Eye className="w-4 h-4" />
                       </button>
                       <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-red-500 transition-all" title="Delete">
                         <Trash2 className="w-4 h-4" />
                       </button>
                       <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 transition-all">
                         <MoreVertical className="w-4 h-4" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 bg-slate-50/30 border-t border-slate-100 flex items-center justify-between">
           <span className="text-[12px] font-medium text-slate-500">Identity-linked project audits: 92% (Target: >90%)</span>
           <div className="flex gap-2">
             <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-bold hover:bg-slate-50 transition-all">Previous</button>
             <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-bold hover:bg-slate-50 transition-all">Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CmsReviews;
