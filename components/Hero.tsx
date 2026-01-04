
import React, { useState, useEffect } from 'react';
import { getSmartSuggestions } from '../services/gemini';

interface Props {
  onSearch: (query: string) => void;
}

const Hero: React.FC<Props> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 3) {
        setIsLoading(true);
        const res = await getSmartSuggestions(query);
        setSuggestions(res);
        setIsLoading(false);
      } else {
        setSuggestions([]);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch(query);
    }
  };

  return (
    <div className="pt-12 pb-14 bg-[#0071e3] relative overflow-hidden">
      {/* Subtle background textures for depth */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[60%] bg-white blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[50%] bg-black blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-center">
        <div className="mb-10">
          <h1 className="text-[54px] lg:text-[72px] font-extrabold leading-[1] tracking-tighter text-white">
            Find the world's best <br /> <span className="opacity-90">AI service providers.</span>
          </h1>
        </div>
        
        <div className="max-w-3xl mx-auto relative">
          <div className="relative bg-white p-1.5 rounded-[30px] shadow-2xl transition-all">
            <div className="flex flex-col md:flex-row gap-2">
              <div className="flex-grow flex items-center pl-5">
                <svg className="w-5 h-5 text-[#0071e3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="e.g. 'Predictive Analytics' or 'GenAI Healthcare'..." 
                  className="flex-grow px-3 py-3.5 bg-transparent text-[16px] font-semibold outline-none text-[#1d1d1f] placeholder-gray-400"
                />
              </div>
              <button 
                onClick={() => onSearch(query)}
                className="bg-[#1d1d1f] text-white px-12 py-3.5 rounded-[24px] font-bold text-[16px] hover:bg-black transition-all shadow-lg active:scale-95"
              >
                Search
              </button>
            </div>

            {/* Suggestions Dropdown */}
            {(suggestions.length > 0 || isLoading) && (
              <div className="absolute top-[calc(100%+12px)] left-0 right-0 bg-white border border-gray-100 rounded-[24px] shadow-2xl z-50 p-2 animate-in fade-in slide-in-from-top-2 duration-200 text-left">
                {isLoading ? (
                  <div className="p-4 flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-[#0071e3]/20 border-t-[#0071e3] rounded-full animate-spin"></div>
                    <span className="text-[13px] font-bold text-[#0071e3]">Analyzing intent...</span>
                  </div>
                ) : (
                  <div className="grid gap-1">
                    {suggestions.map((s, idx) => (
                      <button 
                        key={idx}
                        className="w-full text-left px-5 py-3.5 hover:bg-[#f5f5f7] rounded-[18px] text-[14px] font-bold transition-all flex items-center justify-between group/s text-[#1d1d1f]"
                        onClick={() => {
                          setQuery(s);
                          setSuggestions([]);
                          onSearch(s);
                        }}
                      >
                        {s}
                        <svg className="w-4 h-4 opacity-0 group-hover/s:opacity-100 transition-all text-[#0071e3] translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
                        </svg>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <span className="text-[11px] font-bold text-white/60 uppercase tracking-widest">Hot Sectors:</span>
          {['RAG Architecture', 'Agentic Workflows', 'Computer Vision'].map(tag => (
            <button 
              key={tag} 
              onClick={() => onSearch(tag)} 
              className="text-[12px] font-bold px-3.5 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white hover:text-[#0071e3] transition-all text-white shadow-sm"
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex justify-center items-center gap-14 opacity-80">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" 
            className="h-5 brightness-0 invert" 
            alt="Meta" 
          />
          <div className="flex items-center gap-2">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/c/ce/X_logo_2023.svg" 
              className="h-4 brightness-0 invert" 
              alt="X" 
            />
            <span className="text-white font-black text-sm tracking-tighter">GROK</span>
          </div>
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg" 
            className="h-5 brightness-0 invert" 
            alt="OpenAI" 
          />
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" 
            className="h-5 brightness-0 invert" 
            alt="Google" 
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
