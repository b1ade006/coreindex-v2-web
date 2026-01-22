import { lazy } from 'react'
import { RouteObject } from 'react-router-dom'
import MainLayout from '../layouts/main-layout'
import MinimalLayout from '../layouts/minimal-layout'

const HomePage = lazy(() => import('../pages/home-page'))
const SearchResultsPage = lazy(() => import('../pages/search-results-page'))
const ProviderProfilePage = lazy(() => import('../pages/provider-profile-page'))
const GetListedPage = lazy(() => import('../pages/get-listed-page'))
const MethodologyPage = lazy(() => import('../pages/methodology-page'))
const ReviewsDirectoryPage = lazy(() => import('../pages/reviews-directory-page'))
const AccountDashboardPage = lazy(() => import('../pages/account-dashboard-page'))
const ProviderDashboardPage = lazy(() => import('../pages/provider-dashboard-page'))
const FullRankingsPage = lazy(() => import('../pages/full-rankings-page'))
const PaymentPage = lazy(() => import('../pages/payment-page'))
const IndustriesLandingPage = lazy(() => import('../pages/industries-landing-page'))
const CapabilitiesLandingPage = lazy(() => import('../pages/capabilities-landing-page'))
const CaseStudiesLandingPage = lazy(() => import('../pages/case-studies-landing-page'))
const CaseStudyDetailPage = lazy(() => import('../pages/case-study-detail-page'))
const ProvidersLandingPage = lazy(() => import('../pages/providers-landing-page'))
const AdvertisingLandingPage = lazy(() => import('../pages/advertising-landing-page'))
const ClaimProfileLandingPage = lazy(() => import('../pages/claim-profile-landing-page'))
const NeuralMatchingLandingPage = lazy(() => import('../pages/neural-matching-landing-page'))
const NeuralMatchingResultsPage = lazy(() => import('../pages/neural-matching-results-page'))
const CmsDashboardPage = lazy(() => import('../pages/cms-dashboard-page'))
const ProviderSponsorshipPage = lazy(() => import('../pages/provider-sponsorship-page'))
const AboutUsPage = lazy(() => import('../pages/about-us-page'))
const NewsletterLandingPage = lazy(() => import('../pages/newsletter-landing-page'))
const PartnerProgramPage = lazy(() => import('../pages/partner-program-page'))
const PartnershipApplicationPage = lazy(() => import('../pages/partnership-application-page'))
const MarketResearchPage = lazy(() => import('../pages/market-research-page'))
const HowToHirePage = lazy(() => import('../pages/how-to-hire-page'))
const ProjectCatalogPage = lazy(() => import('../pages/project-catalog-page'))
const TalentScoutPage = lazy(() => import('../pages/talent-scout-page'))
const SafetySecurityPage = lazy(() => import('../pages/safety-security-page'))

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'search', element: <SearchResultsPage /> },
      { path: 'providers/:id', element: <ProviderProfilePage /> },
      { path: 'get-listed', element: <GetListedPage /> },
      { path: 'methodology', element: <MethodologyPage /> },
      { path: 'reviews', element: <ReviewsDirectoryPage /> },
      { path: 'account', element: <AccountDashboardPage /> },
      { path: 'provider-account', element: <ProviderDashboardPage /> },
      { path: 'rankings', element: <FullRankingsPage /> },
      { path: 'industries', element: <IndustriesLandingPage /> },
      { path: 'capabilities', element: <CapabilitiesLandingPage /> },
      { path: 'case-studies', element: <CaseStudiesLandingPage /> },
      { path: 'case-studies/:id', element: <CaseStudyDetailPage /> },
      { path: 'providers', element: <ProvidersLandingPage /> },
      { path: 'advertising', element: <AdvertisingLandingPage /> },
      { path: 'claim-profile', element: <ClaimProfileLandingPage /> },
      { path: 'neural-matching', element: <NeuralMatchingLandingPage /> },
      { path: 'neural-matching/results', element: <NeuralMatchingResultsPage /> },
      { path: 'about', element: <AboutUsPage /> },
      { path: 'newsletter', element: <NewsletterLandingPage /> },
      { path: 'partner-program', element: <PartnerProgramPage /> },
      { path: 'market-research', element: <MarketResearchPage /> },
      { path: 'how-to-hire', element: <HowToHirePage /> },
      { path: 'projects', element: <ProjectCatalogPage /> },
      { path: 'talent', element: <TalentScoutPage /> },
      { path: 'safety', element: <SafetySecurityPage /> },
      { path: 'sponsorship', element: <ProviderSponsorshipPage /> }
    ]
  },
  {
    path: '/',
    element: <MinimalLayout />,
    children: [
      { path: 'payment', element: <PaymentPage /> },
      { path: 'cms', element: <CmsDashboardPage /> },
      { path: 'partnership-application', element: <PartnershipApplicationPage /> }
    ]
  }
]
