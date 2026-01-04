
import React, { useState } from 'react'
import { 
  Users, 
  Building2, 
  ShieldCheck, 
  MessageSquare, 
  Search, 
  Filter, 
  ArrowLeft,
  CheckCircle2,
  Edit,
  Trash2,
  BarChart3,
  TrendingUp,
  Zap,
  Plus,
  Target,
  Megaphone,
  Settings,
  LogOut,
  Layers,
  Star,
  Database
} from 'lucide-react'
import { MOCK_PROVIDERS } from '../../constants'
import { Provider, Customer } from '../../types'
import CmsProviderDetail from '../cms-provider-detail/CmsProviderDetail'
import CmsCustomerDetail from '../cms-customer-detail/CmsCustomerDetail'
import CmsMatchingEngine from '../cms-matching-engine/CmsMatchingEngine'
import CmsRevenueAnalytics from '../cms-revenue-analytics/CmsRevenueAnalytics'
import CmsAddProvider from '../cms-add-provider/CmsAddProvider'
import CmsAddCustomer from '../cms-add-customer/CmsAddCustomer'
import CmsAdvertisers from '../cms-advertisers/CmsAdvertisers'
import CmsSettings from '../cms-settings/CmsSettings'
import CmsTaxonomy from '../cms-taxonomy/CmsTaxonomy'
import CmsReviews from '../cms-reviews/CmsReviews'

interface Props {
  onBack: () => void;
}

