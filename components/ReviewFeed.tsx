
import React from 'react';
import { Review } from '../types';

interface Props {
  reviews: Review[];
}

const ReviewFeed: React.FC<Props> = ({ reviews }) => {
  return (
    <div className="bg-white py-24" id="reviews">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1d1d1f] tracking-tight">Validated results.</h2>
          <p className="text-lg text-gray-500 mt-2 font-medium italic">
            "The industry benchmark for finding reliable AI expertise."
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-[#f5f5f7] p-10 rounded-[2rem] relative transition-all hover:bg-white hover:shadow-xl duration-400 border border-transparent hover:border-gray-100">
              <div className="flex gap-0.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`h-3.5 w-3.5 ${i < review.rating ? 'text-black' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-[20px] font-bold text-[#1d1d1f] tracking-tight leading-tight mb-8">
                "{review.comment}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center font-bold text-black text-lg overflow-hidden shadow-sm">
                   {review.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-[#1d1d1f] text-base">{review.author}</h4>
                  <p className="text-[13px] text-gray-500 font-medium">
                    {review.role} — <span className="text-black">{review.companyName}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewFeed;
