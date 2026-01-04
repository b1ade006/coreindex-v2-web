import React, { useState } from 'react';
import { MOCK_PROVIDERS, RECENT_REVIEWS } from '../constants';
import { Star, ShieldCheck, ArrowRight, Filter, Search, Quote, CheckCircle2 } from 'lucide-react';
import { Provider } from '../types';

interface Props {
  onViewProfile: (provider: Provider) => void;
  onBack: () => void;
}

const ReviewsDirectory: React.FC<Props> = ({ onViewProfile, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Combine providers with their specific reviews for display
  const reviewShowcase = MOCK_PROVIDERS.map(provider => ({
    ...provider,
    latestReview: RECENT_REVIEWS.find(r => r.providerId === provider.id) || RECENT_REVIEWS[0]
  })).sort((a, b) => b.rating - a.rating);

  return (
    <div className="bg-[#fbfcfd] min-h-screen">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-100 pt-20 pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-[11px] font-black uppercase tracking-widest mb-6">
                <CheckCircle2 className="w-3.5 h-3.5" />
                100% Verified Reviews
              </div>
              <h1 className="text-[48px] lg:text-[60px] font-extrabold tracking-tighter text-[#1d1d1f] leading-[1.1] mb-6">
                The Voice of the <br /><span className="text-[#0071e3]">AI Enterprise.</span>
              </h1>
              <p className="text-[20px] text-gray-500 font-medium leading-relaxed">
                Discover AI partners through the lens of verified project outcomes. We audit every testimonial to ensure technical accuracy and genuine ROI.
              </p>
            </div>
            
            <div className="w-full md:w-80 bg-[#1d1d1f] rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0071e3] opacity-20 blur-[50px] rounded-full"></div>
              <div className="relative z-10">
                <div className="text-[40px] font-black mb-1">4.85</div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-[#ffb33e] fill-current" />)}
                </div>
                <div className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-6">Network Avg Rating</div>
                <div className="space-y-4">
                  <div className="flex justify-between text-[13px] font-bold">
                    <span className="text-gray-400">Total Reviews</span>
                    <span>12.4k+</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full">
                    <div className="w-full h-full bg-[#0071e3] rounded-full"></div>
                  </div>
                  <div className="text-[11px] text-gray-500 font-medium leading-snug">
                    Based on 12,482 verified technical project audits since 2018.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by agency name or capability..." 
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-semibold transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-5 py-3 border border-gray-200 rounded-xl text-[14px] font-bold hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Industries
            </button>
            <button className="flex items-center gap-2 px-5 py-3 bg-[#1d1d1f] text-white rounded-xl text-[14px] font-bold">
              Sort: Best Rating
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Feed */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="space-y-8">
            {reviewShowcase.map((item, idx) => (
              <div 
                key={item.id}
                className="bg-white border border-gray-100 rounded-[32px] p-8 md:p-10 card-hover-effect flex flex-col lg:flex-row gap-12 group"
              >
                {/* Provider Snapshot */}
                <div className="lg:w-72 shrink-0">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gray-50 border border-gray-100 rounded-2xl p-2 flex items-center justify-center">
                      <img src={item.logo} alt={item.name} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-[20px] font-black text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">{item.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-[#ffb33e] fill-current" />
                        <span className="text-[14px] font-black">{item.rating}</span>
                        <span className="text-[12px] text-gray-400 font-bold">({item.reviewsCount} reviews)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6 pt-6 border-t border-gray-50">
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Neural Sentiment</span>
                        <span className="text-[12px] font-black text-green-600">98% Positive</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                        <div className="w-[98%] h-full bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {['Fast Delivery', 'High ROI', 'Scalable'].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-blue-50 text-[#0071e3] rounded-full text-[10px] font-black uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Latest Verified Review Content */}
                <div className="flex-grow flex flex-col">
                  <div className="relative mb-8">
                    <Quote className="absolute -top-4 -left-4 w-12 h-12 text-gray-50 -z-10 rotate-180" />
                    <blockquote className="text-[22px] md:text-[26px] font-bold text-[#1d1d1f] leading-tight tracking-tight">
                      "{item.latestReview.comment}"
                    </blockquote>
                  </div>

                  <div className="mt-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-8 border-t border-gray-50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#f5f5f7] rounded-full flex items-center justify-center font-black text-[#1d1d1f]">
                        {item.latestReview.author.charAt(0)}
                      </div>
                      <div>
                        <div className="text-[15px] font-black text-[#1d1d1f]">{item.latestReview.author}</div>
                        <div className="text-[13px] text-gray-500 font-medium">
                          {item.latestReview.role} — <span className="text-[#1d1d1f] font-bold">{item.latestReview.companyName}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-4">
                      <button 
                        onClick={() => onViewProfile(item)}
                        className="bg-[#1d1d1f] hover:bg-black text-white px-8 py-3.5 rounded-xl font-black text-[14px] flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-gray-200"
                      >
                        Read All {item.reviewsCount} Reviews
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Foundation Footer */}
      <section className="bg-[#1d1d1f] text-white py-24">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <ShieldCheck className="w-16 h-16 text-[#0071e3] mx-auto mb-8" />
          <h2 className="text-[36px] font-black tracking-tight mb-6">Our Integrity Standard</h2>
          <p className="text-[18px] text-gray-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
            CoreIndex is built on trust. We manually verify 100% of the reviews listed on this page. If a review doesn't meet our evidentiary standards, it is never published.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-[#1d1d1f] px-10 py-4 rounded-full font-black text-[16px] transition-all">
              Learn Vetting Process
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-10 py-4 rounded-full font-black text-[16px] transition-all">
              Submit a Project Review
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewsDirectory;