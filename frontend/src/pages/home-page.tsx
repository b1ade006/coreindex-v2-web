import { useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Hero from '../components/hero/Hero'
import CategoryGrid from '../components/category-grid/CategoryGrid'
import ProviderCard from '../components/provider-card/ProviderCard'
import ReviewFeed from '../components/review-feed/ReviewFeed'
import TopRatedSection from '../components/top-rated-section/TopRatedSection'
import { Users, Globe, Award, TrendingUp, Cpu, Zap, ArrowRight } from 'lucide-react'
import { INDUSTRIES, USE_CASES, MOCK_PROVIDERS, RECENT_REVIEWS } from '../constants'
import { Provider, Industry, UseCase } from '../types'

function HomePage () {
  const navigate = useNavigate()

  const topRatedProviders = useMemo(() => 
    [...MOCK_PROVIDERS].sort((a, b) => b.rating - a.rating).slice(0, 3)
  , [])

  const qualifiedPartners = useMemo(() => {
    const topIds = topRatedProviders.map(p => p.id)
    return MOCK_PROVIDERS.filter(p => !topIds.includes(p.id)).slice(0, 8)
  }, [topRatedProviders])

  const providerBenefits = useMemo(() => [
    {
      title: 'Targeted Enterprise Leads',
      desc: 'Connect directly with decision-makers from Fortune 500s actively seeking AI partners.',
      icon: <Users className="w-6 h-6 text-white" />
    },
    {
      title: 'Global Search Visibility',
      desc: 'Rank across 50+ specialized AI categories and industry niches.',
      icon: <Globe className="w-6 h-6 text-white" />
    },
    {
      title: 'Verified Industry Authority',
      desc: 'Build instant trust with the \'Verified Partner\' badge and technical audits.',
      icon: <Award className="w-6 h-6 text-white" />
    },
    {
      title: 'Market Intelligence',
      desc: 'Access real-time data on trending sectors and technical needs.',
      icon: <TrendingUp className="w-6 h-6 text-white" />
    },
    {
      title: 'AI Match-Making',
      desc: 'Our neural selection engine recommends you based on your tech stack.',
      icon: <Cpu className="w-6 h-6 text-white" />
    },
    {
      title: 'Unrivaled ROI',
      desc: 'Join a marketplace where one listing puts you in front of thousands of CTOs.',
      icon: <Zap className="w-6 h-6 text-white" />
    }
  ], [])

  const handleSearch = useCallback((query: string) => {
    navigate('/search', { state: { query } })
  }, [navigate])

  const handleViewProfile = useCallback((provider: Provider) => {
    navigate(`/providers/${provider.id}`, { state: { provider } })
  }, [navigate])

  const handleItemClick = useCallback((item: Industry | UseCase) => {
    navigate('/search', { state: { category: { id: item.id, name: item.name } } })
  }, [navigate])

  const handleViewAllProviders = useCallback(() => {
    navigate('/providers')
  }, [navigate])

  const handleGetListed = useCallback(() => {
    navigate('/get-listed')
  }, [navigate])

  const handleRankings = useCallback(() => {
    navigate('/rankings')
  }, [navigate])

  return (
    <>
      <Hero onSearch={handleSearch} />
      <TopRatedSection onViewProfile={handleViewProfile} onRankingsClick={handleRankings} />
      
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-8">
          <CategoryGrid 
            title="Industry Segments" 
            items={INDUSTRIES.slice(0, 8)} 
            type="industry" 
            onItemClick={handleItemClick}
          />
        </div>
      </section>
    
      <section className="bg-white py-10">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-6">
            <div>
              <h2 className="text-[32px] font-extrabold tracking-tight text-[#1d1d1f]">Qualified Partners</h2>
              <p className="text-[16px] text-[#86868b] mt-1 font-medium">Browse our exhaustive list of verified AI service providers.</p>
            </div>
          </div>
        
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualifiedPartners.map((provider) => (
              <div key={provider.id} onClick={() => handleViewProfile(provider)} className="cursor-pointer">
                <ProviderCard provider={provider} />
              </div>
            ))}
          </div>
        
          <div className="mt-10 text-center">
            <button onClick={handleViewAllProviders} className="px-9 py-3.5 btn-apple text-[14px] gap-3 mx-auto shadow-xl group">
              View All 1,840 Providers
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white py-2 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-[#1d1d1f] rounded-[40px] p-8 lg:p-10 relative overflow-hidden text-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] border border-gray-800">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0071e3] opacity-10 blur-[150px] rounded-full -mr-72 -mt-72"></div>
            <div className="relative z-10">
              <div className="mb-10 flex flex-col items-center text-center">
                <h3 className="text-[32px] lg:text-[44px] font-extrabold tracking-tighter mb-3 leading-tight">Scale your AI agency <span className="text-[#0071e3]">to the next level.</span></h3>
                <div className="w-16 h-1 bg-[#0071e3] rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
                {providerBenefits.map((benefit, idx) => (
                  <div key={idx} className="group transition-all flex gap-4">
                    <div 
                      className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center 
                               bg-gradient-to-br from-[#0071e3] to-[#004a99] 
                               border border-white/20 
                               shadow-[0_0_20px_rgba(0,113,227,0.4)] 
                               animate-shine animate-float overflow-hidden"
                      style={{ animationDelay: `${idx * 0.5}s` }}
                    >
                      <div className="relative z-10">{benefit.icon}</div>
                    </div>
                    <div>
                      <h4 className="text-[16px] font-extrabold text-white mb-0.5 tracking-tight group-hover:text-[#0071e3] transition-colors">{benefit.title}</h4>
                      <p className="text-[12px] text-gray-400 font-medium leading-tight line-clamp-2">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-col items-center gap-6">
                <button onClick={handleGetListed} className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-10 py-3.5 rounded-full font-black text-[15px] shadow-2xl shadow-blue-500/20 active:scale-95 transition-all whitespace-nowrap">Get listed on CoreIndex</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-gray-100 mt-6">
        <div className="max-w-[1400px] mx-auto px-8">
          <CategoryGrid title="Popular AI Services" items={USE_CASES.slice(0, 8)} type="useCase" onItemClick={handleItemClick} />
        </div>
      </section>
      
      <ReviewFeed reviews={RECENT_REVIEWS} />
    </>
  )
}

export default HomePage
