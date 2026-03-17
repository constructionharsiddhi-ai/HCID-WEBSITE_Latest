import React from 'react';

interface AccordionItemProps {
  title: string;
  icon: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  cost: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, icon, isOpen, onToggle, children, cost }) => {
  const isCompleted = cost !== 'Pending';

  return (
    <div className={`mb-4 overflow-hidden rounded-3xl border-2 transition-all duration-500 ${
        isOpen 
        ? 'bg-gray-900/60 border-brand-gold/30 shadow-2xl shadow-brand-gold/5' 
        : 'bg-gray-900/20 border-white/5 hover:border-white/10'
    }`}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          className="flex justify-between items-center w-full p-6 md:p-8 text-left focus:outline-none group"
          aria-expanded={isOpen}
        >
          <div className="flex items-center gap-5">
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isOpen ? 'bg-brand-gold text-brand-dark' : 'bg-gray-800 text-brand-gold group-hover:scale-110'
            }`}>
                {icon}
            </div>
            <div>
                <span className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-1">Project Module</span>
                <span className={`text-lg md:text-xl font-black uppercase tracking-tight transition-colors ${
                    isOpen ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
                }`}>{title}</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="hidden sm:flex flex-col items-end">
                <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Status</span>
                <span className={`text-xs font-black uppercase tracking-widest ${
                    isCompleted ? 'text-green-400' : 'text-gray-700'
                }`}>{cost}</span>
             </div>
             <div className={`h-8 w-8 rounded-full border-2 border-white/5 flex items-center justify-center transition-transform duration-500 ${isOpen ? 'rotate-180 border-brand-gold/30' : ''}`}>
                <svg className={`w-4 h-4 ${isOpen ? 'text-brand-gold' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                </svg>
             </div>
          </div>
        </button>
      </h3>
      <div
        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
            <div className="p-8 md:p-10 pt-0 md:pt-0 bg-gradient-to-b from-transparent to-black/20">
                <div className="h-px w-full bg-white/5 mb-8"></div>
                {children}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;