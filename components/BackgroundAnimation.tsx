import React from 'react';

const BackgroundAnimation: React.FC = () => {
  // Generate constrained floating elements to ensure they never leak horizontally
  const floatingElements = [...Array(10)].map((_, i) => ({
    id: i,
    // Max 85% to account for element width on small screens
    left: `${Math.random() * 80 + 5}%`, 
    width: `${Math.random() * 30 + 15}px`,
    height: `${Math.random() * 30 + 15}px`,
    delay: `${Math.random() * 20}s`,
    duration: ['animate-float-up-slow', 'animate-float-up-medium', 'animate-float-up-fast'][Math.floor(Math.random() * 3)],
    borderWidth: Math.random() > 0.5 ? 'border-2' : 'border',
  }));

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-brand-dark w-full h-full select-none">
      
      {/* Blueprint Grid Background - Strict sizing */}
      <div 
        className="absolute inset-0 opacity-[0.1] animate-blueprint-pan pointer-events-none"
        style={{
            backgroundImage: `
                linear-gradient(rgba(212, 175, 55, 0.2) 1px, transparent 1px),
                linear-gradient(90deg, rgba(212, 175, 55, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            width: '100%',
            height: '100%'
        }}
      ></div>

      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-transparent to-brand-dark opacity-80 pointer-events-none"></div>

      {/* Floating Construction Cubes - Wrapped for containment */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingElements.map((el) => (
              <div 
                key={el.id}
                className={`absolute border-brand-gold/20 bg-brand-gold/5 backdrop-blur-[1px] ${el.borderWidth} ${el.duration}`}
                style={{
                    left: el.left,
                    width: el.width,
                    height: el.height,
                    animationDelay: el.delay,
                    bottom: '-100px',
                }}
              >
                <div className="absolute inset-0 border-t border-brand-gold/10 transform rotate-45 scale-150 origin-center"></div>
              </div>
          ))}
      </div>

      {/* Large Glowing Orbs - Simplified and clipped */}
      <div className="absolute -top-[10%] -right-[5%] w-[50vw] h-[50vw] bg-brand-gold/5 rounded-full blur-[80px] animate-float-slow pointer-events-none"></div>
      <div className="absolute top-[40%] -left-[5%] w-[40vw] h-[40vw] bg-brand-gold/5 rounded-full blur-[60px] animate-float-slower pointer-events-none"></div>
    </div>
  );
};

export default BackgroundAnimation;