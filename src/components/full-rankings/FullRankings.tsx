import React, { useState, useMemo } from 'react'
import { MOCK_PROVIDERS, INDUSTRIES } from '../../constants'
import { Provider } from '../../types'
import DetailedProviderCard from '../detailed-provider-card/DetailedProviderCard'
import { 
  ChevronRight, 
  Search, 
  ChevronDown,
  Trophy,
  Filter,
  BarChart3,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react'

interface Props {
  onViewProfile: (provider: Provider) => void;
  onBack: () => void;
}

const FullRankings: React.FC<Props> = ({ onViewProfile, onBack }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All Industries')
  const [sortBy, setSortBy] = useState<'score' | 'reviews' | 'hourly'>('score')

  const filteredAndSortedRankings = useMemo(() => {
    let list = [...MOCK_PROVIDERS]
    
    if (selectedIndustry !== 'All Industries') {
      list = list.filter(p => p.industries.includes(selectedIndustry))
    }

    if (sortBy === 'score') {
      list.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'reviews') {
      list.sort((a, b) => b.reviewsCount - a.reviewsCount)
    } else if (sortBy === 'hourly') {
      const getRateValue = (rate: string) => {
        const matches = rate.match(/\d+/)
        return matches ? parseInt(matches[0]) : 0
      }
      list.sort((a, b) => getRateValue(b.hourlyRate) - getRateValue(a.hourlyRate))
    }

    return list
  }, [selectedIndustry, sortBy])

  return (
    <div className="bg-[#fcfcfd] min-h-screen pb-32">
      {/* Simple Navigation & Header */}
      <header className="bg-white border-b border-gray-100 pt-12 pb-12">
        <div className="max-w-[1000px] mx-auto px-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest hover:text-[#0071e3] transition-colors mb-8"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back to Directory
          </button>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 border border-amber-100">
            <Trophy className="w-3.5 h-3.5" />
            2025 Global Index
          </div>
          
          <h1 className="text-[42px] lg:text-[52px] font-black text-[#1d1d1f] tracking-tighter leading-tight mb-4">
            The AI Service <span className="text-[#0071e3]">Elite.</span>
          </h1>
          
          <p className="text-[18px] text-gray-500 font-medium max-w-2xl leading-relaxed">
            A simplified ranking of the top-performing AI agencies globally, vetted for technical excellence and client ROI.
          </p>
        </div>
      </header>

      {/* Simplified Sticky Controls - Removed Scroll, added Wrap */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <div className="max-w-[1000px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <div className="p-2 bg-gray-50 rounded-lg text-gray-400 mr-1">
              <Filter className="w-4 h-4" />
            </div>
            <button 
              onClick={() => setSelectedIndustry('All Industries')}
              className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all whitespace-nowrap ${
                selectedIndustry === 'All Industries' 
                  ? 'bg-[#1d1d1f] text-white' 
                  : 'bg-white border border-gray-200 text-gray-500 hover:border-gray-300'
              }`}
            >
              All Segments
            </button>
            {INDUSTRIES.slice(0, 5).map(ind => (
              <button 
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.name)}
                className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all whitespace-nowrap ${
                  selectedIndustry === ind.name 
                    ? 'bg-[#1d1d1f] text-white' 
                    : 'bg-white border border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
            <span className="text-[12px] font-black text-gray-400 uppercase tracking-widest">Sort</span>
            <div className="relative">
              <select 
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-2 text-[13px] font-bold text-[#1d1d1f] outline-none cursor-pointer hover:border-[#0071e3]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
              >
                <option value="score">Performance</option>
                <option value="reviews">Volume</option>
                <option value="hourly">Market Rate</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Centered Ranking List */}
      <section className="max-w-[1000px] mx-auto px-6 mt-12">
        {/* Market Pulse Mini Banner */}
        <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#0071e3] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/10">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[14px] font-black text-[#1d1d1f]">Real-time Market Pulse</div>
              <p className="text-[12px] text-gray-500 font-medium">Enterprise demand for LLM Fine-tuning is up 42% this quarter.</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-600" />
              <span className="text-[11px] font-black uppercase text-gray-400 tracking-widest">Vetting Active</span>
            </div>
            <div className="w-px h-8 bg-blue-100"></div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0071e3]" />
              <span className="text-[11px] font-black uppercase text-gray-400 tracking-widest">Neutral Rankings</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {filteredAndSortedRankings.map((provider, index) => (
            <div key={provider.id} className="transition-all duration-300">
              <DetailedProviderCard 
                provider={provider} 
                rank={index + 1} 
                onViewProfile={onViewProfile}
              />
            </div>
          ))}
        </div>

        {filteredAndSortedRankings.length === 0 && (
          <div className="bg-white border-2 border-dashed border-gray-100 rounded-[40px] py-32 text-center">
            <Search className="w-10 h-10 text-gray-200 mx-auto mb-6" />
            <h3 className="text-[20px] font-black text-[#1d1d1f] mb-2">No rankings match your criteria</h3>
            <p className="text-gray-400 font-medium mb-8">Try selecting a different segment or clearing filters.</p>
            <button 
              onClick={() => setSelectedIndustry('All Industries')}
              className="bg-[#1d1d1f] text-white px-10 py-4 rounded-2xl font-black text-[15px] hover:bg-black"
            >
              Reset Filters
            </button>
          </div>
        )}

        <div className="mt-20 border-t border-gray-100 pt-16 text-center">
          <p className="text-gray-400 font-medium mb-8 max-w-md mx-auto">
            Our rankings are updated weekly based on client verification and technical audits.
          </p>
          <button className="px-12 py-4 bg-white border border-gray-200 rounded-2xl font-black text-[15px] hover:border-[#0071e3] hover:text-[#0071e3] transition-all shadow-sm">
            Load Historical Rankings
          </button>
        </div>
      </section>
    </div>
  )
}

export default FullRankings