const CmsDashboard: React.FC<Props> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'providers' | 'customers' | 'inquiries' | 'matching' | 'revenue' | 'advertisers' | 'settings' | 'taxonomy' | 'reviews'>('providers')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [isAddingProvider, setIsAddingProvider] = useState(false)
  const [isAddingCustomer, setIsAddingCustomer] = useState(false)

  // Mock Customer Data
  const mockCustomers: Customer[] = [
    { id: 'c1', name: 'Alex Johnson', company: 'Global FinTech Corp', role: 'Director of Innovation', karma: 840, status: 'Active', joined: 'Jan 2024', email: 'alex.j@globalfintech.com', location: 'New York, NY', bio: 'Leading AI transformation for enterprise financial systems.' },
    { id: 'c2', name: 'Sarah Chen', company: 'MedTech Global', role: 'CTO', karma: 1250, status: 'Active', joined: 'Oct 2023', email: 's.chen@medtech.io', location: 'San Francisco, CA', bio: 'CTO with a focus on medical imaging and patient data privacy.' },
    { id: 'c3', name: 'Michael Smith', company: 'Auto Dynamics', role: 'VP Engineering', karma: 420, status: 'Pending', joined: 'Feb 2024', email: 'm.smith@autodynamics.com', location: 'Detroit, MI' },
    { id: 'c4', name: 'David Miller', company: 'Retail Hub', role: 'Head of Data', karma: 150, status: 'Active', joined: 'Feb 2024', email: 'd.miller@retailhub.com', location: 'Austin, TX' },
  ]

  // Mock Inquiry Data
  const mockInquiries = [
    { id: 'i1', provider: 'NeuralNexus Systems', customer: 'Alex Johnson', project: 'Healthcare RAG Pipeline', status: 'In Review', date: '2h ago' },
    { id: 'i2', provider: 'Visionary AI Lab', customer: 'Sarah Chen', project: 'Defect Detection 2.0', status: 'Replied', date: '5h ago' },
    { id: 'i3', provider: 'DataPulse Analytics', customer: 'David Miller', project: 'Inventory Prediction', status: 'Awaiting', date: '1d ago' },
  ]

  if (selectedProvider) {
    return <CmsProviderDetail provider={selectedProvider} onBack={() => setSelectedProvider(null)} />
  }

  if (selectedCustomer) {
    return <CmsCustomerDetail customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />
  }

  if (isAddingProvider) {
    return <CmsAddProvider onBack={() => setIsAddingProvider(false)} />
  }

  if (isAddingCustomer) {
    return <CmsAddCustomer onBack={() => setIsAddingCustomer(false)} />
  }

  // Dynamic stats based on active tab
  const getStats = () => {
    if (activeTab === 'providers') {
      return [
        { label: 'Total Providers', value: '1,842', change: '+24', icon: <Building2 className="w-5 h-5 text-blue-500" /> },
        { label: 'Organic (Free)', value: '1,197', change: '+18', icon: <Zap className="w-5 h-5 text-amber-500" /> },
        { label: 'Self-Serve Verified', value: '368', change: '+12', icon: <ShieldCheck className="w-5 h-5 text-[#0071e3]" /> },
        { label: 'Admin Onboarded', value: '277', change: '-6', icon: <Database className="w-5 h-5 text-purple-500" /> }
      ]
    }
    return [
      { label: 'Total Customers', value: '12,480', change: '+156', icon: <Users className="w-5 h-5 text-purple-500" /> },
      { label: 'Pending Audits', value: '18', change: '-2', icon: <ShieldCheck className="w-5 h-5 text-amber-500" /> },
      { label: 'Inquiry Volume', value: '428', change: '+42%', icon: <TrendingUp className="w-5 h-5 text-green-500" /> },
      { label: 'Shortlist Adds', value: '2.4k', change: '+8%', icon: <Target className="w-5 h-5 text-blue-500" /> }
    ]
  }

  return (
    <div className="bg-[#f8fafc] min-h-screen flex flex-col">
      {/* CMS Header */}
      <header className="bg-white border-b border-slate-200 h-16 shrink-0 flex items-center justify-between px-8 sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-black text-slate-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Exit Admin
          </button>
          <div className="w-px h-6 bg-slate-200"></div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1d1d1f] rounded-lg flex items-center justify-center text-white text-[12px] font-black">CI</div>
            <span className="text-[16px] font-black tracking-tight text-slate-900">
              CoreIndex<span className="text-[#0071e3]">.CMS</span>
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[12px] font-bold text-slate-600 tracking-tight">System Operational</span>
          </div>
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold text-sm">JS</div>
        </div>
      </header>

      <div className="flex flex-grow overflow-hidden">
        {/* Sidebar Nav */}
        <aside className="w-72 shrink-0 bg-white border-r border-slate-200 p-6 hidden lg:flex flex-col justify-between overflow-y-auto">
          <nav className="space-y-1">
            <div className="px-4 mb-2">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Management</span>
            </div>
            <button 
              onClick={() => setActiveTab('providers')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'providers' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Manage Providers</span>
            </button>
            <button 
              onClick={() => setActiveTab('customers')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'customers' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Manage Customers</span>
            </button>
            <button 
              onClick={() => setActiveTab('reviews')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'reviews' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Star className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Moderate Reviews</span>
            </button>
            <button 
              onClick={() => setActiveTab('taxonomy')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'taxonomy' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Manage Taxonomy</span>
            </button>
            <button 
              onClick={() => setActiveTab('advertisers')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'advertisers' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Megaphone className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Manage Advertisers</span>
            </button>
            <button 
              onClick={() => setActiveTab('inquiries')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'inquiries' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Audit Inquiries</span>
            </button>
            <div className="h-px bg-slate-100 my-4" />
            <div className="px-4 mb-2">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Internal Tools</span>
            </div>
            <button 
              onClick={() => setActiveTab('matching')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'matching' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Zap className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Matching Engine</span>
            </button>
            <button 
              onClick={() => setActiveTab('revenue')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'revenue' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">Revenue Analytics</span>
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${activeTab === 'settings' ? 'bg-blue-50 text-[#0071e3]' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap overflow-hidden">System Settings</span>
            </button>
          </nav>

          <div className="mt-8 pt-4 border-t border-slate-100">
            <button 
              onClick={onBack}
              className="w-full flex items-center flex-nowrap gap-3 px-4 py-3 rounded-xl text-[14px] font-bold text-red-500 hover:bg-red-50 transition-all group"
            >
              <LogOut className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
              <span className="whitespace-nowrap overflow-hidden">Log Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-grow overflow-y-auto">
          {activeTab === 'matching' ? (
            <CmsMatchingEngine />
          ) : activeTab === 'revenue' ? (
            <CmsRevenueAnalytics />
          ) : activeTab === 'advertisers' ? (
            <CmsAdvertisers />
          ) : activeTab === 'settings' ? (
            <CmsSettings />
          ) : activeTab === 'taxonomy' ? (
            <CmsTaxonomy />
          ) : activeTab === 'reviews' ? (
            <CmsReviews />
          ) : (
            <div className="p-8">
              {/* Contextual Stats Bar */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {getStats().map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                        {stat.icon}
                      </div>
                      <span className={`text-[12px] font-black ${stat.change.includes('+') ? 'text-green-600' : 'text-amber-600'}`}>
                        {stat.change}
                      </span>
                    </div>
                    <div className="text-[24px] font-black text-slate-900">{stat.value}</div>
                    <div className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="relative flex-grow max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search entries..." 
                      className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-medium outline-none transition-all"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 text-slate-600 border border-slate-200 rounded-xl text-[13px] font-bold hover:bg-slate-100">
                      <Filter className="w-4 h-4" />
                      Filter
                    </button>
                    <button 
                      onClick={() => {
                        if (activeTab === 'providers') {
                          setIsAddingProvider(true)
                        } else if (activeTab === 'customers') {
                          setIsAddingCustomer(true)
                        }
                      }}
                      className="flex items-center gap-2 px-4 py-2.5 bg-[#1d1d1f] text-white rounded-xl text-[13px] font-black hover:bg-black"
                    >
                      <Plus className="w-4 h-4" />
                      Add New
                    </button>
                  </div>
                </div>

                {/* Content Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                        <th className="px-6 py-4">Name & Entity</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">{activeTab === 'providers' ? 'Verified' : 'Karma'}</th>
                        <th className="px-6 py-4">{activeTab === 'inquiries' ? 'Provider' : 'Date Joined'}</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeTab === 'providers' && MOCK_PROVIDERS.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                                <img src={p.logo} alt={p.name} className="w-7 h-7 object-contain rounded" />
                              </div>
                              <div>
                                <div className="text-[14px] font-black text-slate-900">{p.name}</div>
                                <div className="text-[12px] font-medium text-slate-500">{p.location}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-lg text-[11px] font-black uppercase tracking-wider">
                              <CheckCircle2 className="w-3 h-3" />
                              Active
                            </span>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${p.verified ? 'bg-[#0071e3]' : 'bg-slate-200'}`}></div>
                              <span className="text-[13px] font-bold text-slate-700">{p.verified ? 'YES' : 'NO'}</span>
                            </div>
                          </td>
                          <td className="px-6 py-5 text-[13px] font-medium text-slate-500">{p.founded}</td>
                          <td className="px-6 py-5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => setSelectedProvider(p)}
                                className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-[#0071e3] transition-all"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-red-500 transition-all">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {activeTab === 'customers' && mockCustomers.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-600">
                                {c.name.charAt(0)}
                              </div>
                              <div>
                                <div className="text-[14px] font-black text-slate-900">{c.name}</div>
                                <div className="text-[12px] font-medium text-slate-500">{c.company}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${c.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'} rounded-lg text-[11px] font-black uppercase tracking-wider`}>
                              <CheckCircle2 className="w-3 h-3" />
                              {c.status}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-[14px] font-black text-blue-600">{c.karma}</td>
                          <td className="px-6 py-5 text-[13px] font-medium text-slate-500">{c.joined}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => setSelectedCustomer(c)}
                                className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-[#0071e3] transition-all"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-red-500 transition-all">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {activeTab === 'inquiries' && mockInquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-slate-50/30 transition-colors group">
                          <td className="px-6 py-5">
                            <div>
                              <div className="text-[14px] font-black text-slate-900">{inq.project}</div>
                              <div className="text-[12px] font-medium text-slate-500">From: {inq.customer}</div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <span className="inline-flex px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg text-[11px] font-black uppercase tracking-wider">
                              {inq.status}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-[13px] font-bold text-slate-700">92% Match</td>
                          <td className="px-6 py-5">
                            <div className="text-[13px] font-black text-slate-900">{inq.provider}</div>
                            <div className="text-[11px] font-medium text-slate-400">{inq.date}</div>
                          </td>
                          <td className="px-6 py-5 text-right">
                            <button className="text-[12px] font-black text-[#0071e3] hover:underline">View Logic</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-6 bg-slate-50/30 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[12px] font-medium text-slate-500">Showing 1-10 of {activeTab === 'providers' ? '1,842' : '12,480'} entries</span>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-bold hover:bg-slate-50 transition-all">Previous</button>
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-bold hover:bg-slate-50 transition-all">Next</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default CmsDashboard
