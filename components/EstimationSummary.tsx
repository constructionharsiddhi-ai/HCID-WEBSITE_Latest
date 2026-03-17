import React from 'react';

interface EstimationSummaryProps {
  costs: Record<string, { min: number; max: number }>;
  categories: { id: string; title: string }[];
  onGetEstimate: () => void;
}

const EstimationSummary: React.FC<EstimationSummaryProps> = ({ costs, categories, onGetEstimate }) => {
  const total = costs.total || { min: 0, max: 0 };
  const hasSelected = categories.some(cat => costs[cat.id] && (costs[cat.id].min > 0 || costs[cat.id].max > 0));

  return (
    <div className="bg-gray-900/60 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white/5 p-8 lg:sticky lg:top-32 transition-all duration-500 animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-2 w-2 bg-brand-gold rounded-full shadow-[0_0_10px_#d4af37]"></div>
        <h3 className="text-xl font-black text-white uppercase tracking-tighter">Project Brief</h3>
      </div>
      
      {hasSelected ? (
        <div className="space-y-8">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">The following modules have been configured for your technical brief:</p>
          
          <div className="space-y-3">
            {categories.map(category => (
              costs[category.id] && (costs[category.id].min > 0 || costs[category.id].max > 0) && (
                <div key={category.id} className="flex items-center gap-3 bg-gray-800/40 p-4 rounded-2xl border border-white/5 group transition-all hover:bg-gray-800/60">
                   <div className="text-brand-gold transition-transform group-hover:scale-110">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                   </div>
                  <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{category.title}</span>
                </div>
              )
            ))}
          </div>
          
          <div className="pt-8 border-t border-white/5">
            <button
              onClick={onGetEstimate}
              className="w-full bg-brand-gold text-brand-dark font-black py-5 px-8 rounded-2xl hover:bg-yellow-400 active:scale-95 transition-all shadow-2xl shadow-brand-gold/20 uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3"
            >
              Generate Final Quote
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            
            <div className="mt-6 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <svg className="h-3 w-3 text-brand-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"/></svg>
                    <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Detailed Site Analysis Included</p>
                </div>
                <div className="flex items-center gap-2">
                    <svg className="h-3 w-3 text-brand-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"/></svg>
                    <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">Expert Consultation Response</p>
                </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center py-12 text-center">
            <div className="h-16 w-16 rounded-full border-2 border-dashed border-gray-800 flex items-center justify-center mb-6">
                <svg className="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            </div>
            <p className="text-xs font-black text-gray-700 uppercase tracking-widest leading-relaxed px-4">Start configuring modules to build your project brief</p>
        </div>
      )}
    </div>
  );
};

export default EstimationSummary;