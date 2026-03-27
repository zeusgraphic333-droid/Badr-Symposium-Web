import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';

interface IntroGateProps {
  onEnter: () => void;
}

// --- Plasma Layer Component (Desktop Only) ---
// Renders the generative plasma background. 
// 'style' prop allows us to offset it for the split-door effect.
const PlasmaLayer = ({ style }: { style?: React.CSSProperties }) => (
  <div className="absolute start-0 w-full h-[100dvh] bg-[#080808] overflow-hidden" style={style}>
    {/* Plasma Container with Filters */}
    <div className="absolute inset-0 w-full h-full max-md:blur-[40px] md:blur-[80px]">
       {/* Base Dark Background */}
       <div className="absolute inset-0 bg-[#080808]"></div>
       
       {/* Orbs - Using CSS classes for GSAP targeting. 
           These classes are identical in both top/bottom instances, 
           allowing GSAP to animate them in perfect sync. */}
       <div className="plasma-orb-1 absolute top-0 start-0 translate-x-[20vw] translate-y-[20vh] w-[60vw] h-[60vw] bg-amber-600/20 rounded-full mix-blend-screen will-change-transform"></div>
       <div className="plasma-orb-2 absolute top-0 start-0 translate-x-[25vw] translate-y-[25vh] w-[50vw] h-[50vw] bg-orange-700/20 rounded-full mix-blend-screen will-change-transform"></div>
       <div className="plasma-orb-3 absolute top-0 start-0 translate-x-[50vw] translate-y-[50vh] w-[55vw] h-[55vw] bg-stone-500/15 rounded-full mix-blend-screen will-change-transform"></div>
       <div className="plasma-orb-4 absolute top-0 start-0 translate-x-[15vw] translate-y-[60vh] w-[70vw] h-[70vw] bg-yellow-500/10 rounded-full mix-blend-screen will-change-transform"></div>
    </div>
    
    {/* Texture Overlay for that "Stone" feel */}
    <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>
  </div>
);

