
import React from 'react';
import { Provider } from '../types';
import { MapPin, Users, DollarSign, Clock, ExternalLink, ChevronRight, Trophy, ShieldCheck, Star, CheckCircle2, Zap } from 'lucide-react';

interface Props {
  provider: Provider;
  rank: number;
  onViewProfile?: (provider: Provider) => void;
  onRequestQuote?: (provider: Provider) => void;
  isSelected?: boolean;
  onToggleSelect?: (id: string) => void;
}

const DetailedProviderCard: React.FC<Props> = ({ 
  provider, 
  rank, 
  onViewProfile, 
  onRequestQuote,
  isSelected = false,
  onToggleSelect
}) => {
  const getBusinessScreenshot = (id: string) => {
    // Robust mapping with all 25 providers unique
    const photos: Record<string, string> = {
      'p1': '1460925895917-afdab827c52f', // Fintech
      'p2': '1551288049-bbbda536339a', // Medical
      'p3': '1581091226825-a6a2a5aee158', // Industrial
      'p4': '1451187580459-43490279c0fa', // Global Data
      'p5': '1486312338219-ce68d2c6f44d', // Research
      'p6': '1504384308090-c894fdcc538d', // Health Diagnostics
      'p7': '1589232390623-667798782a0b', // Legal Tech
      'p8': '1473341304170-b74ed883a3d3', // Sustainability
      'p9': '1495107333211-e1204251d017', // Agri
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
    
    // Ensure we handle IDs that might have extra strings (like sponsored)
    const baseId = id.split(' ')[0];
    const photoId = photos[baseId] || '1486312338219-ce68d2c6f44d';
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=1200&q=80`;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    // Fallback to a high-quality tech/office shot if specific photo fails
    target.src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80';
  };

  return (
    <div className={`bg-white border rounded-[24px] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all overflow-hidden group relative ${isSelected ? 'border-[#0071e3] ring-2 ring-[#0071e3]/10' : provider.verified ? 'border-[#0071e3]/30 ring-1 ring-[#0071e3]/5' : 'border-gray-100'}`}>
      
      {/* Selection Checkbox - Moved to Top Right of the entire card */}
      <div className="absolute top-6 right-6 z-40">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleSelect?.(provider.id);
          }}
          className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all transform active:scale-90 ${
            isSelected 
              ? 'bg-[#0071e3] border-[#0071e3] text-white shadow-lg shadow-blue-500/30' 
              : 'bg-white border-gray-200 hover:border-[#0071e3] hover:shadow-md'
          }`}
          title={isSelected ? "Remove from bulk request" : "Add to bulk request"}
        >
          {isSelected ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-200 group-hover:bg-[#0071e3]/40"></div>}
        </button>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-12 h-full">
        {/* Left Branding - 3 cols */}
        <div className={`lg:col-span-3 p-6 flex flex-col items-center border-b lg:border-b-0 lg:border-r border-gray-50 relative ${provider.verified ? 'bg-blue-50/20' : 'bg-[#fafafb]/40'}`}>
          
          <div 
            onClick={() => onViewProfile?.(provider)}
            className="w-full aspect-[16/10] bg-[#f5f5f7] border border-gray-200 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all relative mb-6 cursor-pointer"
          >
            {/* Browser Chrome Header */}
            <div className="absolute top-0 left-0 w-full h-6 bg-[#f1f1f2] border-b border-gray-200/60 z-20 flex items-center px-3 gap-1">
              <div className="flex gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ff5f57]"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#febc2e]"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-[#28c840]"></div>
              </div>
              <div className="mx-auto w-1/2 h-3.5 bg-white rounded-md border border-gray-200 flex items-center justify-center">
                <div className="w-1 h-1 bg-gray-300 rounded-full mr-1"></div>
                <div className="h-0.5 w-10 bg-gray-100 rounded-full"></div>
              </div>
            </div>

            <img 
              src={getBusinessScreenshot(provider.id)} 
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 pt-6" 
              onError={handleImageError}
              alt={provider.name}
            />
            {provider.verified && (
              <div className="absolute top-8 right-2 z-10 bg-[#0071e3] text-white p-1.5 rounded-lg shadow-xl border border-blue-400/50 animate-in fade-in zoom-in duration-500">
                <ShieldCheck className="w-4 h-4" />
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-1.5 mb-4">
            <div className="flex text-[#ffb33e]">
              {[...Array(5)].map((_, i) => <Star key={i} className={`w-3 h-3 ${i < Math.floor(provider.rating) ? 'fill-current' : 'text-gray-200'}`} />)}
            </div>
            <span className="text-[13px] font-black">{provider.rating}</span>
          </div>

          {provider.verified && (
            <div className="bg-[#0071e3] text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.12em] flex items-center gap-2 shadow-lg shadow-blue-500/20 border border-blue-400/30 animate-shine overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <ShieldCheck className="w-4 h-4" />
              Verified Partner
            </div>
          )}
        </div>

        {/* Middle Content - 6 cols */}
        <div className="lg:col-span-6 p-8 flex flex-col justify-center border-b lg:border-b-0">
          <h3 
            onClick={() => onViewProfile?.(provider)}
            className="text-[24px] font-black text-[#1d1d1f] mb-3 tracking-tight group-hover:text-[#0071e3] transition-colors cursor-pointer hover:underline decoration-[#0071e3]/30 decoration-2 underline-offset-8"
          >
            {provider.name}
          </h3>
          <p className="text-[14px] text-gray-600 leading-relaxed font-medium mb-5 line-clamp-3">{provider.description}</p>
          
          {/* Top Capabilities Section - Strictly showing up to 3 */}
          <div className="flex flex-wrap gap-2 mb-8">
            {provider.useCases.slice(0, 3).map((uc, i) => (
              <div key={i} className="flex items-center gap-1.5 px-3 py-1 bg-blue-50/50 border border-blue-100/50 rounded-lg">
                <Zap className="w-3 h-3 text-[#0071e3]" />
                <span className="text-[11px] font-bold text-[#0071e3] whitespace-nowrap">{uc}</span>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50/50 p-4 rounded-xl border border-gray-100">
            <div>
              <span className="text-[9px] font-black text-gray-400 uppercase block mb-1 tracking-widest">Min. Project</span>
              <span className="text-[13px] font-black">{provider.minProjectSize}</span>
            </div>
            <div>
              <span className="text-[9px] font-black text-gray-400 uppercase block mb-1 tracking-widest">Rate</span>
              <span className="text-[13px] font-black">{provider.hourlyRate.split('/')[0].trim()}</span>
            </div>
            <div>
              <span className="text-[9px] font-black text-gray-400 uppercase block mb-1 tracking-widest">Team</span>
              <span className="text-[13px] font-black">{provider.employees}</span>
            </div>
            <div>
              <span className="text-[9px] font-black text-gray-400 uppercase block mb-1 tracking-widest">HQ</span>
              <span className="text-[13px] font-black truncate block">{provider.location.split(',')[0]}</span>
            </div>
          </div>
        </div>

        {/* Right Actions - 3 cols */}
        <div className={`lg:col-span-3 p-8 flex flex-col justify-center gap-3 ${provider.verified ? 'bg-blue-50/10' : 'bg-gray-50/20'}`}>
          <button 
            onClick={() => {
              if (provider.verified) {
                window.open(provider.website, '_blank');
              } else {
                onViewProfile?.(provider);
              }
            }}
            className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-4 rounded-xl font-black text-[13px] flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 transition-all active:scale-[0.98]"
          >
            {provider.verified ? 'Visit Website' : 'Visit Profile'}
            {provider.verified ? <ExternalLink className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
          {provider.verified && (
            <button 
              onClick={() => onRequestQuote?.(provider)}
              className="w-full bg-white border border-gray-200 hover:border-[#0071e3] hover:text-[#0071e3] text-[#1d1d1f] py-4 rounded-xl font-black text-[13px] flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              Request a Quote <ChevronRight className="w-4 h-4" />
            </button>
          )}
          
          <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col items-center">
             <div className={`flex items-center gap-1.5 font-black text-[12px] ${provider.verified ? 'text-[#0071e3]' : 'text-green-600'}`}>
               <CheckCircle2 className="w-3.5 h-3.5" /> {provider.verified ? 'Trust Vetted' : 'High Impact'}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedProviderCard;
