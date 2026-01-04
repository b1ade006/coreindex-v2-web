import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  PieChart, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar,
  CreditCard,
  Download,
  Users,
  Package,
  Activity,
  // Fix: Added missing CheckCircle2 import to resolve error on line 164
  CheckCircle2
} from 'lucide-react';

const CmsRevenueAnalytics: React.FC = () => {
  const transactions = [
    { id: 'TX-4821', company: 'NeuralNexus Systems', plan: 'Verified Annual', amount: '$499.00', date: '2h ago', status: 'Success' },
    { id: 'TX-4820', company: 'Visionary AI Lab', plan: 'Advertiser Monthly', amount: '$2,500.00', date: '5h ago', status: 'Success' },
    { id: 'TX-4819', company: 'AutoAura Robotics', plan: 'Verified Annual', amount: '$499.00', date: '1d ago', status: 'Success' },
    { id: 'TX-4818', company: 'OmniScan Health', plan: 'Verified Annual', amount: '$499.00', date: '1d ago', status: 'Success' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-[28px] font-black text-slate-900 tracking-tight">Revenue & Growth Intelligence</h2>
          <p className="text-slate-500 font-medium">Platform monetization and financial health.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="px-5 py-2.5 bg-[#1d1d1f] text-white rounded-xl text-[13px] font-black shadow-lg hover:bg-black transition-all flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Annual Recurring Revenue', value: '$842.4k', change: '+24%', icon: <DollarSign className="w-5 h-5 text-green-500" /> },
          { label: 'Monthly Revenue', value: '$72.1k', change: '+12%', icon: <TrendingUp className="w-5 h-5 text-blue-500" /> },
          { label: 'Avg. Revenue / Account', value: '$457', change: '+5%', icon: <Users className="w-5 h-5 text-purple-500" /> },
          { label: 'Conversion Rate', value: '18.4%', change: '+1.2%', icon: <Activity className="w-5 h-5 text-amber-500" /> }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                {stat.icon}
              </div>
              <div className="flex items-center text-[11px] font-black text-green-600">
                <ArrowUpRight className="w-3 h-3 mr-1" />
                {stat.change}
              </div>
            </div>
            <div className="text-[24px] font-black text-slate-900">{stat.value}</div>
            <div className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Revenue Trend Chart Mock */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-[18px] font-black text-slate-900">Revenue Distribution</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-[12px] font-bold text-slate-500">Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-900"></div>
                <span className="text-[12px] font-bold text-slate-500">Advertiser</span>
              </div>
            </div>
          </div>
          
          <div className="h-64 flex items-end gap-3 pb-2 border-b border-slate-100">
            {[40, 55, 45, 70, 60, 85, 95, 75, 90, 100, 85, 110].map((h, i) => (
              <div key={i} className="flex-grow flex flex-col gap-1">
                 <div className="bg-slate-900 w-full rounded-t-sm" style={{ height: `${h * 0.4}%` }}></div>
                 <div className="bg-blue-500 w-full rounded-t-sm" style={{ height: `${h * 0.6}%` }}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-black text-slate-300 uppercase tracking-widest px-2">
             <span>Jan</span>
             <span>Apr</span>
             <span>Jul</span>
             <span>Oct</span>
             <span>Dec</span>
          </div>
        </div>

        {/* Plan Breakdown */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
           <h3 className="text-[18px] font-black text-slate-900 mb-8 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-slate-400" />
              Customer Segments
           </h3>
           <div className="space-y-8">
              {[
                { label: 'Basic (Free)', count: '1,428', color: 'bg-slate-100', percentage: 70 },
                { label: 'Verified', count: '384', color: 'bg-blue-500', percentage: 22 },
                { label: 'Advertisers', count: '30', color: 'bg-slate-900', percentage: 8 }
              ].map((tier, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <div className="text-[14px] font-black text-slate-900">{tier.label}</div>
                      <div className="text-[12px] font-bold text-slate-400">{tier.count} Accounts</div>
                    </div>
                    <div className="text-[16px] font-black text-slate-900">{tier.percentage}%</div>
                  </div>
                  <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                    <div className={`h-full ${tier.color} rounded-full`} style={{ width: `${tier.percentage}%` }}></div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
           <h3 className="text-[16px] font-black text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-slate-400" />
              Recent Transactions
           </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <th className="px-6 py-3">Transaction ID</th>
                <th className="px-6 py-3">Entity</th>
                <th className="px-6 py-3">Plan</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-6 py-4 text-[13px] font-mono text-slate-500">{tx.id}</td>
                  <td className="px-6 py-4 text-[13px] font-black text-slate-900">{tx.company}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-black uppercase">
                      {tx.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[13px] font-black text-slate-900">{tx.amount}</td>
                  <td className="px-6 py-4 text-[13px] font-medium text-slate-400">{tx.date}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-black text-green-600 uppercase">
                      <CheckCircle2 className="w-3 h-3" />
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CmsRevenueAnalytics;