// --- Mobile Optimized Background (UPDATED FOR GOLDEN VIBRANCY) ---
const MobileBackground = ({ style }: { style?: React.CSSProperties }) => (
  <div className="absolute start-0 w-full h-[100dvh] bg-[#060606] overflow-hidden" style={style}>
    {/* Deep base gradient */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-800/30 via-[#060606] to-[#060606] z-0"></div>
    
    {/* Glowing top-left accent */}
    <div className="absolute -top-[20%] -left-[20%] w-[80vw] h-[80vw] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-yellow-500/20 to-transparent blur-[30px] mix-blend-screen pointer-events-none"></div>
    
    {/* Pulsing bottom-right amber mist */}
    <div className="absolute top-[40%] -right-[20%] w-[100vw] h-[100vw] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-orange-600/20 to-transparent blur-[40px] mix-blend-screen animate-pulse pointer-events-none" style={{ animationDuration: '6s' }}></div>
    
    {/* Texture Overlay */}
    <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>
  </div>
);

const IntroGate: React.FC<IntroGateProps> = ({ onEnter }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topDoorRef = useRef<HTMLDivElement>(null);
  const bottomDoorRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const floatingTextRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const buttonWrapperRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  
  const [isExiting, setIsExiting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Mobile Detector
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 1. Interactive Cursor Spotlight Logic
  useEffect(() => {
    if (isMobile) return;

    const spotlight = spotlightRef.current;
    if (!spotlight) return;

    const xSet = gsap.quickSetter(spotlight, "css", "var(--x)");
    const ySet = gsap.quickSetter(spotlight, "css", "var(--y)");

    const onMouseMove = (e: MouseEvent) => {
      spotlight.style.setProperty('--x', `${e.clientX}px`);
      spotlight.style.setProperty('--y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [isMobile]);

  // 2. Magnetic Button Logic
  useEffect(() => {
    if (isMobile) return;

    const btn = buttonRef.current;
    const wrapper = buttonWrapperRef.current;
    if (!btn || !wrapper) return;

    const xTo = gsap.quickTo(btn, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.5, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      xTo(x * 0.3);
      yTo(y * 0.3);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    wrapper.addEventListener('mousemove', handleMouseMove);
    wrapper.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      wrapper.removeEventListener('mousemove', handleMouseMove);
      wrapper.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isMobile]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 3. CSS Smoke Text Reveal (GPU Accelerated)
      if (titleRef.current) {
        gsap.fromTo(titleRef.current, 
          { opacity: 0, scale: 1.1, filter: 'blur(20px)' },
          { 
            opacity: 1, 
            scale: 1, 
            filter: 'blur(0px)',
            duration: 3.5, 
            ease: "power2.out",
            delay: 0.5
          }
        );
      }

      // Fade in button wrapper
      if (buttonWrapperRef.current) {
        gsap.fromTo(buttonWrapperRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.5, delay: 1.5, ease: "power2.out" }
        );
      }

      // Endless Floating Animation for Title
      if (floatingTextRef.current) {
        gsap.to(floatingTextRef.current, {
          y: -20,
          duration: 4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        });
      }

      // 4. Cinematic Signature Reveal
      const sigTl = gsap.timeline({ delay: 1.5 }); // Starts slightly after the main title
      
      sigTl.to('.signature-line', {
        width: '120px', // Expands the line from center
        duration: 1.5,
        ease: "power3.inOut"
      })
      .to('.signature-top', {
        y: -5,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }, "-=0.5")
      .fromTo('.signature-name', 
        { y: 10, opacity: 0, filter: 'blur(5px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: "power2.out" },
        "-=0.5"
      );

      // 5. PLASMA MOTION (Synced across split doors)
      if (!isMobile) {
        const animateOrb = (selector: string) => {
          const x = gsap.utils.random(-150, 150);
          const y = gsap.utils.random(-150, 150);
          const scale = gsap.utils.random(0.9, 1.1);
          const duration = gsap.utils.random(15, 25);
          
          gsap.to(selector, {
            xPercent: x,
            yPercent: y,
            scale: scale,
            rotation: gsap.utils.random(-10, 10),
            duration: duration,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
          });
        };

        animateOrb(".plasma-orb-1");
        animateOrb(".plasma-orb-2");
        animateOrb(".plasma-orb-3");
        animateOrb(".plasma-orb-4");
      }

    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  const handleEnter = () => {
    if (isExiting) return;
    setIsExiting(true);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: onEnter
      });

      // 5. Exit Sequence
      // Step A: Animate UI out
      tl.to([titleRef.current, buttonWrapperRef.current, spotlightRef.current], {
        scale: 1.1,
        filter: "blur(10px)",
        opacity: 0,
        duration: 0.8,
        ease: "power2.in"
      });

      // Step B: Stone Doors Open (Plasma moves with them)
      tl.to(topDoorRef.current, {
        yPercent: -100,
        duration: 2.0,
        ease: "power4.inOut"
      }, "-=0.2");

      tl.to(bottomDoorRef.current, {
        yPercent: 100,
        duration: 2.0,
        ease: "power4.inOut"
      }, "<");

    }, containerRef);
  };

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] overflow-hidden cursor-default select-none font-sans bg-black">
      
      {/* Top Stone Door (Contains Top Half of Plasma) */}
      <div 
        ref={topDoorRef}
        className="absolute top-0 start-0 w-full h-1/2 z-10 overflow-hidden"
      >
        {/* Inner Plasma: Full Height, Top Aligned */}
        {isMobile ? <MobileBackground style={{ top: 0 }} /> : <PlasmaLayer style={{ top: 0 }} />}
      </div>

      {/* Bottom Stone Door (Contains Bottom Half of Plasma) */}
      <div 
        ref={bottomDoorRef}
        className="absolute bottom-0 start-0 w-full h-1/2 z-10 overflow-hidden"
      >
        {/* Inner Plasma: Full Height, Bottom Aligned (Offset by -50dvh to match top half) */}
        {isMobile ? <MobileBackground style={{ top: '-50dvh' }} /> : <PlasmaLayer style={{ top: '-50dvh' }} />}
      </div>

      {/* Interactive Spotlight (Sits on top of doors) */}
      {!isMobile && (
        <div 
          ref={spotlightRef}
          className="absolute inset-0 z-20 pointer-events-none mix-blend-overlay opacity-40"
          style={{
            background: 'radial-gradient(600px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.15), transparent 40%)'
          }}
        />
      )}

      {/* Content Layer */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6">
        
        {/* Main Title with Smoke Filter & Shadow for Readability */}
        <div ref={floatingTextRef} className="will-change-transform">
          <h1 
            ref={titleRef}
            className="relative z-30 font-serif text-6xl md:text-8xl lg:text-[9rem] tracking-[0.25em] font-light leading-[1.1] text-center pointer-events-none mix-blend-screen opacity-0"
            style={{ 
              textShadow: '0 10px 30px rgba(0,0,0,0.8), 0 0 40px rgba(255,255,255,0.1)' 
            }}
          >
            THE SILENCE
            <br />
            <span className="text-marble/80 italic font-extralight tracking-[0.3em] text-[0.8em]">OF MASS</span>
          </h1>
        </div>

        {/* Magnetic Button Wrapper */}
        <div 
          ref={buttonWrapperRef}
          className="mt-16 md:mt-24 p-10 opacity-0" 
        >
          <button
            ref={buttonRef}
            onClick={handleEnter}
            className="group relative px-10 py-4 bg-black/20 backdrop-blur-sm overflow-hidden transition-colors duration-300"
          >
            {/* Button Borders (Animated) */}
            <div className="absolute inset-0 border border-white/20 group-hover:border-white/60 transition-colors duration-500" />
            <div className="absolute inset-0 bg-white/5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-start ease-out" />
            
            <span className="relative z-10 font-sans text-xs tracking-[0.3em] text-marble uppercase group-hover:text-white transition-colors duration-300">
              Awaken The Experience
            </span>
          </button>
        </div>

        {/* Cinematic Signature Footer */}
        <div className="absolute bottom-8 flex flex-col items-center justify-center z-30 pointer-events-none">
          {/* Expanding Light Line */}
          <div className="signature-line w-0 h-[1px] bg-gradient-to-r from-transparent via-marble/50 to-transparent mb-3"></div>
          
          {/* Top text */}
          <p className="signature-top font-sans text-[8px] sm:text-[9px] tracking-[0.5em] text-white/40 uppercase mb-1 opacity-0">
            Designed & Developed by
          </p>
          
          {/* Author Name */}
          <p className="signature-name font-serif text-[10px] sm:text-[12px] tracking-[0.4em] text-limestone font-medium uppercase opacity-0" style={{ textShadow: '0 0 10px rgba(245, 245, 240, 0.2)' }}>
            Khalid Mohamed Khalid
          </p>
        </div>

      </div>
    </div>
  );
};

export default IntroGate;
