
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MOCK_PROVIDERS, INDUSTRIES, USE_CASES } from '../constants';
import DetailedProviderCard from './DetailedProviderCard';
import { 
  ChevronDown, 
  ChevronLeft,
  ChevronRight, 
  Sparkles, 
  Check, 
  X, 
  Send, 
  Search 
} from 'lucide-react';
import { Provider, Industry, UseCase } from '../types';

interface Props {
  onViewProfile?: (provider: Provider) => void;
  onRequestQuote?: (provider: Provider | Provider[]) => void;
  activeCategory?: Industry | UseCase | null;
  searchQuery?: string;
  onNeuralMatching?: () => void;
  onSearch?: (query: string) => void;
}

const SearchResults: React.FC<Props> = ({ 
  onViewProfile, 
  onRequestQuote, 
  activeCategory, 
  searchQuery = '', 
  onNeuralMatching,
  onSearch
}) => {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);
  
  const totalCount = useMemo(() => {
    const seed = activeCategory?.name || searchQuery || "Default";
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash % 550) + 300;
  }, [activeCategory, searchQuery]);

  const totalPages = Math.ceil(totalCount / 10);

  const filteredProviders = useMemo(() => {
    let list = MOCK_PROVIDERS;
    if (activeCategory) {
      list = list.filter(p => 
        p.industries.includes(activeCategory.name) || 
        p.useCases.includes(activeCategory.name)
      );
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.industries.some(i => i.toLowerCase().includes(q)) ||
        p.useCases.some(u => u.toLowerCase().includes(q))
      );
    }
    return list;
  }, [activeCategory, searchQuery]);

  const providers = useMemo(() => {
    if (searchQuery && filteredProviders.length === 0) return [];
    const results = [...filteredProviders];
    if (results.length >= 10) return results.slice(0, 10);
    const others = MOCK_PROVIDERS
      .filter(p => !results.find(r => r.id === p.id))
      .sort((a, b) => b.rating - a.rating);
    const paddedResults = [...results];
    while (paddedResults.length < 10 && others.length > 0) {
      paddedResults.push(others.shift()!);
    }
    return paddedResults;
  }, [filteredProviders, searchQuery]);

  const sponsoredProviders = useMemo(() => providers.slice(0, 1), [providers]);
  const organicProviders = useMemo(() => providers.slice(1), [providers]);

  const filterData = {
    'Service Type': USE_CASES.map(uc => uc.name),
    'Industry Focus': INDUSTRIES.map(ind => ind.name),
    'Min. Project Size': ['$1,000+', '$5,000+', '$10,000+', '$25,000+', '$50,000+', '$100,000+'],
    'Hourly Rate': ['<$50 / hr', '$50 - $99 / hr', '$100 - $149 / hr', '$150 - $199 / hr', '$200 - $300 / hr', '$300+ / hr'],
    'Company Size': ['1 (Freelance)', '2 - 9', '10 - 49', '50 - 249', '250 - 999', '1,000+'],
    'Location': ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Remote / Global']
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveFilter(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleFilter = (filterName: string) => {
    setActiveFilter(activeFilter === filterName ? null : filterName);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBulkRequest = () => {
    const selectedProviders = providers.filter(p => selectedIds.includes(p.id));
    onRequestQuote?.(selectedProviders);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(localSearchQuery);
  };

  const title = useMemo(() => {
    if (activeCategory) return `Top ${activeCategory.name} AI Providers`;
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    return "AI Consulting Firms";
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-[#fcfcfd] min-h-screen relative">
      {/* Breadcrumbs & Header */}
      <div className="bg-white border-b border-gray-100 pt-4 pb-0">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400 mb-2 uppercase tracking-wider">
            <span>Home</span> <ChevronRight className="w-3 h-3" />
            <span>AI Services</span> <ChevronRight className="w-3 h-3" />
            <span className="text-[#0071e3]">{activeCategory?.name || (searchQuery ? 'Search' : 'Consulting')}</span>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between gap-8 mb-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-[28px] md:text-[34px] font-black text-[#1d1d1f] tracking-tighter leading-tight">
                {title} <span className="text-[#86868b] text-[20px] font-extrabold ml-2">({totalCount})</span>
              </h1>
              <div className="mt-2 mb-1 pr-4">
                <p className="text-[14px] text-gray-600 leading-relaxed font-medium">
                  Discover a combination of vetted elite partners and high-potential organic AI service providers. 
                  Use our directory to compare technical stacks, project history, and verified outcomes.
                </p>
              </div>
            </div>

            <div className="shrink-0 w-full md:w-[260px] lg:w-[300px] bg-[#1d1d1f] rounded-2xl p-5 text-white relative overflow-hidden shadow-lg border border-white/5 animate-in fade-in slide-in-from-right-4 duration-700">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#0071e3] opacity-10 blur-[60px] rounded-full -mr-12 -mt-12"></div>
              <div className="relative z-10 flex items-start gap-3">
                <div className="w-9 h-9 bg-[#0071e3] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-[14px] font-black tracking-tight mb-1 leading-tight">Need a custom shortlist?</h4>
                  <p className="text-[11px] text-gray-400 leading-snug mb-3">
                    Get 3 elite AI partners hand-picked <br /> for your project.
                  </p>
                  <button 
                    onClick={onNeuralMatching}
                    className="w-fit px-6 bg-[#0071e3] hover:bg-[#0077ed] text-white py-2 rounded-lg font-black text-[11px] transition-all flex items-center justify-center gap-1.5 group shadow-lg shadow-blue-500/10 active:scale-95"
                  >
                    Neural Matching
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Filter & Search Bar - Alignment Refined */}
          <div className="flex flex-wrap items-stretch gap-3 pb-4 border-t border-gray-50 pt-4 relative" ref={dropdownRef}>
            {/* Search Box - Form explicitly styled for alignment */}
            <form onSubmit={handleSearchSubmit} className="relative w-full md:w-64 flex items-center h-10 m-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#0071e3] transition-colors" />
              <input 
                type="text" 
                placeholder="Search within results..."
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 h-full bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[13px] font-bold outline-none transition-all placeholder:text-gray-400"
              />
            </form>

            {/* Filter Dropdowns - Flex container ensures horizontal alignment */}
            <div className="flex flex-wrap items-center gap-3">
              {Object.keys(filterData).map((filterName) => (
                <div key={filterName} className="relative h-10">
                  <button 
                    onClick={() => toggleFilter(filterName)}
                    className={`bg-white border h-full px-3 rounded-xl text-[12px] font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
                      activeFilter === filterName 
                        ? 'border-[#0071e3] text-[#0071e3] shadow-sm' 
                        : 'border-gray-200 text-[#1d1d1f] hover:border-[#0071e3] hover:text-[#0071e3]'
                    }`}
                  >
                    {filterName}
                    <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${activeFilter === filterName ? 'rotate-180' : ''}`} />
                  </button>

                  {activeFilter === filterName && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] z-[60] py-2 animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="px-4 py-2 mb-1 border-b border-gray-50">
                        <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Select {filterName}</span>
                      </div>
                      <div className="max-h-72 overflow-y-auto custom-scrollbar">
                        {filterData[filterName as keyof typeof filterData].map((option, idx) => (
                          <label 
                            key={idx} 
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors group"
                          >
                            <div className="w-4 h-4 border-2 border-gray-200 rounded flex items-center justify-center group-hover:border-[#0071e3] transition-all">
                              {idx === 0 && <Check className="w-3 h-3 text-[#0071e3]" />}
                            </div>
                            <span className="text-[13px] font-medium text-gray-700 group-hover:text-[#1d1d1f]">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 py-6 pb-32">
        <div className="flex flex-col gap-6">
          <main className="flex-grow">
            {providers.length > 0 ? (
              <>
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-amber-100 flex items-center justify-center rounded text-amber-600">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-[12px] font-black text-[#1d1d1f] uppercase tracking-wider">Premium Partner</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {sponsoredProviders.map((p, idx) => (
                      <DetailedProviderCard 
                        key={`sponsored-${p.id}`}
                        onViewProfile={onViewProfile}
                        onRequestQuote={onRequestQuote ? (p) => onRequestQuote(p) : undefined}
                        isSelected={selectedIds.includes(p.id)}
                        onToggleSelect={toggleSelect}
                        provider={{
                          ...p,
                          name: `${p.name} (Sponsored)`
                        }} 
                        rank={idx + 1} 
                      />
                    ))}
                  </div>
                  <div className="mt-6 border-t border-dashed border-gray-200"></div>
                </div>

                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-black text-[#1d1d1f]">Search Results</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {organicProviders.map((p, idx) => (
                    <DetailedProviderCard 
                      key={`${p.id}-${idx}`} 
                      provider={p} 
                      rank={idx + 2} 
                      onViewProfile={onViewProfile}
                      onRequestQuote={onRequestQuote ? (p) => onRequestQuote(p) : undefined}
                      isSelected={selectedIds.includes(p.id)}
                      onToggleSelect={toggleSelect}
                    />
                  ))}
                </div>

                {/* Unified Pagination Section */}
                <div className="mt-16 flex flex-col items-center">
                  <div className="flex items-center gap-1.5 p-1 bg-white border border-gray-100 rounded-2xl shadow-sm mb-6">
                    <button 
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      className="p-3 text-gray-400 hover:text-[#0071e3] hover:bg-blue-50 rounded-xl transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    {[1, 2, 3, '...', totalPages].map((page, i) => (
                      <button 
                        key={i}
                        onClick={() => typeof page === 'number' && setCurrentPage(page)}
                        className={`min-w-[44px] h-[44px] flex items-center justify-center rounded-xl text-[14px] font-black transition-all ${
                          currentPage === page 
                            ? 'bg-[#0071e3] text-white shadow-lg shadow-blue-500/20' 
                            : 'text-gray-400 hover:text-[#1d1d1f] hover:bg-gray-50'
                        } ${page === '...' ? 'cursor-default hover:bg-transparent' : ''}`}
                      >
                        {page}
                      </button>
                    ))}
                    <button 
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      className="p-3 text-gray-400 hover:text-[#0071e3] hover:bg-blue-50 rounded-xl transition-all disabled:opacity-30"
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="text-[12px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                    Showing 10 of {totalCount} verified AI providers
                  </div>
                </div>
              </>
            ) : (
              <div className="py-20 text-center bg-white rounded-3xl border border-gray-100 shadow-sm">
                <Search className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                <h3 className="text-[24px] font-black text-[#1d1d1f] mb-2 tracking-tight">No results found for "{searchQuery}"</h3>
                <p className="text-gray-500 font-medium mb-10 max-w-md mx-auto">
                  Try adjusting your keywords or browse by our audited technical categories.
                </p>
                <button 
                  onClick={() => onNeuralMatching?.()}
                  className="bg-[#0071e3] text-white px-10 py-4 rounded-2xl font-black text-[15px] shadow-xl shadow-blue-500/10 hover:bg-[#0077ed] transition-all"
                >
                  Try Neural Matching
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-bottom-8 duration-500 w-full max-w-[600px] px-4">
          <div className="bg-[#1d1d1f] text-white rounded-3xl p-5 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.4)] flex items-center justify-between border border-white/10 backdrop-blur-xl">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-[#0071e3] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-[16px] font-black leading-tight">{selectedIds.length} Providers Selected</div>
                <div className="text-[12px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Bulk Quote Request</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSelectedIds([])}
                className="p-3 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <button 
                onClick={handleBulkRequest}
                className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-8 py-3.5 rounded-2xl font-black text-[14px] shadow-xl transition-all active:scale-[0.98] flex items-center gap-2 group"
              >
                Request Quotes
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
