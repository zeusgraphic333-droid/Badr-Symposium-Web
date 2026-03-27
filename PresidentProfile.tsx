import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- OPTIMIZED MEDIA ASSETS ---
const VIDEO_HERO = "https://raw.githubusercontent.com/zeusgraphic333-droid/PresidentProfile/main/EMAN%20ELBANA-VIDEO-1.mp4";
const IMG_1 = "https://raw.githubusercontent.com/zeusgraphic333-droid/PresidentProfile/main/EMAN%20ELBANA-PHOTO-1.webp";
const IMG_2 = "https://raw.githubusercontent.com/zeusgraphic333-droid/PresidentProfile/main/EMAN%20ELBANA-PHOTO-2.webp";
const IMG_3 = "https://raw.githubusercontent.com/zeusgraphic333-droid/PresidentProfile/main/EMAN%20ELBANA-PHOTO-3.webp";
const IMG_4 = "https://raw.githubusercontent.com/zeusgraphic333-droid/PresidentProfile/main/EMAN%20ELBANA-PHOTO-4.webp";

// --- 1. MOBILE COMPONENT (PERFORMANT FADE-UPS, NATURAL IMAGE SIZES) ---
const MobilePresidentProfile: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1.2 } });
      tl.fromTo(".mobile-hero-title", { y: 30, opacity: 0 }, { y: 0, opacity: 1, delay: 0.2 })
        .fromTo(".mobile-hero-subtitle", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=0.8")
        .fromTo(".mobile-hero-quote", { opacity: 0 }, { opacity: 1, duration: 1.5 }, "-=0.5");

      const sections = gsap.utils.toArray<HTMLElement>('.mobile-story-section');
      sections.forEach((section) => {
        gsap.fromTo(section, 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power2.out", scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none reverse" } }
        );
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-[#050505] text-[#E6D5B8] min-h-screen overflow-x-hidden font-sans">
      
      {/* Close Button: Moved to TOP LEFT (start-6) to avoid Menu overlap */}
      <Link to="/" className="fixed top-6 start-6 z-50">
        <div className="w-10 h-10 rounded-full border border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-center active:scale-95 transition-transform">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </div>
      </Link>

      {/* ACT 1: HERO */}
      <section className="relative h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden pt-10">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-screen pointer-events-none" src={VIDEO_HERO} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505] z-0 pointer-events-none" />
        <div className="relative z-10 text-center px-6 flex flex-col items-center w-full">
          <h1 className="mobile-hero-title font-serif text-5xl sm:text-6xl font-bold text-white tracking-widest uppercase leading-[1.1] drop-shadow-2xl">
            Prof. Dr.<br />Iman El-Bana
          </h1>
          <div className="mobile-hero-subtitle mt-8 flex flex-col items-center gap-4">
            <div className="h-[1px] w-12 bg-blue-500/50"></div>
            <p className="font-sans text-[10px] font-semibold tracking-[0.3em] text-blue-400/90 uppercase leading-relaxed">
              President of the 3rd BUC<br/>International Sculpture Symposium
            </p>
          </div>
        </div>
        <div className="mobile-hero-quote absolute bottom-16 start-0 end-0 text-center px-8">
          <p className="font-serif italic text-sm text-white/60 tracking-wide font-light leading-relaxed">
            "In the beginning, the stone was silent... until it was awakened by the vision."
          </p>
        </div>
      </section>

      {/* STORY SECTIONS (Vertical Stack with natural image heights) */}
      <div className="flex flex-col gap-24 px-6 pb-24 pt-10">
        
        {/* ACT 2 */}
        <section className="mobile-story-section flex flex-col gap-6">
          <div className="w-full relative bg-[#050505] flex justify-center">
            <img src={IMG_1} alt="Geometry of the Void" className="w-full h-auto object-contain rounded-sm border border-white/10 opacity-90 drop-shadow-lg" />
          </div>
          <div className="flex flex-col border-s-2 border-marble/20 pl-4 mt-2">
            <h2 className="font-serif text-3xl text-white mb-4 tracking-wide leading-tight uppercase">Geometry of<br/>The Void</h2>
            <p className="text-sm text-white/60 leading-relaxed font-light font-sans">She does not merely direct an art event; she conducts an orchestra of matter. Through her academic dive into 'Molecular Geometry and Islamic Motifs,' she realized that stone is never truly deaf. She is here to teach sculptors how to read the sacred order hidden within the chaos of the mass... before they even strike it.</p>
          </div>
        </section>

        {/* ACT 3 */}
        <section className="mobile-story-section flex flex-col gap-6">
          <div className="w-full relative bg-[#050505] flex justify-center">
            <img src={IMG_2} alt="Taming the Chaos" className="w-full h-auto object-contain rounded-sm border border-white/10 opacity-90 drop-shadow-lg" />
          </div>
          <div className="flex flex-col border-s-2 border-marble/20 pl-4 mt-2">
            <h2 className="font-serif text-3xl text-white mb-4 tracking-wide leading-tight uppercase">Taming The<br/>Chaos</h2>
            <p className="text-sm text-white/60 leading-relaxed font-light font-sans">Behind every chisel strike lies a fierce dialogue and a psychological struggle. Rooted in her philosophy of the 'Butterfly Effect,' she believes human vulnerability can tame the cruelty of matter. Under her leadership, the symposium is not just a workshop; it is a psychological laboratory testing the sculptor's ability to leave their heartbeat inside the stone.</p>
          </div>
        </section>

        {/* ACT 4 */}
        <section className="mobile-story-section flex flex-col gap-6">
          <div className="w-full relative bg-[#050505] flex justify-center">
            <img src={IMG_3} alt="Veins of Memory" className="w-full h-auto object-contain rounded-sm border border-white/10 opacity-90 drop-shadow-lg" />
          </div>
          <div className="flex flex-col border-s-2 border-marble/20 pl-4 mt-2">
            <h2 className="font-serif text-3xl text-white mb-4 tracking-wide leading-tight uppercase">Veins of<br/>Memory</h2>
            <p className="text-sm text-white/60 leading-relaxed font-light font-sans">A journey spanning from the depths of Egyptian 'Khayamiya' to contemporary galleries in Leipzig. Iman El-Bana does not see art as isolated fragments, but as a continuous woven tapestry. Here, every strike on the Galala limestone is a new thread woven into the memory of the earth, connecting ancestral heritage with a futuristic vision.</p>
          </div>
        </section>

        {/* ACT 5 */}
        <section className="mobile-story-section flex flex-col gap-6">
          <div className="w-full relative bg-[#050505] flex justify-center">
            <img src={IMG_4} alt="Arena of Immortality" className="w-full h-auto object-contain rounded-sm border border-white/10 opacity-90 drop-shadow-lg" />
          </div>
          <div className="flex flex-col border-s-2 border-marble/20 pl-4 mt-2">
            <h2 className="font-serif text-3xl text-white mb-4 tracking-wide leading-tight uppercase">Arena of<br/>Immortality</h2>
            <p className="text-sm text-white/60 leading-relaxed font-light font-sans">In the 3rd edition of the Symposium, we are not seeking mere aesthetic forms... we are seeking immortality. We have gathered the world's elite sculptors not to merely shape the stone, but to liberate the light trapped within its darkness. The battlefield is ready, and the matter awaits its masters.</p>
          </div>
        </section>

      </div>

      <footer className="w-full py-10 text-center border-t border-white/5 bg-black">
        <p className="font-sans text-[10px] text-white/20 tracking-[0.3em] uppercase">&copy; 2026 BUC Symposium.</p>
      </footer>
    </main>
  );
};

