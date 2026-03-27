import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Canvas } from '@react-three/fiber';
import IntroGate from './components/IntroGate';
import VideoHero from './components/VideoHero';
import LivingStoneSection from './components/LivingStoneSection';
import PresidentSection from './components/PresidentSection';
import ArtistsGallery from './components/ArtistsGallery';
import BadrGate from './components/BadrGate';
import LocationCoordinates from './components/LocationCoordinates';
import EchoesOfBadr from './components/EchoesOfBadr';
import ArtistProfile from './components/ArtistProfile';
import PresidentProfile from './components/PresidentProfile';
import Navbar from './components/Navbar';

gsap.registerPlugin(ScrollTrigger);

// --- CRITICAL MOBILE FIX: ScrollTrigger Configuration ---
// ignoreMobileResize prevents the jumpy URL bar from recalculating pins mid-scroll
ScrollTrigger.config({ 
  ignoreMobileResize: true,
  autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" // Removed 'resize' to stop mid-scroll recalculations
});

// Normalize scroll intercepts touch to prevent native scroll jumps on mobile
ScrollTrigger.normalizeScroll({
  allowNestedScroll: true,
  momentum: 0.1, // Reduced for tighter mobile control
});

// --- Custom Cursor Component ---
const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    const xSet = gsap.quickSetter(cursor, "x", "px");
    const ySet = gsap.quickSetter(cursor, "y", "px");

    const onMouseMove = (e: MouseEvent) => {
      xSet(e.clientX);
      ySet(e.clientY);
    };
    window.addEventListener('mousemove', onMouseMove);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, .interactive')) {
        gsap.to(cursor, { scale: 3, duration: 0.3, ease: "power2.out", backgroundColor: "rgba(255, 255, 255, 1)", mixBlendMode: "difference" });
      }
    };
    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, .interactive')) {
        gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out", backgroundColor: "rgba(230, 213, 184, 0.8)", mixBlendMode: "normal" });
      }
    };

    document.body.addEventListener('mouseover', handleMouseOver);
    document.body.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.removeEventListener('mouseover', handleMouseOver);
      document.body.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div ref={cursorRef} className="fixed top-0 start-0 w-4 h-4 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:block" style={{ backgroundColor: 'rgba(230, 213, 184, 0.8)' }} />
  );
};

// --- Main Page Component ---
const MainPage: React.FC<{ autoPlayMusic: boolean }> = ({ autoPlayMusic }) => {
  return (
    <main className="bg-background text-limestone min-h-[100dvh] w-full relative">
      <VideoHero autoPlayMusic={autoPlayMusic} />
      
      {/* Added overflow-clip to parent containers to contain any rogue pin spacers */}
      <div id="living-stone" className="relative z-10 overflow-clip"><LivingStoneSection /></div>
      <div id="president" className="relative z-20 overflow-clip"><PresidentSection /></div>
      <div id="artists-gallery" className="relative z-30 overflow-clip"><ArtistsGallery /></div>
      
      <div className="relative z-40"><BadrGate /></div>
      <div id="location" className="relative z-50"><LocationCoordinates /></div>
      
      <section className="relative z-[60] w-full bg-[#0a0a0a] py-32 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-12 flex justify-center">
            <div className="h-16 w-[1px] bg-gradient-to-b from-transparent via-marble to-transparent opacity-50"></div>
          </div>
          <p className="font-sans text-xs tracking-[0.3em] text-marble/60 mb-6 uppercase">The Concept</p>
          <h2 className="font-serif text-4xl md:text-6xl text-limestone mb-8 leading-tight">
            The Reveal of <span className="text-marble italic">Form</span>.
          </h2>
          <p className="max-w-2xl mx-auto font-sans text-earth/70 leading-relaxed text-lg font-light">
            Stone is silence waiting to speak. At the 3rd BUC International Symposium, 
            world-renowned sculptors gather to carve narratives from the raw silence of Egyptian granite and limestone.
          </p>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-start max-w-5xl mx-auto">
            <div className="border-t border-white/10 pt-6">
              <h3 className="font-serif text-2xl text-limestone mb-2">Heritage</h3>
              <p className="font-sans text-sm text-earth/60 leading-relaxed">Connecting modern artistic expression with the ancient legacy of Egyptian stonemasonry.</p>
            </div>
            <div className="border-t border-white/10 pt-6">
               <h3 className="font-serif text-2xl text-limestone mb-2">Dialogue</h3>
               <p className="font-sans text-sm text-earth/60 leading-relaxed">A cross-cultural exchange between international artists and the local landscape.</p>
            </div>
            <div className="border-t border-white/10 pt-6">
               <h3 className="font-serif text-2xl text-limestone mb-2">Creation</h3>
               <p className="font-sans text-sm text-earth/60 leading-relaxed">Witnessing the transformation of monolithic blocks into fluid, expressive forms.</p>
            </div>
          </div>
        </div>
      </section>
      <footer className="relative z-[70] bg-black py-12 text-center">
        <p className="font-sans text-xs text-white/20 tracking-widest uppercase">&copy; 2026 BUC Symposium. All Rights Reserved.</p>
      </footer>
    </main>
  );
};

// --- App Component ---
const App: React.FC = () => {
  const location = useLocation();
  const [hasEntered, setHasEntered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useLayoutEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
      syncTouch: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  // Critical routing refresh to kill orphaned pins
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }

    try {
      if (typeof ScrollTrigger !== 'undefined' && typeof ScrollTrigger.clearScrollMemory === 'function') {
        // Kill all scroll triggers before refresh to wipe out bad spacers
        ScrollTrigger.getAll().forEach(t => t.kill());
        ScrollTrigger.clearScrollMemory();
        setTimeout(() => ScrollTrigger.refresh(), 100);
      }
    } catch (error) {
      console.warn("ScrollTrigger sync warning:", error);
    }
  }, [location.pathname]);

  // Hard refresh after initial load to guarantee perfect layout math
  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout>;
    
    // We only want to refresh on significant width changes, not mobile height changes (URL bar)
    let lastWidth = window.innerWidth;

    const handleResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 250);
      }
    };

    window.addEventListener('resize', handleResize);
    
    // Force a refresh 2.5 seconds after load to ensure all images and fonts are rendered
    const loadTimer = setTimeout(() => {
       ScrollTrigger.refresh();
    }, 2500);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
      clearTimeout(loadTimer);
    };
  }, []);

  const mainRef = useRef<HTMLDivElement>(null);

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-[10000]">
        <div className="text-center">
          <p className="font-serif text-marble text-xl animate-pulse tracking-widest uppercase">Loading Symposium...</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={mainRef} className="relative w-full min-h-[100dvh] bg-[#0a0a0a]">
      <div className="relative z-0 w-full">
        <CustomCursor />
        {hasEntered && <Navbar />}
        {!hasEntered && <IntroGate onEnter={() => setHasEntered(true)} />}
        <Routes>
          <Route path="/" element={<MainPage autoPlayMusic={hasEntered} />} />
          <Route path="/president" element={<PresidentProfile />} />
          <Route path="/artist/:id" element={<ArtistProfile />} />
          <Route path="/archive" element={<EchoesOfBadr />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
