
import React from 'react';
import { Industry, UseCase } from '../types';

interface Props {
  title: string;
  items: (Industry | UseCase)[];
  type: 'industry' | 'useCase';
  onItemClick?: (item: Industry | UseCase) => void;
}

const CategoryGrid: React.FC<Props> = ({ title, items, type, onItemClick }) => {
  // Use a consistent 4-column layout for both types to align with the latest design requirements
  const gridClasses = "grid grid-cols-2 lg:grid-cols-4 gap-6";

  return (
    <div className="py-10" id={type === 'industry' ? 'industries' : 'use-cases'}>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-[32px] font-extrabold tracking-tight text-[#1d1d1f]">{title}</h2>
          <p className="text-[15px] text-gray-500 font-medium mt-1">
            {type === 'industry' 
              ? 'Specialized expertise across global business sectors.' 
              : 'Technical engineering nodes vetted for production-grade AI.'}
          </p>
        </div>
        <button 
          onClick={() => onItemClick?.(items[0])}
          className="text-[14px] font-bold text-[#0071e3] hover:underline flex items-center gap-1 group"
        >
          Explore All
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
      
      <div className={gridClasses}>
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onItemClick?.(item)}
            className="group flex flex-col items-center p-8 rounded-[24px] cursor-pointer transition-all duration-300 border bg-white border-gray-200 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] hover:border-[#0071e3]/30 hover:-translate-y-1"
          >
            <div className="mb-4 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-2 text-[#0071e3]">
              <div className="w-12 h-12 flex items-center justify-center">
                {React.isValidElement(item.icon) ? React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-8 h-8" }) : item.icon}
              </div>
            </div>
            <div className="text-[15px] font-bold text-center text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">
              {item.name}
            </div>
            {type === 'industry' && 'count' in item && (
              <div className="mt-2 text-[11px] font-extrabold text-gray-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                {item.count} Providers
              </div>
            )}
            {type === 'useCase' && (
              <div className="mt-2 text-[11px] font-extrabold text-blue-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Vetted Expertise
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryGrid;
