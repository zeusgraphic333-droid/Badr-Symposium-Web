import React, { useRef, useLayoutEffect, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

// --- HELPER: Cinematic Media Item ---
interface CinematicMediaProps {
  type: 'image' | 'video';
  src: string;
  alt?: string;
  isMobile?: boolean;
}

const CinematicMedia: React.FC<CinematicMediaProps> = ({ type, src, alt = "Archive Media", isMobile = false }) => {
  const mediaRef = useRef<HTMLVideoElement | HTMLImageElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (type === 'video' && mediaRef.current) {
          const vid = mediaRef.current as HTMLVideoElement;
          if (entry.isIntersecting) { vid.play().catch(() => {}); } else { vid.pause(); }
        }
      },
      { threshold: 0.1 }
    );
    if (mediaRef.current) observer.observe(mediaRef.current);
    return () => observer.disconnect();
  }, [type]);

  if (isMobile) {
    return (
      <div className="relative w-full aspect-square overflow-hidden bg-[#111] border border-white/5 rounded-sm">
        {type === 'image' ? (
          <img ref={mediaRef as React.RefObject<HTMLImageElement>} src={src} alt={alt} loading="lazy" className="w-full h-full object-cover grayscale opacity-80" decoding="async" />
        ) : (
          <video ref={mediaRef as React.RefObject<HTMLVideoElement>} src={src} muted loop playsInline webkit-playsinline="true" preload="none" className="w-full h-full object-cover grayscale opacity-80" />
        )}
      </div>
    );
  }

  return (
    <div className="relative flex-shrink-0 h-[50vh] md:h-[70vh] w-auto overflow-hidden group border border-white/5 bg-black/50">
      {type === 'image' ? (
        <img ref={mediaRef as React.RefObject<HTMLImageElement>} src={src} alt={alt} className="h-full w-auto object-contain grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105 block" decoding="async" />
      ) : (
        <video ref={mediaRef as React.RefObject<HTMLVideoElement>} src={src} muted loop playsInline webkit-playsinline="true" preload="none" className="h-full w-auto object-contain grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105 block" />
      )}
    </div>
  );
};

