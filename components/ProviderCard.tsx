
import React from 'react';
import { Provider } from '../types';

interface Props {
  provider: Provider;
}

const ProviderCard: React.FC<Props> = ({ provider }) => {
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
      'p9': '1523348837708-15d4a09cfac2', // Agri
      'p10': '1541888946425-d81bb19480c5', // Construction
      'p11': '1550751827-4bd374c3f58b', // Cyber
      'p12': '1513364776144-60967b0f800f', // Creative
      'p13': '1521737706135-62d00191c107', // HR
      'p14': '1544197150-b99a580bb7a8', // Telecom
      'p15': '1436491865332-7a61a109cc05', // Travel
      'p16': '1542601906990-b4d3fb778b09', // Sustaina
      'p17': '1441986300917-64674bd600d8', // Retail
      'p18': '1517048676732-d65bc937f952', // Gov
      'p19': '1505751172107-5739a00445d4', // MediMind
      'p20': '1494412574643-ff11b0a5c1c3', // LogiLink
      'p21': '1453941403708-3c3f9f957c7d', // LegalEagle
      'p22': '1460925895917-afdab827c52f', // Marketing
      'p23': '1522202176988-66273c2fd55f', // Edu
      'p24': '1563986768609-322da13575f3', // SecurityNode
      'p25': '1436491865332-7a61a109cc05', // AeroLink
    };
    
    const baseId = id.split(' ')[0];
    const photoId = photos[baseId] || '1486312338219-ce68d2c6f44d';
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=800&q=80`;
  };

  const screenshotUrl = getBusinessScreenshot(provider.id);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <div className="bg-white border border-gray-100 rounded-[22px] card-hover-effect flex flex-col h-full overflow-hidden group">
      {/* Browser Window Mockup */}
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

        {/* Badges Over Screenshot */}
        <div className="absolute top-10 left-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-sm flex items-center gap-1.5 z-10 border border-gray-100">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          {provider.location.split(',')[0]}
        </div>
        {provider.verified && (
          <div className="absolute top-10 right-3 bg-[#0071e3] text-white px-3 py-1 rounded-lg text-[10px] font-bold shadow-md z-10">
            VERIFIED
          </div>
        )}
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-2.5 mb-3.5">
          <h4 className="text-[15px] font-black text-[#1d1d1f] hover:text-[#0071e3] transition-colors line-clamp-1">{provider.name}</h4>
        </div>

        <p className="text-[13px] text-[#86868b] leading-relaxed line-clamp-2 mb-5 font-medium group-hover:text-[#1d1d1f] transition-colors">
          {provider.description}
        </p>

        <div className="flex items-center gap-1 mb-6">
          <div className="flex items-center gap-0.5 mr-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-3 h-3 ${i < Math.floor(provider.rating) ? 'text-[#ffb33e]' : 'text-gray-200'} fill-current`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-[13px] font-bold text-[#1d1d1f]">{provider.rating}</span>
          <span className="text-[12px] text-gray-400 font-medium">({provider.reviewsCount})</span>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-end">
          <div className="flex gap-1.5">
            <button className="p-1.5 rounded-lg border border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-50 transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            </button>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Budget From</span>
            <span className="text-[16px] font-extrabold text-[#1d1d1f] tracking-tight">${provider.minProjectSize.replace('$', '').replace('+', '')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;
