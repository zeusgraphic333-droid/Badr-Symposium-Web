import React, { forwardRef } from 'react';

const HeroOverlay = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div 
      ref={ref}
      // Radial Gradient Vignette: Darkens edges to focus on center, ensures dust pops but text is readable
      className="relative z-10 flex h-screen w-full flex-col items-center justify-center pointer-events-none select-none px-6 bg-vignette"
    >
      <div className="text-center max-w-7xl mix-blend-screen">
        {/* Top Label - Structural Sans */}
        <p className="mb-6 font-sans text-xs sm:text-sm tracking-[0.4em] text-earth/60 uppercase font-semibold">
          Cairo, Egypt &bull; 2024
        </p>

        {/* Main Heading - Monumental Serif (Cinzel) */}
        {/* Extreme size, tight leading, heavy weight for Brutalist impact */}
        <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] leading-[0.8] text-limestone tracking-tighter font-bold drop-shadow-2xl">
          <span className="block">3<span className="text-[0.7em] align-top">RD</span> BUC</span>
        </h1>
        
        {/* Sub Heading - Clean Modern Sans (Manrope) */}
        {/* High contrast to the Serif: thinner, wider spacing */}
        <h2 className="mt-2 font-sans text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-marble/90 tracking-[0.2em] uppercase scale-y-90">
          Symposium
        </h2>

        {/* Structural Divider & Details */}
        <div className="mt-12 sm:mt-16 flex flex-col items-center gap-6">
          <div className="h-[2px] w-16 bg-limestone/30"></div>
          <p className="font-sans text-base sm:text-lg md:text-xl font-light tracking-[0.15em] text-earth/80 max-w-2xl leading-relaxed uppercase">
            International Sculpture <span className="text-limestone font-medium">&bull; Stone Art</span>
          </p>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-12 start-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50">
        <span className="text-[9px] uppercase tracking-[0.3em] text-limestone font-sans">Scroll to Reveal</span>
        <div className="h-16 w-[1px] bg-gradient-to-b from-limestone via-limestone/50 to-transparent"></div>
      </div>
    </div>
  );
});

HeroOverlay.displayName = 'HeroOverlay';

export default HeroOverlay;