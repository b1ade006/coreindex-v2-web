
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProviderCard from './components/ProviderCard';
import ReviewFeed from './components/ReviewFeed';
import TopRatedSection from './components/TopRatedSection';
import Footer from './components/Footer';
import SearchResults from './components/SearchResults';
import ProviderProfile from './components/ProviderProfile';
import GetListed from './components/GetListed';
import Methodology from './components/Methodology';
import ReviewsDirectory from './components/ReviewsDirectory';
import LoginModal from './components/LoginModal';
import ProviderLoginModal from './components/ProviderLoginModal';
import AccountDashboard from './components/AccountDashboard';
import ProviderDashboard from './components/ProviderDashboard';
import FullRankings from './components/FullRankings';
import ReviewModal from './components/ReviewModal';
import PaymentPage from './components/PaymentPage';
import IndustriesLanding from './components/IndustriesLanding';
import CapabilitiesLanding from './components/CapabilitiesLanding';
import CaseStudiesLanding from './components/CaseStudiesLanding';
import CaseStudyDetail from './components/CaseStudyDetail';
import ProvidersLanding from './components/ProvidersLanding';
import AdvertisingLanding from './components/AdvertisingLanding';
import ClaimProfileLanding from './components/ClaimProfileLanding';
import NeuralMatchingLanding from './components/NeuralMatchingLanding';
import NeuralMatchingResults from './components/NeuralMatchingResults';
import InquiryModal from './components/InquiryModal';
import CmsDashboard from './components/CmsDashboard';
import ProviderSponsorship from './components/ProviderSponsorship';
import AboutUs from './components/AboutUs';
import NewsletterLanding from './components/NewsletterLanding';
import PartnerProgram from './components/PartnerProgram';
import PartnershipApplication from './components/PartnershipApplication';
import MarketResearch from './components/MarketResearch';
import HowToHire from './components/HowToHire';
import ProjectCatalog from './components/ProjectCatalog';
import TalentScout from './components/TalentScout';
import SafetySecurity from './components/SafetySecurity';
import { 
  Users, 
  Globe, 
  Award, 
  TrendingUp, 
  Cpu, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { INDUSTRIES, USE_CASES, MOCK_PROVIDERS, RECENT_REVIEWS } from './constants';
import { Provider, Industry, UseCase, Inquiry } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'results' | 'provider' | 'get-listed' | 'methodology' | 'reviews' | 'account' | 'provider-account' | 'rankings' | 'payment' | 'industries-landing' | 'capabilities-landing' | 'case-studies-landing' | 'case-study-detail' | 'providers-landing' | 'advertising-landing' | 'claim-profile' | 'neural-matching' | 'neural-matching-results' | 'cms' | 'provider-sponsorship' | 'about-us' | 'newsletter-landing' | 'partner-program' | 'partnership-application' | 'market-research' | 'how-to-hire' | 'project-catalog' | 'talent-scout' | 'safety-security'>('home');
  const [dashboardSubView, setDashboardSubView] = useState<'shortlist' | 'profile' | 'settings' | 'inquiries'>('shortlist');
  const [selectedProviders, setSelectedProviders] = useState<Provider[]>([]);
  const [claimingProvider, setClaimingProvider] = useState<Provider | null>(null);
  const [activeCategory, setActiveCategory] = useState<Industry | UseCase | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [matchingCriteria, setMatchingCriteria] = useState<any>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isProviderLoginOpen, setIsProviderLoginOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'buyer' | 'provider'>('buyer');
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [isProviderVerified, setIsProviderVerified] = useState(false);
  const [shortlist, setShortlist] = useState<Provider[]>(MOCK_PROVIDERS.slice(0, 2));
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Memoize top providers to ensure consistency between TopRated and Deduplication logic
  const topRatedProviders = useMemo(() => 
    [...MOCK_PROVIDERS].sort((a, b) => b.rating - a.rating).slice(0, 3)
  , []);

  // Filter Qualified Partners to ensure NO overlap with Top Rated section
  const qualifiedPartners = useMemo(() => {
    const topIds = topRatedProviders.map(p => p.id);
    return MOCK_PROVIDERS.filter(p => !topIds.includes(p.id)).slice(0, 8);
  }, [topRatedProviders]);

  const handleSearch = (query: string) => {
    const lowerQuery = query.toLowerCase().trim();
    
    // Check if the query matches an industry name
    const industryMatch = INDUSTRIES.find(i => i.name.toLowerCase() === lowerQuery);
    // Check if the query matches a use case name
    const useCaseMatch = USE_CASES.find(u => u.name.toLowerCase() === lowerQuery);

    if (industryMatch) {
      setActiveCategory(industryMatch);
      setSearchQuery('');
    } else if (useCaseMatch) {
      setActiveCategory(useCaseMatch);
      setSearchQuery('');
    } else {
      setActiveCategory(null);
      setSearchQuery(query);
    }
    
    setView('results');
    setSelectedProviders([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setView('home');
    setSelectedProviders([]);
    setActiveCategory(null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProfile = (provider: Provider) => {
    setSelectedProviders([provider]);
    setView('provider');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestQuote = (input: Provider | Provider[]) => {
    const providersArray = Array.isArray(input) ? input : [input];
    setSelectedProviders(providersArray);
    setIsInquiryOpen(true);
  };

  const handleGetListed = () => {
    setView('get-listed');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClaimProfile = (provider: Provider) => {
    setClaimingProvider(provider);
    setView('claim-profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNeuralMatching = () => {
    setView('neural-matching');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNeuralMatchingComplete = (criteria: any) => {
    setMatchingCriteria(criteria);
    setView('neural-matching-results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMethodology = () => {
    setView('methodology');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviews = () => {
    setView('reviews');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCaseStudies = () => {
    setView('case-studies-landing');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarketResearch = () => {
    setView('market-research');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHowToHire = () => {
    setView('how-to-hire');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectCatalog = () => {
    setView('project-catalog');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTalentScout = () => {
    setView('talent-scout');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSafetySecurity = () => {
    setView('safety-security');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCaseStudyDetail = () => {
    setView('case-study-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAllProviders = () => {
    setView('providers-landing');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAdvertising = () => {
    setView('advertising-landing');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRankings = () => {
    setView('rankings');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAboutUs = () => {
    setView('about-us');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletter = () => {
    setView('newsletter-landing');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePartnerProgram = () => {
    setView('partner-program');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePartnershipApplication = () => {
    setView('partnership-application');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAccount = (subView: 'shortlist' | 'profile' | 'settings' | 'inquiries' = 'shortlist') => {
    if (isLoggedIn) {
      if (userRole === 'provider') {
        setView('provider-account');
      } else {
        setDashboardSubView(subView);
        setView('account');
      }
      setSelectedProviders([]);
      setActiveCategory(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLoginSuccess = (role: 'buyer' | 'provider' = 'buyer', tier?: string) => {
    setIsLoggedIn(true);
    setUserRole(role);
    if (role === 'provider') {
      if (tier === 'Verified' || selectedTier === 'Verified') {
        setView('payment');
      } else {
        setView('provider-account');
      }
    } else {
      if (view === 'home' || view === 'results' || view === 'provider') {
        // stay
      } else {
        setView('home');
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setView('home');
  };

  const handleToggleShortlist = (provider: Provider) => {
    const isAlreadyShortlisted = shortlist.some(p => p.id === provider.id);
    if (isAlreadyShortlisted) {
      setShortlist(prev => prev.filter(p => p.id !== provider.id));
    } else {
      setShortlist(prev => [...prev, provider]);
    }
  };

  const handleRemoveFromShortlist = (id: string) => {
    setShortlist(prev => prev.filter(p => p.id !== id));
  };

  const handleItemClick = (item: Industry | UseCase) => {
    setActiveCategory(item);
    setSearchQuery('');
    setView('results');
    setSelectedProviders([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAllIndustries = () => {
    setView('industries-landing');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewAllCapabilities = () => {
    setView('capabilities-landing');
    setSelectedProviders([]);
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSuccess = (projectData: any) => {
    // Logic to add individual inquiries for each selected provider
    const newInquiries: Inquiry[] = selectedProviders.map(provider => ({
      id: `inq-${Date.now()}-${provider.id}`,
      providerId: provider.id,
      providerName: provider.name,
      providerLogo: provider.logo,
      project: projectData.projectName,
      date: "Just now",
      status: "Awaiting Response",
      budget: projectData.budget,
      brief: projectData.projectBrief,
      timeline: projectData.timeline
    }));

    setInquiries(prev => [...newInquiries, ...prev]);
    setIsLoggedIn(true);
    setUserRole('buyer');
    setDashboardSubView('inquiries');
    setView('account');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const providerBenefits = [
    {
      title: "Targeted Enterprise Leads",
      desc: "Connect directly with decision-makers from Fortune 500s actively seeking AI partners.",
      icon: <Users className="w-6 h-6 text-white" />
    },
    {
      title: "Global Search Visibility",
      desc: "Rank across 50+ specialized AI categories and industry niches.",
      icon: <Globe className="w-6 h-6 text-white" />
    },
    {
      title: "Verified Industry Authority",
      desc: "Build instant trust with the 'Verified Partner' badge and technical audits.",
      icon: <Award className="w-6 h-6 text-white" />
    },
    {
      title: "Market Intelligence",
      desc: "Access real-time data on trending sectors and technical needs.",
      icon: <TrendingUp className="w-6 h-6 text-white" />
    },
    {
      title: "AI Match-Making",
      desc: "Our neural selection engine recommends you based on your tech stack.",
      icon: <Cpu className="w-6 h-6 text-white" />
    },
    {
      title: "Unrivaled ROI",
      desc: "Join a marketplace where one listing puts you in front of thousands of CTOs.",
      icon: <Zap className="w-6 h-6 text-white" />
    }
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#0071e3]/10 selection:text-[#0071e3]">
      {view !== 'payment' && view !== 'cms' && view !== 'partnership-application' && (
        <Header 
          onLogoClick={handleGoHome} 
          onListAgency={handleGetListed} 
          onIndustryClick={handleItemClick}
          onViewAllIndustries={handleViewAllIndustries}
          onUseCaseClick={handleItemClick}
          onViewAllCapabilities={handleViewAllCapabilities}
          onCaseStudiesClick={handleCaseStudies}
          onMarketResearchClick={handleMarketResearch}
          onMethodologyClick={handleMethodology}
          onReviewsClick={handleReviews}
          onViewAllProviders={handleViewAllProviders}
          onViewAllTalent={handleTalentScout}
          onLoginClick={() => setIsLoginOpen(true)}
          onAccountClick={(sub) => handleAccount(sub as any)}
          onLogout={handleLogout}
          isLoggedIn={isLoggedIn}
        />
      )}
      
      <main className="flex-grow">
        {view === 'home' && (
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
                  {/* Use the DEDUPLICATED qualifiedPartners list to ensure variety */}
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
        )}
        {view === 'results' && (
          <SearchResults 
            onViewProfile={handleViewProfile} 
            onRequestQuote={handleRequestQuote}
            activeCategory={activeCategory} 
            searchQuery={searchQuery}
            onNeuralMatching={handleNeuralMatching} 
            onSearch={handleSearch}
          />
        )}
        {view === 'provider' && selectedProviders.length > 0 && (
          <ProviderProfile 
            provider={selectedProviders[0]} 
            onBack={handleGoHome} 
            shortlist={shortlist}
            onToggleShortlist={handleToggleShortlist}
            onWriteReview={() => setIsReviewOpen(true)}
            onViewProfile={handleViewProfile}
            onClaimPage={() => handleClaimProfile(selectedProviders[0])}
            onContactCompany={() => setIsInquiryOpen(true)}
            isLoggedIn={isLoggedIn}
            onLoginClick={() => setIsLoginOpen(true)}
          />
        )}
        {view === 'industries-landing' && (
          <IndustriesLanding onIndustryClick={handleItemClick} onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
        )}
        {view === 'capabilities-landing' && (
          <CapabilitiesLanding onCapabilityClick={handleItemClick} onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
        )}
        {view === 'case-studies-landing' && (
          <CaseStudiesLanding onBack={handleGoHome} onViewProvider={handleViewProfile} onCaseStudyClick={handleCaseStudyDetail} />
        )}
        {view === 'market-research' && (
          <MarketResearch onBack={handleGoHome} />
        )}
        {view === 'how-to-hire' && (
          <HowToHire onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
        )}
        {view === 'project-catalog' && (
          <ProjectCatalog onBack={handleGoHome} onViewProvider={handleViewProfile} />
        )}
        {view === 'talent-scout' && (
          <TalentScout onBack={handleGoHome} onNeuralMatching={handleNeuralMatching} />
        )}
        {view === 'safety-security' && (
          <SafetySecurity onBack={handleGoHome} />
        )}
        {view === 'case-study-detail' && (
          <CaseStudyDetail onBack={handleCaseStudies} onViewProvider={handleViewProfile} />
        )}
        {view === 'providers-landing' && (
          <ProvidersLanding onBack={handleGoHome} onViewProfile={handleViewProfile} onNeuralMatching={handleNeuralMatching} />
        )}
        {view === 'advertising-landing' && (
          <AdvertisingLanding onBack={handleGetListed} onSponsorshipClick={() => setView('provider-sponsorship')} />
        )}
        {view === 'claim-profile' && claimingProvider && (
          <ClaimProfileLanding 
            provider={claimingProvider} 
            onBack={() => setView('provider')} 
            onSelectTier={(tier) => {
              setSelectedTier(tier);
              handleLoginSuccess('provider', tier);
            }}
          />
        )}
        {view === 'neural-matching' && (
          <NeuralMatchingLanding onBack={handleGoHome} onComplete={handleNeuralMatchingComplete} />
        )}
        {view === 'neural-matching-results' && (
          <NeuralMatchingResults criteria={matchingCriteria} onBack={handleGoHome} onViewProfile={handleViewProfile} />
        )}
        {view === 'get-listed' && (
          <GetListed 
            onBack={handleGoHome} 
            onViewAdvertising={handleViewAdvertising}
            onProviderLogin={(role, tier) => {
              setSelectedTier(tier || null);
              handleLoginSuccess(role, tier);
            }} 
          />
        )}
        {view === 'payment' && (
          <PaymentPage 
            onSuccess={() => {
              setIsProviderVerified(true);
              setView('provider-account');
            }} 
            onCancel={() => setView('get-listed')}
          />
        )}
        {view === 'methodology' && <Methodology onBack={handleGoHome} />}
        {view === 'reviews' && <ReviewsDirectory onViewProfile={handleViewProfile} onBack={handleGoHome} />}
        {view === 'rankings' && <FullRankings onViewProfile={handleViewProfile} onBack={handleGoHome} />}
        {view === 'about-us' && <AboutUs onBack={handleGoHome} />}
        {view === 'newsletter-landing' && <NewsletterLanding onBack={handleGoHome} />}
        {view === 'partner-program' && <PartnerProgram onBack={handleGoHome} onApply={handlePartnershipApplication} />}
        {view === 'partnership-application' && <PartnershipApplication onBack={handlePartnerProgram} />}
        {view === 'account' && (
          <AccountDashboard 
            initialTab={dashboardSubView}
            shortlist={shortlist} 
            inquiries={inquiries}
            onViewProfile={handleViewProfile} 
            onRemoveFromShortlist={handleRemoveFromShortlist} 
          />
        )}
        {view === 'provider-account' && (
          <ProviderDashboard 
            verified={isProviderVerified}
            onUpgrade={() => setView('payment')} 
            onManageSponsorship={() => setView('provider-sponsorship')}
          />
        )}
        {view === 'cms' && <CmsDashboard onBack={handleGoHome} />}
        {view === 'provider-sponsorship' && <ProviderSponsorship onBack={() => setView('provider-account')} />}
      </main>

      {view !== 'payment' && view !== 'cms' && view !== 'provider-sponsorship' && view !== 'partnership-application' && (
        <Footer 
          onListAgency={handleGetListed} 
          onProviderLogin={() => {
            setIsLoggedIn(true);
            setUserRole('provider');
            setIsProviderVerified(false);
            setView('provider-account');
            window.scrollTo({ top: 0 });
          }} 
          onProviderVerifiedLogin={() => {
            setIsLoggedIn(true);
            setUserRole('provider');
            setIsProviderVerified(true);
            setView('provider-account');
            window.scrollTo({ top: 0 });
          }}
          onLoginClick={() => setIsLoginOpen(true)}
          onNeuralMatching={handleNeuralMatching}
          onCmsClick={() => { setView('cms'); window.scrollTo({ top: 0 }); }}
          onAdvertisingClick={handleViewAdvertising}
          onAboutClick={handleAboutUs}
          onNewsletterClick={handleNewsletter}
          onPartnerProgramClick={handlePartnerProgram}
          onHowToHireClick={handleHowToHire}
          onProjectCatalogClick={handleProjectCatalog}
          onSafetySecurityClick={handleSafetySecurity}
        />
      )}
      
      <div id="modals">
        <LoginModal 
          isOpen={isLoginOpen} 
          onClose={() => setIsLoginOpen(false)} 
          onLoginSuccess={() => handleLoginSuccess('buyer')}
        />

        <ProviderLoginModal
          isOpen={isProviderLoginOpen}
          onClose={() => setIsProviderLoginOpen(false)}
          onLoginSuccess={() => handleLoginSuccess('provider')}
        />

        <ReviewModal
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
          provider={selectedProviders[0] || null}
          isLoggedIn={isLoggedIn}
          onLoginSuccess={() => handleLoginSuccess('buyer')}
        />

        <InquiryModal
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
          providers={selectedProviders}
          isLoggedIn={isLoggedIn}
          onSuccess={handleContactSuccess}
        />
      </div>
    </div>
  );
};

export default App;
