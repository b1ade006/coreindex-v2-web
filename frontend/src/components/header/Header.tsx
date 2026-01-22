
import React, { useState, useEffect, useRef } from 'react'
import { INDUSTRIES, USE_CASES } from '../../constants'
import { Industry, UseCase } from '../../types'
import { FileText, BarChart3, Newspaper, Tags, User, LogOut, LayoutDashboard, Settings, ArrowRight, Menu, X, ChevronDown, ChevronRight } from 'lucide-react'

interface HeaderProps {
  onLogoClick?: () => void;
  onListAgency?: () => void;
  onIndustryClick?: (industry: Industry) => void;
  onViewAllIndustries?: () => void;
  onUseCaseClick?: (useCase: UseCase) => void;
  onViewAllCapabilities?: () => void;
  onCaseStudiesClick?: () => void;
  onMarketResearchClick?: () => void;
  onViewAllProviders?: () => void;
  onViewAllTalent?: () => void;
  onMethodologyClick?: () => void;
  onReviewsClick?: () => void;
  onLoginClick?: () => void;
  onLogout?: () => void;
  onAccountClick?: (subView?: 'shortlist' | 'profile' | 'settings') => void;
  isLoggedIn?: boolean;
}

const LogoIcon = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="50" fill="#0052FF"/>
    <path 
      fillRule="evenodd" 
      clipRule="evenodd" 
      d="M30 30H70V41H41V59H70V70H30V30Z" 
      fill="white"
    />
    <rect x="59" y="59" width="11" height="11" fill="white"/>
  </svg>
)

