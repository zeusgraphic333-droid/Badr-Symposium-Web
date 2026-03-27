import React, { useRef, useLayoutEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BadrGate: React.FC = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const topTextRef = useRef<HTMLParagraphElement>(null);
  const bottomContentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Section Fade-In
      gsap.fromTo(containerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "center center",
            scrub: 1
          }
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: "+=150%",
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      tl.to(titleRef.current, {
        scale: 5,
        opacity: 0,
        filter: "blur(20px)",
        transformOrigin: "center center",
        ease: "power2.inOut"
      }, 0);

      tl.to([topTextRef.current, bottomContentRef.current], {
        opacity: 0,
        y: -50,
        ease: "power2.inOut"
      }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] border-t border-white/5">
      {/* Video Background */}
      <div ref={videoRef} className="absolute inset-0 z-0 w-screen h-screen will-change-transform">
         <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-screen h-screen object-cover opacity-60 mix-blend-screen" 
            src="https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc@main/EchoesOfBadr-VIDEO-01.mp4" 
         />
         <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-[#0a0a0a]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center">
        <p ref={topTextRef} className="font-sans text-xs md:text-sm tracking-[0.5em] text-marble/60 uppercase font-bold mb-6">
          The First Strike
        </p>
        <h2 ref={titleRef} className="font-serif text-6xl md:text-8xl lg:text-[10rem] text-limestone font-bold leading-none mb-8 tracking-tighter drop-shadow-2xl will-change-[transform,filter] inline-block">
          BADR <span className="text-white/20">2016</span>
        </h2>
        
        <div ref={bottomContentRef} className="flex flex-col items-center">
            <p className="font-sans text-earth/70 text-sm md:text-lg leading-relaxed max-w-lg font-light mb-12">
              Before the monumental blocks of today, there was the raw beginning. Enter the vault to unearth the cinematic memory of the very first symposium.
            </p>
            
            <button 
              onClick={() => navigate('/archive')}
              className="group relative px-8 py-4 bg-transparent overflow-hidden border border-white/20 hover:border-marble transition-colors duration-500"
            >
              <div className="absolute inset-0 bg-marble w-0 group-hover:w-full transition-all duration-700 ease-out z-0"></div>
              <span className="relative z-10 font-sans text-xs tracking-[0.3em] text-white group-hover:text-black uppercase font-bold transition-colors duration-500">
                Unlock The Archive
              </span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default BadrGate;