// --- DATA ---
const timelineData = [
  { id: 1, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-01.jpg' },
  { id: 2, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-02.jpg' },
  { id: 3, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-03.jpg' },
  { id: 4, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-04.jpg' },
  { id: 5, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-05.jpg' },
  { id: 6, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-06.jpg' },
  { id: 7, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-07.jpg' },
  { id: 8, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-08.jpg' },
  { id: 9, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-09.jpg' },
  { id: 10, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-010.jpg' },
  { id: 11, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-011.jpg' },
  { id: 12, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-012.jpg' },
  { id: 13, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-013.jpg' },
  { id: 14, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-014.jpg' },
  { id: 15, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-015.jpg' },
  { id: 16, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-016.jpg' },
  { id: 17, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-017.jpg' },
  { id: 18, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-018.jpg' },
  { id: 19, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-019.jpg' },
  { id: 20, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-020.jpeg' },
  { id: 21, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-021.jpg' },
  { id: 22, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-022.jpg' },
  { id: 24, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-024.jpg' },
  { id: 25, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-025.jpg' },
  { id: 26, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-026.jpg' },
  { id: 27, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-027.jpg' },
  { id: 28, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-028.jpg' },
  { id: 29, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-029.jpg' },
  { id: 30, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-030.jpg' },
  { id: 31, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-031.jpg' },
  { id: 32, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-032.jpg' },
  { id: 33, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-033.jpg' },
  { id: 34, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-034.jpg' },
  { id: 35, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-035.jpeg' },
  { id: 36, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-036.jpg' },
  { id: 37, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-037.jpg' },
  { id: 38, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-038.jpg' },
  { id: 39, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-039.jpg' },
  { id: 41, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-041.jpg' },
  { id: 42, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-042.jpg' },
  { id: 43, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-043.jpg' },
  { id: 44, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-044.jpg' },
  { id: 45, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-045.jpg' },
  { id: 46, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-046.jpg' },
  { id: 47, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-047.jpg' },
  { id: 48, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-048.jpg' },
  { id: 49, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-049.jpg' },
  { id: 50, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-050.jpg' },
  { id: 51, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-051.jpg' },
  { id: 52, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-052.jpg' },
  { id: 53, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-053.jpg' },
  { id: 54, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-054.jpg' },
  { id: 55, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-055.jpg' },
  { id: 56, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-056.jpg' },
  { id: 57, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-057.jpg' },
  { id: 58, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-058.jpg' },
  { id: 59, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-059.jpg' },
  { id: 60, type: 'image' as const, src: 'https://cdn.jsdelivr.net/gh/khalid679018-art/EchoesOfBadr@main/BUC%20ARCHIVE-060.jpg' },
];

// --- 2. MOBILE COMPONENT (VERTICAL GRID) ---
const MobileEchoesOfBadr: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  useLayoutEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <section className="relative w-full min-h-screen bg-[#0a0a0a] pb-24">
      <button onClick={onClose} className="fixed top-6 end-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 border border-white/10 text-white backdrop-blur-md">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>

      {/* Mobile Hero Header - CRITICAL VIDEO FIX: Added bg-black and webkit attributes */}
      <div className="relative w-full h-[60vh] flex flex-col items-center justify-center overflow-hidden mb-12 border-b border-white/10 bg-black">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          /* @ts-ignore */
          webkit-playsinline="true"
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-screen z-0" 
          src="https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc@main/EchoesOfBadr-VIDEO-01.mp4" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-transparent z-10 pointer-events-none"></div>
        <div className="relative z-20 text-center px-6">
          <p className="font-sans text-[10px] tracking-[0.5em] text-marble/60 uppercase font-bold mb-4">The First Strike</p>
          <h2 className="font-serif text-5xl text-limestone font-bold leading-none mb-6 tracking-tighter">BADR <span className="text-white/20">2016</span></h2>
          <p className="font-sans text-earth/70 text-xs leading-relaxed max-w-sm mx-auto">Before the monumental blocks of today, there was the raw beginning. Unearth the cinematic memory of the very first symposium.</p>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {timelineData.map((media) => (
            <CinematicMedia key={media.id} type={media.type} src={media.src} alt={\`Archive \${media.id}\`} isMobile={true} />
          ))}
        </div>
      </div>
      
      {/* Outro */}
      <div className="w-full flex flex-col items-center justify-center text-center mt-20 opacity-50">
        <div className="h-20 w-[1px] bg-gradient-to-b from-transparent via-white/30 to-transparent mb-6"></div>
        <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-white/70">The Legacy Endures</p>
      </div>
    </section>
  );
};

// --- 3. DESKTOP COMPONENT (HORIZONTAL SCROLL) ---
const DesktopEchoesOfBadr: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: { trigger: containerRef.current, pin: true, scrub: 1, start: "top top", end: () => \`+=\${track.scrollWidth - window.innerWidth}\`, invalidateOnRefresh: true }
      });
      let timeoutId: any;
      const resizeObserver = new ResizeObserver(() => { clearTimeout(timeoutId); timeoutId = setTimeout(() => { ScrollTrigger.refresh(); }, 250); });
      resizeObserver.observe(track);
      return () => { resizeObserver.disconnect(); clearTimeout(timeoutId); };
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-[#0a0a0a] overflow-hidden hidden md:block">
      <button onClick={onClose} className="fixed top-8 end-8 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-500 backdrop-blur-md">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      <div ref={trackRef} className="relative flex h-full items-center w-max z-10">
        {/* Video Hero Block - Added bg-black for mix-blend safety */}
        <div className="relative w-screen h-screen flex-shrink-0 flex items-center justify-center overflow-hidden bg-black">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            /* @ts-ignore */
            webkit-playsinline="true"
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen z-0" 
            src="https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc@main/EchoesOfBadr-VIDEO-01.mp4" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-[#0a0a0a] z-10 pointer-events-none"></div>
          <div className="relative z-20 text-center px-6 flex flex-col items-center">
            <p className="font-sans text-sm tracking-[0.5em] text-marble/60 uppercase font-bold mb-6">The First Strike</p>
            <h2 className="font-serif text-8xl lg:text-[10rem] text-limestone font-bold leading-none mb-6 tracking-tighter">BADR <span className="text-white/20">2016</span></h2>
            <div className="h-[1px] w-24 bg-marble/30 mb-8"></div>
            <p className="font-sans text-earth/70 text-lg leading-relaxed max-w-lg font-light">Before the monumental blocks of today, there was the raw beginning. Scroll horizontally to unearth the cinematic memory of the very first symposium.</p>
          </div>
        </div>
        <div className="flex flex-shrink-0 h-full items-center gap-16 px-24 w-max">
          {timelineData.map((media) => <CinematicMedia key={media.id} type={media.type} src={media.src} alt={\`Archive \${media.id}\`} />)}
        </div>
        <div className="flex-shrink-0 w-[30vw] flex flex-col items-center justify-center text-center pe-[10vw] opacity-50">
          <div className="h-32 w-[1px] bg-gradient-to-b from-transparent via-white/30 to-transparent mb-8"></div>
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-white/70">The Legacy Endures</p>
        </div>
      </div>
    </section>
  );
};

// --- 4. SMART SWITCHER ---
const EchoesOfBadr: React.FC = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkDevice = () => setIsMobile(window.innerWidth < 768);
    checkDevice(); window.addEventListener('resize', checkDevice); return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return isMobile ? <MobileEchoesOfBadr onClose={() => navigate('/')} /> : <DesktopEchoesOfBadr onClose={() => navigate('/')} />;
};

export default EchoesOfBadr;