// --- 2. DESKTOP COMPONENT (ORIGINAL SCRUBBING PARALLAX) ---
const DesktopPresidentProfile: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1.5 } });
      
      tl.fromTo(".hero-title", { y: 50, opacity: 0 }, { y: 0, opacity: 1, delay: 0.2 })
        .fromTo(".hero-subtitle", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=1")
        .fromTo(".hero-quote", { opacity: 0 }, { opacity: 1, duration: 2 }, "-=0.5");

      const sections = gsap.utils.toArray<HTMLElement>('.story-section');
      sections.forEach((section) => {
        const imageWrapper = section.querySelector('.image-wrapper');
        const image = section.querySelector('.parallax-img');
        const textContent = section.querySelector('.text-content');

        if (imageWrapper && image) {
          // Slight scale and subtle parallax to avoid harsh cropping on object-contain
          gsap.fromTo(image, 
            { scale: 1.05, yPercent: -5 },
            { 
              yPercent: 5, ease: "none",
              scrollTrigger: { trigger: imageWrapper, start: "top bottom", end: "bottom top", scrub: true }
            }
          );
        }

        if (textContent) {
          gsap.fromTo(textContent.children, 
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: textContent, start: "top 75%", toggleActions: "play none none reverse" } }
          );
        }
      });
    }, containerRef);
    
    setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => { ctx.revert(); ScrollTrigger.refresh(); };
  }, []);

  return (
    <main ref={containerRef} className="bg-[#050505] text-[#E6D5B8] min-h-screen overflow-x-hidden font-sans relative selection:bg-blue-900 selection:text-white">
      
      {/* Close Button: Moved to TOP LEFT (start-8) and inverted layout to avoid Menu overlap */}
      <Link to="/" className="fixed top-8 start-8 z-50 group flex items-center gap-4">
        <div className="w-12 h-12 rounded-full border border-white/10 bg-black/20 backdrop-blur-md flex items-center justify-center transition-all duration-500 group-hover:bg-white group-hover:text-black group-hover:border-white group-hover:scale-110">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </div>
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-4 group-hover:translate-x-0 text-white/50">Return Home</span>
      </Link>

      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen pointer-events-none" src={VIDEO_HERO} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505] z-0 pointer-events-none" />
        <div className="relative z-10 text-center px-6 max-w-6xl flex flex-col items-center">
          <h1 className="hero-title font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-[0.2em] uppercase leading-tight drop-shadow-2xl">Prof. Dr.<br />Iman El-Bana</h1>
          <div className="hero-subtitle mt-8 flex flex-col items-center gap-4">
            <div className="h-[1px] w-16 bg-blue-500/50"></div>
            <p className="font-sans text-xs md:text-sm font-semibold tracking-[0.3em] text-blue-500/80 uppercase max-w-md leading-relaxed">President of the 3rd BUC International Sculpture Symposium</p>
          </div>
        </div>
        <div className="hero-quote absolute bottom-20 start-0 end-0 text-center px-6">
          <p className="font-serif italic text-lg md:text-xl text-white/60 tracking-wide font-light">"In the beginning, the stone was silent... until it was awakened by the vision."</p>
        </div>
        <div className="absolute bottom-8 start-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 animate-pulse">
           <div className="w-[1px] h-12 bg-white"></div>
        </div>
      </section>

      <div className="flex flex-col gap-0 pb-32">
        {/* Used object-contain inside the parallax wrapper to prevent cropping of varied image sizes */}
        <section className="story-section min-h-[80vh] flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 px-6 md:px-20 max-w-7xl mx-auto py-20">
          <div className="image-wrapper relative w-full md:w-1/2 h-[50vh] lg:h-[70vh] rounded-sm overflow-hidden border border-white/5 bg-[#0a0a0a]">
            <img src={IMG_1} alt="Geometry of the Void" className="parallax-img w-full h-full object-contain object-center p-4" />
          </div>
          <div className="text-content w-full md:w-1/2 flex flex-col justify-center">
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-8 tracking-wide leading-tight">GEOMETRY OF<br/>THE VOID</h2>
            <p className="text-lg text-white/60 leading-relaxed font-light font-sans max-w-lg">She does not merely direct an art event; she conducts an orchestra of matter. Through her academic dive into 'Molecular Geometry and Islamic Motifs,' she realized that stone is never truly deaf. She is here to teach sculptors how to read the sacred order hidden within the chaos of the mass... before they even strike it.</p>
          </div>
        </section>

        <section className="story-section min-h-[80vh] flex flex-col md:flex-row-reverse items-center justify-center gap-12 md:gap-24 px-6 md:px-20 max-w-7xl mx-auto py-20">
          <div className="image-wrapper relative w-full md:w-1/2 h-[50vh] lg:h-[70vh] rounded-sm overflow-hidden border border-white/5 bg-[#0a0a0a]">
            <img src={IMG_2} alt="Taming the Chaos" className="parallax-img w-full h-full object-contain object-center p-4" />
          </div>
          <div className="text-content w-full md:w-1/2 flex flex-col justify-center items-end text-end">
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-8 tracking-wide leading-tight">TAMING THE<br/>CHAOS</h2>
            <p className="text-lg text-white/60 leading-relaxed font-light font-sans max-w-lg">Behind every chisel strike lies a fierce dialogue and a psychological struggle. Rooted in her philosophy of the 'Butterfly Effect,' she believes human vulnerability can tame the cruelty of matter. Under her leadership, the symposium is not just a workshop; it is a psychological laboratory testing the sculptor's ability to leave their heartbeat inside the stone.</p>
          </div>
        </section>

        <section className="story-section min-h-[80vh] flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 px-6 md:px-20 max-w-7xl mx-auto py-20">
          <div className="image-wrapper relative w-full md:w-1/2 h-[50vh] lg:h-[70vh] rounded-sm overflow-hidden border border-white/5 bg-[#0a0a0a]">
            <img src={IMG_3} alt="Veins of Memory" className="parallax-img w-full h-full object-contain object-center p-4" />
          </div>
          <div className="text-content w-full md:w-1/2 flex flex-col justify-center">
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-8 tracking-wide leading-tight">VEINS OF<br/>MEMORY</h2>
            <p className="text-lg text-white/60 leading-relaxed font-light font-sans max-w-lg">A journey spanning from the depths of Egyptian 'Khayamiya' to contemporary galleries in Leipzig. Iman El-Bana does not see art as isolated fragments, but as a continuous woven tapestry. Here, every strike on the Galala limestone is a new thread woven into the memory of the earth, connecting ancestral heritage with a futuristic vision.</p>
          </div>
        </section>

        <section className="story-section min-h-[80vh] flex flex-col md:flex-row-reverse items-center justify-center gap-12 md:gap-24 px-6 md:px-20 max-w-7xl mx-auto py-20">
          <div className="image-wrapper relative w-full md:w-1/2 h-[50vh] lg:h-[70vh] rounded-sm overflow-hidden border border-white/5 bg-[#0a0a0a]">
            <img src={IMG_4} alt="Arena of Immortality" className="parallax-img w-full h-full object-contain object-center p-4" />
          </div>
          <div className="text-content w-full md:w-1/2 flex flex-col justify-center items-end text-end">
            <h2 className="font-serif text-3xl md:text-5xl text-white mb-8 tracking-wide leading-tight">ARENA OF<br/>IMMORTALITY</h2>
            <p className="text-lg text-white/60 leading-relaxed font-light font-sans max-w-lg">In the 3rd edition of the Symposium, we are not seeking mere aesthetic forms... we are seeking immortality. We have gathered the world's elite sculptors not to merely shape the stone, but to liberate the light trapped within its darkness. The battlefield is ready, and the matter awaits its masters.</p>
          </div>
        </section>
      </div>

      <footer className="w-full py-12 text-center border-t border-white/5 bg-black z-10 relative">
        <p className="font-sans text-xs text-white/20 tracking-widest uppercase">&copy; 2026 BUC Symposium.</p>
      </footer>
    </main>
  );
};

// --- 3. SMART SWITCHER ---
const PresidentProfile: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => setIsMobile(window.innerWidth < 768);
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return isMobile ? <MobilePresidentProfile /> : <DesktopPresidentProfile />;
};

export default PresidentProfile;
