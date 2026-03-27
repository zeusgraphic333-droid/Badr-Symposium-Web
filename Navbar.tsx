import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const button = buttonRef.current;
    const text = textRef.current;
    if (!button || !text) return;

    const xTo = gsap.quickTo(button, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(button, "y", { duration: 0.4, ease: "power3" });
    const textXTo = gsap.quickTo(text, "x", { duration: 0.4, ease: "power3" });
    const textYTo = gsap.quickTo(text, "y", { duration: 0.4, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { height, width, left, top } = button.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);

      xTo(x * 0.4);
      yTo(y * 0.4);
      textXTo(x * 0.2);
      textYTo(y * 0.2);
    };

    const handleMouseLeave = () => {
      xTo(0); yTo(0); textXTo(0); textYTo(0);
    };

    button.addEventListener("mousemove", handleMouseMove);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mousemove", handleMouseMove);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const links = linksRef.current?.children;
    const infoBlocks = infoRef.current?.children;
    
    if (!overlay || !links || !infoBlocks) return;

    if (isOpen) {
      gsap.to(overlay, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power4.inOut', force3D: true });
      gsap.fromTo(links, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power4.out', delay: 0.4, force3D: true });
      gsap.fromTo(infoBlocks, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power4.out', delay: 0.6, force3D: true });
    } else {
      gsap.to(overlay, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'power4.inOut', force3D: true });
    }
  }, [isOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string, path: string) => {
    e.preventDefault();
    setIsOpen(false);
    setTimeout(() => {
      if (path !== location.pathname) {
        navigate(path);
        if (hash && path === '/') {
          setTimeout(() => {
            const element = document.querySelector(hash);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      } else if (hash) {
        const element = document.querySelector(hash);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 800);
  };

  const menuItems = [
    { number: '01', title: 'The Living Stone', hash: '#living-stone', path: '/' },
    { number: '02', title: 'The President', hash: '#president', path: '/' },
    { number: '03', title: 'The Infinite Line', hash: '#artists-gallery', path: '/' },
    { number: '04', title: 'The Archive', hash: '', path: '/archive' },
    { number: '05', title: 'Location', hash: '#location', path: '/' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[9999] p-6 md:p-10 flex justify-end items-center pointer-events-none">
        <button ref={buttonRef} onClick={() => setIsOpen(!isOpen)} className="pointer-events-auto relative flex items-center justify-center px-6 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 hover:bg-white transition-colors duration-300 group">
          <span ref={textRef} className="font-sans text-xs tracking-widest font-bold text-white group-hover:text-black transition-colors duration-300">
            {isOpen ? 'CLOSE' : 'MENU'}
          </span>
        </button>
      </header>

      <div ref={overlayRef} className="fixed inset-0 bg-[#050505] z-[9998] flex flex-col justify-center px-8 md:px-16 lg:px-24" style={{ clipPath: 'inset(0% 0% 100% 0%)' }}>
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <nav ref={linksRef} className="lg:col-span-8 flex flex-col gap-6 md:gap-10">
            {menuItems.map((item, index) => (
              <div key={index} className="overflow-hidden">
                <a href={`${item.path}${item.hash}`} onClick={(e) => handleLinkClick(e, item.hash, item.path)} className="group flex items-baseline font-serif text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-none tracking-tight text-white uppercase transition-all duration-500 hover:text-[#E6D5B8] hover:translate-x-4">
                  <span className="font-sans text-lg md:text-2xl text-white/20 me-6 md:me-10 group-hover:text-[#E6D5B8]/50 transition-colors duration-500">{item.number}</span>
                  {item.title}
                </a>
              </div>
            ))}
          </nav>

          <div ref={infoRef} className="lg:col-span-4 flex flex-col gap-8 pb-4 lg:pb-12">
            <div className="overflow-hidden"><div className="border-t border-white/20 pt-4"><p className="font-sans text-xs tracking-[0.2em] text-white/50 uppercase mb-1">Date</p><p className="font-sans text-sm tracking-widest text-white uppercase">OCT 2026</p></div></div>
            <div className="overflow-hidden"><div className="border-t border-white/20 pt-4"><p className="font-sans text-xs tracking-[0.2em] text-white/50 uppercase mb-1">Location</p><p className="font-sans text-sm tracking-widest text-white uppercase">CAPITALMID</p></div></div>
            <div className="overflow-hidden"><div className="border-t border-white/20 pt-4"><p className="font-sans text-xs tracking-[0.2em] text-white/50 uppercase mb-1">Email</p><a href="mailto:INFO@BUC.EDU.EG" className="font-sans text-sm tracking-widest text-white uppercase hover:text-[#E6D5B8] transition-colors duration-300">INFO@BUC.EDU.EG</a></div></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
