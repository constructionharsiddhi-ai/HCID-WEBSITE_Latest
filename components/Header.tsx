import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { logoUrl } from '../assets/images';

const Logo = () => (
  <Link to="/" className="inline-block group relative">
    <div className="absolute inset-0 bg-brand-gold/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <img 
      src={logoUrl} 
      alt="Harsiddhi Construction Logo" 
      className="h-10 md:h-20 w-auto transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-2 group-active:scale-95 z-10 relative" 
    />
  </Link>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.body.style.touchAction = '';
    };
  }, [isOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `py-2.5 px-5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
      isActive 
      ? 'bg-brand-gold text-brand-dark shadow-lg shadow-brand-gold/20' 
      : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`;
    
  const highlightLinkClass = ({ isActive }: { isActive: boolean }) =>
    `py-2.5 px-6 rounded-xl text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 border-2 ${
      isActive 
      ? 'bg-brand-gold text-brand-dark border-brand-gold shadow-lg shadow-brand-gold/20' 
      : 'text-brand-gold border-brand-gold/40 hover:border-brand-gold hover:bg-brand-gold/10'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-5 px-8 rounded-2xl text-xl font-black uppercase tracking-widest transition-all duration-300 w-full text-center ${
        isActive 
        ? 'bg-brand-gold text-brand-dark shadow-2xl scale-[1.02]' 
        : 'text-white border border-white/10 bg-[#151515] hover:bg-white/10'
    }`;

  return (
    <>
      {/* Desktop Header Container */}
      <header className={`bg-brand-dark/95 backdrop-blur-2xl sticky top-0 border-b border-white/5 transition-all duration-300 ${isOpen ? 'z-[100000] opacity-0 pointer-events-none' : 'z-[60] opacity-100'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-24">
            <div className="flex-shrink-0">
              <Logo />
            </div>
            
            <div className="hidden md:flex items-center space-x-2">
              <nav className="flex items-center space-x-1">
                <NavLink to="/" className={navLinkClass}>Home</NavLink>
                <NavLink to="/about" className={navLinkClass}>About</NavLink>
                <NavLink to="/architectural-planner" className={highlightLinkClass}>Design Plan</NavLink>
                <NavLink to="/services" className={navLinkClass}>Services</NavLink>
                <NavLink to="/careers" className={navLinkClass}>Careers</NavLink>
                {/* <NavLink to="/contact" className={navLinkClass}>Contact</NavLink> */}
              </nav>
              <div className="ml-6 h-8 w-px bg-white/10"></div>
              <NavLink to="/estimator" className="ml-6 bg-brand-gold text-brand-dark font-black py-3 px-8 rounded-xl hover:bg-yellow-400 hover:scale-105 active:scale-95 transition-all duration-300 text-xs shadow-xl shadow-brand-gold/10 uppercase tracking-widest">
                Estimator
              </NavLink>
            </div>

            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(true)}
                type="button"
                className="bg-brand-gold text-brand-dark p-2.5 rounded-xl shadow-lg active:scale-90 transition-all"
                aria-label="Open menu"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* RE-ENGINEERED MOBILE MENU: 100% Solid, Independent from header scroll/blur */}
      <div 
        className={`fixed inset-0 z-[200000] bg-black flex flex-col transition-all duration-500 ease-in-out md:hidden ${
          isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-10 pointer-events-none'
        }`}
      >
        {/* Isolated Top Bar */}
        <div className="flex items-center justify-between p-6 bg-black border-b border-white/10 shrink-0">
            <img src={logoUrl} alt="Logo" className="h-10 w-auto" />
            <button 
                onClick={() => setIsOpen(false)} 
                className="p-3 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-all active:scale-90 shadow-xl border border-white/5"
                aria-label="Close menu"
            >
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        {/* Scrollable Navigation Body - Solid Black Background */}
        <div className="flex-grow flex flex-col items-center bg-black px-6 overflow-y-auto py-10">
          <nav className="w-full max-w-xs flex flex-col gap-4">
              <NavLink to="/" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Home</NavLink>
              <NavLink to="/about" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>About</NavLink>
              <NavLink to="/architectural-planner" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Design Plan</NavLink>
              <NavLink to="/services" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Services</NavLink>
              <NavLink to="/careers" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Careers</NavLink>
              {/* <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Contact</NavLink> */}
              
              <div className="mt-6 pt-6 border-t border-white/10">
                  <NavLink to="/estimator" onClick={() => setIsOpen(false)} className="block w-full text-center bg-brand-gold text-brand-dark font-black py-5 rounded-2xl shadow-[0_15px_40px_rgba(212,175,55,0.3)] text-xl uppercase tracking-widest active:scale-95 transition-transform border border-yellow-400/20">
                      Cost Estimator
                  </NavLink>
              </div>

              <div className="flex flex-col items-center gap-4 mt-12 mb-20">
                  <div className="flex items-center gap-8 opacity-40">
                      <a href="https://wa.me/919109171402" className="text-white text-xs font-black uppercase tracking-[0.2em] hover:opacity-100 transition-opacity">WhatsApp</a>
                      <div className="w-1.5 h-1.5 bg-brand-gold rounded-full"></div>
                      <a href="mailto:harsiddhiconstruction@gmail.com" className="text-white text-xs font-black uppercase tracking-[0.2em] hover:opacity-100 transition-opacity">Email</a>
                  </div>
                  <p className="text-[9px] text-gray-700 font-black uppercase tracking-[0.3em] text-center">Harsiddhi Construction & Interior</p>
              </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;