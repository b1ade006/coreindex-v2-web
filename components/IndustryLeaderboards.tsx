import React, { useState } from 'react';
import { INDUSTRIES, MOCK_PROVIDERS } from '../constants';
import { Star, ArrowRight, TrendingUp, ChevronRight } from 'lucide-react';
import { Provider } from '../types';

interface Props {
  onViewProfile?: (provider: Provider) => void;
}

const IndustryLeaderboards: React.FC<Props> = ({ onViewProfile }) => {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES[0].name);

  const getProvidersForIndustry = (industryName: string) => {
    return MOCK_PROVIDERS.filter(p => p.industries.includes(industryName))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  };

  const currentProviders = getProvidersForIndustry(selectedIndustry);

  return (
    <section className="bg-[#fcfcfd] py-24 border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[36px] lg:text-[44px] font-black tracking-tight text-[#1d1d1f] leading-tight">
              Top AI Providers <span className="text-[#0071e3]">by Industry</span>
            </h2>
            <p className="text-[18px] text-[#86868b] mt-3 font-medium">
              We rank agencies based on verified project outcomes, technical complexity, and client retention within specific sectors.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.slice(0, 4).map((ind) => (
              <button
                key={ind.id}
                onClick={() => setSelectedIndustry(ind.name)}
                className={`px-5 py-2.5 rounded-full text-[13px] font-bold transition-all ${
                  selectedIndustry === ind.name
                    ? 'bg-[#1d1d1f] text-white shadow-lg'
                    : 'bg-white text-[#1d1d1f] border border-gray-200 hover:border-[#0071e3]'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentProviders.map((provider, index) => (
            <div
              key={provider.id}
              onClick={() => onViewProfile?.(provider)}
              className="bg-white border border-gray-100 rounded-[32px] p-8 card-hover-effect cursor-pointer group flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-2xl p-2 flex items-center justify-center shrink-0">
                    <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-0.5">
                      <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                      <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">
                        {index === 0 ? 'Market Leader' : 'Top Contender'}
                      </span>
                    </div>
                    <h3 className="text-[20px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">
                      {provider.name}
                    </h3>
                  </div>
                </div>
                <div className="text-[28px] font-black text-gray-100 group-hover:text-gray-200 transition-colors">
                  #{index + 1}
                </div>
              </div>

              <div className="flex items-center gap-1.5 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(provider.rating) ? 'text-[#ffb33e] fill-current' : 'text-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[14px] font-black text-[#1d1d1f] ml-1">{provider.rating}</span>
                <span className="text-[12px] text-gray-400 font-medium">({provider.reviewsCount} reviews)</span>
              </div>

              <p className="text-[15px] text-[#86868b] leading-relaxed line-clamp-3 mb-8 font-medium">
                {provider.description}
              </p>

              <div className="mt-auto space-y-4">
                <div className="grid grid-cols-2 gap-4 pb-6 border-b border-gray-50">
                  <div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Sector Depth</span>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#0071e3] rounded-full" 
                        style={{ width: index === 0 ? '95%' : index === 1 ? '88%' : '82%' }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Delivery Speed</span>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#1d1d1f] rounded-full" 
                        style={{ width: index === 0 ? '90%' : index === 1 ? '92%' : '85%' }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between group/link">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-gray-400 uppercase">Min. Project</span>
                    <span className="text-[16px] font-black text-[#1d1d1f] tracking-tight">{provider.minProjectSize}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[14px] font-black text-[#0071e3]">
                    Full Audit
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button className="bg-white border border-gray-200 px-10 py-4 rounded-full text-[15px] font-black text-[#1d1d1f] hover:border-[#0071e3] hover:text-[#0071e3] transition-all flex items-center gap-2 group shadow-sm">
            View All {selectedIndustry} Providers
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default IndustryLeaderboards;