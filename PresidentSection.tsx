import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- 1. MOBILE COMPONENT (REORDERED: TITLE -> IMAGE -> BIO -> BUTTON) ---
const MobilePresidentSection: React.FC<{ onExplore: () => void, contentRef: any, overlayRef: any }> = ({ onExplore, contentRef, overlayRef }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.mobile-pres-reveal', 
        { scale: 0.9, opacity: 0, transformOrigin: "center center" }, 
        { scale: 1, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full min-h-[100dvh] bg-[#0a0a0a] overflow-hidden border-t border-white/5 flex flex-col pt-24 pb-20 z-20">
      <div ref={contentRef} className="w-full h-full flex flex-col px-6 z-10">
        
        {/* 1. Label */}
        <div className="flex items-center gap-4 mb-6 mobile-pres-reveal">
          <div className="h-[1px] w-8 bg-blue-500/50"></div>
          <p className="font-sans text-[10px] tracking-[0.4em] text-blue-300/80 uppercase font-semibold">The Symposium President</p>
        </div>

        {/* 2. Title */}
        <h1 className="flex flex-col leading-[0.9] mb-10 mobile-pres-reveal">
          <span className="block font-serif text-5xl text-limestone font-black tracking-tighter">IMAN</span>
          <span className="block font-serif text-4xl italic font-light text-marble tracking-tight">EL-BANA</span>
        </h1>

        {/* 3. Image (Moved up, integrated into flow) */}
        <div className="relative w-full flex justify-center items-center mb-10 mobile-pres-reveal pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-900/10 blur-[40px] rounded-full mix-blend-screen z-0" />
          <img 
            src="https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-02@main/president-iman-elbana-painting.png" 
            alt="Prof. Dr. Iman El-Bana" 
            className="w-full max-w-[280px] object-contain drop-shadow-2xl z-10 relative"
          />
        </div>

        {/* 4. Bio Text */}
        <div className="border-s-2 border-white/10 ps-4 mb-10 mobile-pres-reveal">
          <p className="font-sans text-earth/70 text-sm leading-relaxed font-light">
            Orchestrating the dialogue between mathematical structure and fluid artistic vision. As the guiding force of the 3rd BUC International Sculpture Symposium, Dr. Iman bridges the ancient soul of Egyptian stone with the relentless pulse of modern geometry.
          </p>
        </div>

        {/* 5. Button */}
        <button onClick={onExplore} className="group relative px-6 py-4 bg-white/5 border border-white/20 hover:border-blue-500/50 transition-all duration-500 overflow-hidden flex items-center gap-4 rounded-sm mobile-pres-reveal w-fit">
          <span className="relative z-10 font-sans text-[10px] tracking-[0.3em] text-marble uppercase font-bold">Explore The Vision</span>
          <span className="relative z-10 text-blue-500">→</span>
        </button>

      </div>
      <div ref={overlayRef} className="fixed inset-0 bg-black z-[999] opacity-0 pointer-events-none"></div>
    </section>
  );
};

// --- 2. DESKTOP COMPONENT (RESTORED GSAP LOGIC) ---
const DesktopPresidentSection: React.FC<{ onExplore: () => void, contentRef: any, overlayRef: any }> = ({ onExplore, contentRef, overlayRef }) => {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const auraRef = useRef<HTMLDivElement>(null);

  const addToParticles = (el: HTMLDivElement | null) => { if (el && !particlesRef.current.includes(el)) particlesRef.current.push(el); };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const flyThroughTl = gsap.timeline({ 
        scrollTrigger: { trigger: containerRef.current, pin: true, scrub: 1, start: "top top", end: "+=150%" } 
      });
      if (imageRef.current) flyThroughTl.to(imageRef.current, { scale: 4, opacity: 0, filter: 'blur(20px)', ease: 'power2.in', duration: 1 }, 0);
      if (textContainerRef.current) flyThroughTl.to(textContainerRef.current, { y: 100, opacity: 0, filter: 'blur(10px)', ease: 'power2.in', duration: 0.8 }, 0);
      if (auraRef.current) flyThroughTl.to(auraRef.current, { opacity: 0, duration: 0.8 }, 0);

      if (imageRef.current) {
        gsap.set(imageRef.current, { filter: "brightness(0) blur(15px)", scale: 1.05 });
        gsap.to(imageRef.current, { 
          filter: "brightness(1) blur(0px)", scale: 1, duration: 3, ease: "power2.out", 
          scrollTrigger: { trigger: containerRef.current, start: "top 50%", end: "center center", scrub: 1 } 
        });
        gsap.to(imageRef.current, { y: -15, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }

      if (textContainerRef.current) {
        gsap.fromTo(textContainerRef.current.children, 
          { scale: 0.9, opacity: 0, transformOrigin: "center center" }, 
          { scale: 1, opacity: 1, duration: 1.5, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: containerRef.current, start: "top 60%" } }
        );
      }

      particlesRef.current.forEach((particle, i) => { gsap.to(particle, { y: '-=100', x: 'random(-30, 30)', duration: 'random(5, 10)', repeat: -1, ease: "none", delay: i * 0.5 }); });
    }, containerRef);
    
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-[#0a0a0a] overflow-hidden border-t border-white/5 flex items-center justify-center z-20 hidden md:flex">
      <div ref={contentRef} className="w-full h-full relative z-10">
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 w-full max-w-[85rem] mx-auto h-full px-6 lg:px-12 z-10 pt-20 lg:pt-0 min-h-screen">
          <div ref={textContainerRef} className="flex flex-col items-start flex-1 z-20 mb-16 lg:mb-0 relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-blue-500/50"></div>
              <p className="font-sans text-[10px] md:text-xs tracking-[0.5em] text-blue-300/80 uppercase font-semibold">The Symposium President</p>
            </div>
            <h1 className="flex flex-col leading-none">
              <span className="block font-serif text-6xl md:text-7xl lg:text-8xl text-limestone font-black tracking-tighter drop-shadow-2xl">IMAN</span>
              <span className="block font-serif text-5xl md:text-6xl lg:text-7xl italic font-light text-transparent bg-clip-text bg-gradient-to-r from-marble to-earth mt-2 lg:mt-4 tracking-tight pb-2">EL-BANA</span>
            </h1>
            <div className="border-s border-white/10 ps-6 mt-8">
              <p className="font-sans text-earth/70 text-base md:text-lg leading-relaxed max-w-lg font-light">
                Orchestrating the dialogue between mathematical structure and fluid artistic vision. As the guiding force of the 3rd BUC International Sculpture Symposium, Dr. Iman bridges the ancient soul of Egyptian stone with the relentless pulse of modern geometry. Her leadership transforms raw mass into a monumental symphony of form, space, and time.
              </p>
            </div>
            <button onClick={onExplore} className="group relative px-8 py-4 mt-10 bg-[#0a0a0a]/80 border border-white/20 hover:border-blue-500/50 transition-all duration-500 overflow-hidden flex items-center gap-4 rounded-sm interactive" style={{ width: 'fit-content' }}>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-black translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
              <span className="relative z-10 font-sans text-xs tracking-[0.3em] text-marble uppercase group-hover:text-white transition-colors duration-300">Explore The Vision</span>
              <span className="relative z-10 text-blue-500 group-hover:translate-x-2 transition-transform duration-300">→</span>
            </button>
          </div>
          <div className="relative flex-1 h-[55vh] lg:h-[85vh] flex justify-center items-end z-10 pointer-events-none">
             <div ref={auraRef} className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-amber-600/15 blur-[120px] rounded-full pointer-events-none mix-blend-screen z-0 animate-pulse" style={{ animationDuration: '6s' }} />
             {[...Array(5)].map((_, i) => (<div key={i} ref={addToParticles} className="absolute w-2 h-2 bg-amber-200/60 rounded-full blur-[2px] shadow-[0_0_10px_rgba(251,191,36,0.5)]" style={{ left: `${20 + Math.random() * 60}%`, bottom: `${10 + Math.random() * 40}%` }} />))}
             <img ref={imageRef} src="https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-02@main/president-iman-elbana-painting.png" alt="Prof. Dr. Iman El-Bana" className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,30,120,0.5)] z-10 relative will-change-transform" style={{ maskImage: 'linear-gradient(to top, transparent 0%, black 15%, black 100%)', WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 15%, black 100%)' }} />
          </div>
        </div>
      </div>
      <div ref={overlayRef} className="fixed inset-0 bg-black z-[999] opacity-0 pointer-events-none"></div>
    </section>
  );
};

// --- 3. THE SMART SWITCHER ---
const PresidentSection: React.FC = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkDevice = () => setIsMobile(window.innerWidth < 768);
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  const handleExplore = () => {
    document.body.style.overflow = 'hidden';
    const tl = gsap.timeline({
      onComplete: () => {
        navigate('/president');
        gsap.set(overlayRef.current, { opacity: 0 });
        gsap.set(contentRef.current, { opacity: 1, scale: 1 });
        document.body.style.overflow = 'auto';
      }
    });
    tl.to(contentRef.current, { opacity: 0, scale: 0.98, duration: 0.8, ease: "power2.inOut" }, 0)
      .to(overlayRef.current, { opacity: 1, duration: 1, ease: "power2.inOut" }, 0.2);
  };

  return isMobile ? 
    <MobilePresidentSection onExplore={handleExplore} contentRef={contentRef} overlayRef={overlayRef} /> : 
    <DesktopPresidentSection onExplore={handleExplore} contentRef={contentRef} overlayRef={overlayRef} />;
};

export default PresidentSection;
