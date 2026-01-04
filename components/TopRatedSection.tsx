import React from 'react';
import { MOCK_PROVIDERS } from '../constants';
import { Star, ShieldCheck } from 'lucide-react';
import { Provider } from '../types';

interface Props {
  onViewProfile?: (provider: Provider) => void;
  onRankingsClick?: () => void;
}

const TopRatedSection: React.FC<Props> = ({ onViewProfile, onRankingsClick }) => {
  const topRated = [...MOCK_PROVIDERS]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const getBusinessScreenshot = (id: string) => {
    const photos: Record<string, string> = {
      'p1': '1460925895917-afdab827c52f', // Fintech
      'p2': '1551288049-bbbda536339a', // Medical
      'p3': '1581091226825-a6a2a5aee158', // Industrial
      'p4': '1451187580459-43490279c0fa', // Global Data
      'p5': '1486312338219-ce68d2c6f44d', // Research
      'p6': '1504384308090-c894fdcc538d', // Health Diagnostics
      'p7': '1589232390623-667798782a0b', // Legal Tech
      'p8': '1473341304170-b74ed883a3d3', // Sustainability
    };
    
    const baseId = id.split(' ')[0];
    const photoId = photos[baseId] || '1486312338219-ce68d2c6f44d';
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <section className="bg-white py-14 border-b border-gray-100 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-amber-50 text-amber-700 rounded-full text-[9px] font-bold uppercase tracking-[0.15em] mb-3 border border-amber-100 shadow-sm">
              ✨ Best in Class 2025
            </div>
            <h2 className="text-[32px] lg:text-[40px] font-extrabold tracking-tight text-[#1d1d1f] leading-tight">
              Top Rated <span className="text-[#0071e3]">AI Agencies</span>
            </h2>
            <p className="text-[16px] text-[#86868b] mt-2 font-medium">
              Vetted for technical depth, scalability, and proven client ROI.
            </p>
          </div>
          <button 
            onClick={onRankingsClick}
            className="text-[14px] font-bold text-[#0071e3] hover:underline flex items-center gap-1.5 pb-1 group"
          >
            Full Rankings
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {topRated.map((provider, index) => {
            const screenshotUrl = getBusinessScreenshot(provider.id);
            return (
              <div 
                key={provider.id} 
                className="relative group flex flex-col h-full bg-white border border-gray-100 rounded-[22px] card-hover-effect overflow-hidden cursor-pointer"
                onClick={() => onViewProfile?.(provider)}
              >
                {/* Ranking Indicator Badge */}
                <div className="absolute top-4 left-4 z-30 bg-black/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                  Rank #{index + 1}
                </div>

                {/* Browser Window Mockup (Same as ProviderCard) */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#f5f5f7] border-b border-gray-100">
                  {/* Browser Chrome Header */}
                  <div className="absolute top-0 left-0 w-full h-7 bg-[#f1f1f2] border-b border-gray-200/60 z-20 flex items-center px-3 gap-1.5">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-[#ff5f57]"></div>
                      <div className="w-2 h-2 rounded-full bg-[#febc2e]"></div>
                      <div className="w-2 h-2 rounded-full bg-[#28c840]"></div>
                    </div>
                    <div className="mx-auto w-1/2 h-4 bg-white rounded-md border border-gray-200 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-1.5"></div>
                      <div className="h-1 w-12 bg-gray-100 rounded-full"></div>
                    </div>
                  </div>

                  {/* Screenshot Image */}
                  <div className="w-full h-full pt-7 transition-transform duration-700 group-hover:scale-105">
                    <img 
                      src={screenshotUrl} 
                      alt={`${provider.name} Homepage Screenshot`} 
                      className="w-full h-full object-cover grayscale-[0.1] group-hover:grayscale-0 transition-all duration-500"
                      onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500 pt-7"></div>
                  </div>

                  {/* Verified Badge */}
                  {provider.verified && (
                    <div className="absolute top-10 right-3 bg-[#0071e3] text-white px-3 py-1 rounded-lg text-[10px] font-bold shadow-md z-10 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      VERIFIED
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gray-50 border border-gray-100 rounded-lg p-1.5 flex items-center justify-center">
                      <img src={provider.logo} alt={provider.name} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-[18px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors line-clamp-1">
                      {provider.name}
                    </h3>
                  </div>

                  <p className="text-[14px] text-[#86868b] leading-relaxed line-clamp-2 mb-6 font-medium group-hover:text-[#1d1d1f] transition-colors">
                    {provider.description}
                  </p>

                  <div className="flex items-center gap-1 mb-8">
                    <div className="flex items-center gap-0.5 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(provider.rating) ? 'text-[#ffb33e] fill-current' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <span className="text-[14px] font-bold text-[#1d1d1f]">{provider.rating}</span>
                    <span className="text-[12px] text-gray-400 font-medium">({provider.reviewsCount})</span>
                  </div>

                  <div className="mt-auto pt-5 border-t border-gray-50 flex justify-between items-end">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-widest mb-0.5">Project Minimum</span>
                      <span className="text-[16px] font-extrabold text-[#1d1d1f] tracking-tight">{provider.minProjectSize}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#0071e3] group/btn">
                      View Profile
                      <svg className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TopRatedSection;