const Header: React.FC<HeaderProps> = ({ 
  onLogoClick, 
  onListAgency, 
  onIndustryClick,
  onViewAllIndustries,
  onUseCaseClick,
  onViewAllCapabilities,
  onCaseStudiesClick,
  onMarketResearchClick,
  onViewAllProviders,
  onViewAllTalent: _onViewAllTalent,
  onMethodologyClick,
  onReviewsClick,
  onLoginClick,
  onLogout,
  onAccountClick,
  isLoggedIn = false
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    setActiveDropdown(id)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = window.setTimeout(() => {
      setActiveDropdown(null)
    }, 150)
  }

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <>
      <div className="bg-[#1d1d1f] text-white py-2 text-center text-[11px] font-bold tracking-wider uppercase z-[110] relative">
        Vetted AI Partners for Enterprise & Scaleups. <button onClick={(e) => { e.preventDefault(); onMethodologyClick?.() }} className="underline text-blue-400 ml-1 hover:text-white transition-colors">Learn about our methodology</button>
      </div>

      <header 
        className={`sticky top-0 z-[100] transition-all duration-300 border-b border-gray-100 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm h-16' : 'bg-white h-20'}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between relative">
          
          <div className="flex items-center h-full">
            <a 
              href="/" 
              onClick={(e) => {
                if (onLogoClick) {
                  e.preventDefault()
                  onLogoClick()
                  closeMobileMenu()
                }
              }}
              className="flex items-center gap-3 group mr-6 lg:mr-12"
            >
              <div className="w-8 h-8 lg:w-10 lg:h-10 transition-all transform group-hover:rotate-12 group-hover:scale-110 duration-500">
                <LogoIcon />
              </div>
              <span className="text-[18px] lg:text-[22px] font-black tracking-tighter text-[#1d1d1f]">
                CoreIndex<span className="text-[#0071e3]">.AI</span>
                <span className="ml-1 text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full align-super">
                  Alpha
                </span>
              </span>
            </a>
            
            <nav className="hidden lg:flex h-full items-center">
              {/* BROWSE DROPDOWN */}
              <div 
                className="h-full flex items-center"
                onMouseEnter={() => handleMouseEnter('browse')}
                onMouseLeave={handleMouseLeave}
              >
                <button className={`flex items-center gap-1.5 px-5 h-full text-[14px] font-bold transition-colors ${activeDropdown === 'browse' ? 'text-[#0071e3]' : 'text-[#1d1d1f] hover:text-[#0071e3]'}`}>
                  Browse
                  <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === 'browse' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'browse' && (
                  <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] z-[200] animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-w-[1400px] mx-auto px-10 py-12 flex gap-12 max-h-[85vh] overflow-y-auto">
                      <div className="flex-[1.4]">
                        <div className="flex items-center justify-between mb-8 border-b border-gray-50 pb-4">
                          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Browse by Industry</h3>
                          <button onClick={() => { onViewAllIndustries?.(); setActiveDropdown(null) }} className="text-[13px] text-[#0071e3] font-bold hover:underline">View all {INDUSTRIES.length} industries &rarr;</button>
                        </div>
                        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                          {INDUSTRIES.slice(0, 10).map(ind => (
                            <button key={ind.id} onClick={() => { onIndustryClick?.(ind); setActiveDropdown(null) }} className="group/item flex gap-4 p-2 -m-2 rounded-xl hover:bg-gray-50 transition-colors text-left">
                              <div className="w-10 h-10 shrink-0 rounded-xl bg-gray-50 flex items-center justify-center text-[#1d1d1f] group-hover/item:text-[#0071e3] group-hover/item:bg-white group-hover/item:shadow-sm transition-all">
                                {React.isValidElement(ind.icon) ? React.cloneElement(ind.icon as React.ReactElement<any>, { className: 'w-5 h-5' }) : ind.icon}
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-[14px] font-extrabold text-[#1d1d1f] group-hover/item:text-[#0071e3] transition-colors whitespace-normal">{ind.name}</h4>
                                <p className="text-[11px] text-gray-400 font-medium leading-tight mt-0.5">{ind.description}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-50">
                          <button onClick={() => { onViewAllProviders?.(); setActiveDropdown(null) }} className="flex items-center gap-3 text-[14px] font-black text-[#0071e3] group/btn">
                             Search all 1,842 Vetted Agencies
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </div>
                      <div className="flex-1 border-l border-gray-100 pl-12">
                        <div className="flex items-center justify-between mb-8 border-b border-gray-50 pb-4">
                          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">By Capabilities</h3>
                          <button onClick={() => { onViewAllCapabilities?.(); setActiveDropdown(null) }} className="text-[13px] text-[#0071e3] font-bold hover:underline">Full directory &rarr;</button>
                        </div>
                        <div className="grid grid-cols-1 gap-y-6">
                          {USE_CASES.slice(0, 5).map(uc => (
                            <button key={uc.id} onClick={() => { onUseCaseClick?.(uc); setActiveDropdown(null) }} className="group/item flex gap-4 p-2 -m-2 rounded-xl hover:bg-gray-50 transition-colors text-left">
                              <div className="w-12 h-12 shrink-0 rounded-xl bg-gray-50 flex items-center justify-center text-[#1d1d1f] group-hover/item:text-[#0071e3] group-hover/item:bg-white group-hover/item:shadow-sm transition-all">
                                {React.isValidElement(uc.icon) ? React.cloneElement(uc.icon as React.ReactElement<any>, { className: 'w-6 h-6' }) : uc.icon}
                              </div>
                              <div>
                                <h4 className="text-[15px] font-extrabold text-[#1d1d1f] group-hover/item:text-[#0071e3] transition-colors whitespace-normal">{uc.name}</h4>
                                <p className="text-[13px] text-gray-400 font-medium leading-snug mt-1">{uc.description}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* RESOURCES DROPDOWN */}
              <div 
                className="h-full flex items-center relative"
                onMouseEnter={() => handleMouseEnter('resources')}
                onMouseLeave={handleMouseLeave}
              >
                <button className={`flex items-center gap-1.5 px-5 h-full text-[14px] font-bold transition-colors ${activeDropdown === 'resources' ? 'text-[#0071e3]' : 'text-[#1d1d1f] hover:text-[#0071e3]'}`}>
                  Resources
                  <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === 'resources' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'resources' && (
                  <div className="absolute top-full left-0 min-w-[340px] bg-white border border-gray-100 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.1)] rounded-b-2xl p-3 z-[200] animate-in fade-in slide-in-from-top-1 duration-150">
                    {[
                      { id: 'cs', title: 'Case Studies', desc: 'Real-world AI implementation results.', icon: <FileText className="w-5 h-5" />, action: onCaseStudiesClick },
                      { id: 'mr', title: 'Market Research', desc: 'Data-driven AI vendor performance.', icon: <BarChart3 className="w-5 h-5" />, action: onMarketResearchClick },
                      { id: 'in', title: 'Industry News', desc: 'The latest trends in corporate AI.', icon: <Newspaper className="w-5 h-5" /> },
                      { id: 'pg', title: 'Pricing Guides', desc: 'Typical project costs and models.', icon: <Tags className="w-5 h-5" /> }
                    ].map(item => (
                      <button 
                        key={item.id} 
                        onClick={() => { item.action?.(); setActiveDropdown(null) }}
                        className="w-full flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 group/res transition-colors text-left"
                      >
                        <div className="text-[#1d1d1f] group-hover/res:text-[#0071e3] transition-colors shrink-0 mt-0.5">{item.icon}</div>
                        <div>
                          <h4 className="text-[14px] font-bold text-[#1d1d1f] group-hover/res:text-[#0071e3] transition-colors">{item.title}</h4>
                          <p className="text-[12px] text-gray-400 font-medium mt-0.5 leading-tight">{item.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <button 
                onClick={(e) => { e.preventDefault(); onReviewsClick?.() }}
                className="text-[14px] px-5 font-bold text-[#1d1d1f] hover:text-[#0071e3] transition-colors h-full"
              >
                Reviews
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4 lg:gap-6 h-full">
            {isLoggedIn ? (
              <div 
                className="h-full hidden lg:flex items-center relative"
                onMouseEnter={() => handleMouseEnter('profile')}
                onMouseLeave={handleMouseLeave}
              >
                <button 
                  onClick={() => onAccountClick?.()}
                  className="flex items-center gap-3 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100"
                >
                  <div className="w-8 h-8 bg-[#1d1d1f] rounded-full flex items-center justify-center text-white text-[12px] font-black shadow-sm">A</div>
                  <span className="text-[14px] font-bold text-[#1d1d1f]">Alex</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === 'profile' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'profile' && (
                  <div className="absolute top-[80%] right-0 min-w-[220px] bg-white border border-gray-100 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] rounded-2xl p-2 z-[200] animate-in fade-in slide-in-from-top-1 duration-150">
                    <button onClick={() => { onAccountClick?.('shortlist'); setActiveDropdown(null) }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-[13px] font-bold text-[#1d1d1f] transition-all">
                      <LayoutDashboard className="w-4 h-4 text-[#0071e3]" />
                      My Dashboard
                    </button>
                    <button onClick={() => { onAccountClick?.('profile'); setActiveDropdown(null) }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-[13px] font-bold text-[#1d1d1f] transition-all">
                      <User className="w-4 h-4 text-[#0071e3]" />
                      Profile
                    </button>
                    <button onClick={() => { onAccountClick?.('settings'); setActiveDropdown(null) }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 text-[13px] font-bold text-[#1d1d1f] transition-all">
                      <Settings className="w-4 h-4 text-[#0071e3]" />
                      Account Settings
                    </button>
                    <div className="h-px bg-gray-50 my-1 mx-2" />
                    <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-[13px] font-bold text-red-500 transition-all">
                      <LogOut className="w-4 h-4" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={(e) => { e.preventDefault(); onLoginClick?.() }}
                className="hidden lg:block text-[14px] font-bold text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
              >
                Log In
              </button>
            )}
            
            <button 
              onClick={(e) => { e.preventDefault(); onListAgency?.() }}
              className="hidden sm:block bg-[#1d1d1f] hover:bg-black text-white px-7 py-3 rounded-full text-[14px] font-black shadow-lg shadow-gray-200 transition-all active:scale-95 transform"
            >
              List Your Agency
            </button>

            {/* HAMBURGER MENU BUTTON */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-gray-50 text-[#1d1d1f] hover:bg-gray-100 transition-all"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU OVERLAY */}
        <div className={`fixed inset-0 bg-white z-[1000] lg:hidden transition-all duration-500 transform ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col h-full overflow-y-auto px-6 py-8">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8">
                  <LogoIcon />
                </div>
                <span className="text-[20px] font-black tracking-tighter text-[#1d1d1f]">
                  CoreIndex<span className="text-[#0071e3]">.AI</span>
                </span>
              </div>
              <button 
                onClick={closeMobileMenu}
                className="p-2 rounded-full bg-gray-50 text-[#1d1d1f]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-10 flex-grow">
              {/* Main Links */}
              <div className="space-y-6">
                <button 
                  onClick={() => { onReviewsClick?.(); closeMobileMenu() }}
                  className="w-full flex items-center justify-between text-[24px] font-black text-[#1d1d1f]"
                >
                  Reviews <ChevronRight className="w-6 h-6 text-[#0071e3]" />
                </button>
                <button 
                  onClick={() => { onCaseStudiesClick?.(); closeMobileMenu() }}
                  className="w-full flex items-center justify-between text-[24px] font-black text-[#1d1d1f]"
                >
                  Case Studies <ChevronRight className="w-6 h-6 text-[#0071e3]" />
                </button>
                <button 
                  onClick={() => { onMarketResearchClick?.(); closeMobileMenu() }}
                  className="w-full flex items-center justify-between text-[24px] font-black text-[#1d1d1f]"
                >
                  Market Research <ChevronRight className="w-6 h-6 text-[#0071e3]" />
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Top Industries</h3>
                    <button onClick={() => { onViewAllIndustries?.(); closeMobileMenu() }} className="text-[12px] text-[#0071e3] font-bold">View all</button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {INDUSTRIES.slice(0, 6).map(ind => (
                      <button 
                        key={ind.id} 
                        onClick={() => { onIndustryClick?.(ind); closeMobileMenu() }}
                        className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 group transition-all text-center"
                      >
                        <div className="text-gray-400 group-hover:text-[#0071e3] transition-colors">{ind.icon}</div>
                        <span className="text-[11px] font-black text-[#1d1d1f] group-hover:text-[#0071e3]">{ind.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Capabilities</h3>
                    <button onClick={() => { onViewAllCapabilities?.(); closeMobileMenu() }} className="text-[12px] text-[#0071e3] font-bold">View all</button>
                  </div>
                  <div className="space-y-2">
                    {USE_CASES.slice(0, 4).map(uc => (
                      <button 
                        key={uc.id} 
                        onClick={() => { onUseCaseClick?.(uc); closeMobileMenu() }}
                        className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-all text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-[#1d1d1f] shrink-0">{uc.icon}</div>
                        <span className="text-[14px] font-bold text-[#1d1d1f]">{uc.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-12 pt-8 border-t border-gray-100 space-y-4">
              {isLoggedIn ? (
                <>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50">
                    <div className="w-12 h-12 bg-[#1d1d1f] rounded-full flex items-center justify-center text-white text-lg font-black">A</div>
                    <div>
                      <div className="text-[16px] font-black text-[#1d1d1f]">Alex Johnson</div>
                      <button onClick={() => { onAccountClick?.(); closeMobileMenu() }} className="text-[12px] font-bold text-[#0071e3]">View Dashboard</button>
                    </div>
                  </div>
                  <button 
                    onClick={() => { onLogout?.(); closeMobileMenu() }}
                    className="w-full py-4 text-center text-red-500 font-black text-[15px]"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => { onLoginClick?.(); closeMobileMenu() }}
                  className="w-full py-5 bg-[#0071e3] text-white rounded-2xl font-black text-[16px] shadow-xl shadow-blue-500/10"
                >
                  Log In to Account
                </button>
              )}
              <button 
                onClick={() => { onListAgency?.(); closeMobileMenu() }}
                className="w-full py-5 border border-gray-200 text-[#1d1d1f] rounded-2xl font-black text-[16px]"
              >
                List Your Agency
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
