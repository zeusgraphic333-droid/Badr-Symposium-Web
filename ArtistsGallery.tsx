// @ts-nocheck
import React, { useRef, useMemo, useState, useLayoutEffect, useEffect } from 'react';
import { useFrame, extend, useThree, Canvas } from '@react-three/fiber';
import { useTexture, shaderMaterial } from '@react-three/drei';
import { Vector2, ShaderMaterial, SRGBColorSpace } from 'three';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

// --- 1. RESTRUCTURED HIERARCHICAL DATA ---
export const galleryCategories = [
  {
    id: "commissariat",
    title: "THE COMMISSARIAT",
    subtitle: "SYMPOSIUM DIRECTION",
    artists: [
      { id: 1, name: "OMAR TOUSSOUN", country: "EGYPT", subtitle: "General Commissar | Monolithic Stone & Kinetic Space", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Omar%20Toussoun).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Omar%20Toussoun.png" },
      { id: 5, name: "AHMED HAFEZ", country: "EGYPT", subtitle: "Assistant Commissar | Expressive Anatomy", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Ahmed%20Hafez).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Ahmed%20Hafez.png" },
    ]
  },
  {
    id: "guests",
    title: "GUESTS OF HONOR",
    subtitle: "MASTERS OF THE CRAFT",
    artists: [
      { id: 3, name: "TAREK ELKOMY", country: "EGYPT", subtitle: "The Composer of Mass", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Tarek%20Elkomy).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Tarek%20Elkomy.png" },
      { id: 4, name: "SAID ABDOU SLEEM", country: "EGYPT", subtitle: "Pioneer of Bronze", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Said%20Abdou%20Sleem).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Said%20Abdou%20Sleem.png" },
      { id: 2, name: "ALI SALEM", country: "EGYPT-FRANCE", subtitle: "The Rebel of Curves", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Ali%20Salem).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Ali%20Salem.png" },
    ]
  },
  {
    id: "egyptian",
    title: "EGYPTIAN ARTISTS",
    subtitle: "THE LOCAL VANGUARD",
    artists: [
      { id: 7, name: "TAMER RAGAB", country: "EGYPT", subtitle: "Architect of Mythological Dimensions", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Tamer%20Ragab).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Tamer%20Ragab.png" },
      { id: 8, name: "SAMAR ELBASSAL", country: "EGYPT", subtitle: "Crafter of Delicate Composition", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Samar%20Elbassal).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Samar%20Elbassal.png" },
      { id: 13, name: "AHMED ABDELTAWAB", country: "EGYPT", subtitle: "Translator of Monoliths", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Ahmed%20Abdeltawab)%20(1).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Ahmed%20Abdeltawab.png" },
    ]
  },
  {
    id: "arab",
    title: "ARAB ARTISTS",
    subtitle: "VOICES FROM THE REGION",
    artists: [
      { id: 9, name: "MOHAMED BOUAZIZ", country: "TUNISIA", subtitle: "Sculptor of Mediterranean Memory", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Mohamed%20Bouaziz).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Mohamed%20Bouaziz.png" },
      { id: 11, name: "KHOLOUD AL-BUGAMI", country: "SAUDI ARABIA", subtitle: "The Voice of Heritage", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Kholoud%20Al-Bugami).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Kholoud%20Al-Bugami.png" },
      { id: 12, name: "KHALID ABDULLAH", country: "SUDAN", subtitle: "Explorer of Eastern Symbolism", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Khalid%20Abdullah).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Khalid%20Abdullah.png" },
    ]
  },
  {
    id: "international",
    title: "INTERNATIONAL ARTISTS",
    subtitle: "THE GLOBAL DIALOGUE",
    artists: [
      { id: 6, name: "YURIY MYSKO", country: "UKRAINE", subtitle: "Master of Architectural Balance", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Yuriy%20Mysko).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Yuriy%20Mysko.png" },
      { id: 10, name: "LYUDMYLA MYSKO", country: "UKRAINE", subtitle: "Poet of Dynamic Abstraction", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Lyudmyla%20Mysko).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Lyudmyla%20Mysko.png" },
      { id: 14, name: "CHRISTOPH TRAUB", country: "GERMANY", subtitle: "Engineer of Material Contrast", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Christoph%20Traub).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Christoph%20Traub.png" },
      { id: 15, name: "HOYOUNG IM", country: "SOUTH KOREA", subtitle: "Philosopher of Static Movement", image: "https://raw.githubusercontent.com/zeusgraphic333-droid/Artists-Section-Assets-/main/sculpture%20of%20(Hoyoung%20Im).webp", depthMap: "https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc-01@main/depth-map_Hoyoung%20Im.png" }
    ]
  }
];

// Flatten array for global index tracking
export const artistsData = galleryCategories.flatMap(cat => 
  cat.artists.map(artist => ({
    ...artist,
    categoryTitle: cat.title
  }))
);

// --- 2. MOBILE COMPONENT (UNCHANGED) ---
const MobileArtistsGallery: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="w-full bg-[#0a0a0a] pt-24 pb-20 px-6 min-h-[100dvh] relative z-30">
      <div className="mb-16 border-l-2 border-marble/30 pl-6">
        <p className="font-sans text-[10px] tracking-[0.4em] text-white/50 uppercase mb-4">The Corridor of Masters</p>
        <h2 className="font-serif text-5xl text-limestone font-bold leading-[0.9] mb-6">
          THE<br/><span className="text-white/20">INFINITE</span><br/>LINE
        </h2>
      </div>

      <div className="flex flex-col gap-20">
        {galleryCategories.map((category) => (
          <div key={category.id} className="flex flex-col">
            <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-md py-6 mb-8 border-b border-white/10 mobile-card-reveal opacity-0">
              <p className="font-sans text-[9px] tracking-[0.4em] text-marble/60 uppercase mb-2">{category.subtitle}</p>
              <h3 className="font-serif text-3xl text-limestone">{category.title}</h3>
            </div>
            <div className="flex flex-col gap-16">
              {category.artists.map((artist) => (
                <div key={artist.id} className="flex flex-col opacity-0 mobile-card-reveal" onClick={() => navigate(`/artist/${artist.id}`)}>
                  <div className="text-marble/40 font-sans text-xs tracking-widest mb-4 border-b border-white/5 pb-2 uppercase flex items-center justify-between">
                    <span>{artist.country}</span>
                  </div>
                  <div className="w-full aspect-square overflow-hidden mb-6 relative bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border border-white/5 rounded-sm flex items-center justify-center">
                    <img src={artist.image} alt={artist.name} loading="lazy" className="w-full h-full object-contain opacity-90 p-4" />
                  </div>
                  <h3 className="font-serif text-3xl md:text-4xl text-limestone uppercase leading-none mb-3 tracking-wide">{artist.name}</h3>
                  <p className="font-sans text-xs text-earth/50 leading-relaxed mb-6 tracking-wide">{artist.subtitle}</p>
                  <button className="self-start border border-white/20 hover:border-white/50 px-8 py-4 transition-colors duration-300 group">
                    <span className="font-sans text-[10px] tracking-[0.3em] text-limestone uppercase font-bold group-hover:text-white">[ Explore The Master ]</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- 3. DESKTOP WEBGL SHADERS ---
artistsData.forEach(a => { useTexture.preload(a.image); useTexture.preload(a.depthMap); });

const vertexShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const fragmentShader = `
  uniform sampler2D uImage; uniform sampler2D uDepthMap; uniform vec2 uMouse; uniform float uIntensity; uniform float uDissolve; uniform float uTime; uniform float uRGBShift; uniform float uVelocity; varying vec2 vUv;
  float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123); }
  float noise(vec2 st) { vec2 i = floor(st); vec2 f = fract(st); float a = random(i); float b = random(i + vec2(1.0, 0.0)); float c = random(i + vec2(0.0, 1.0)); float d = random(i + vec2(1.0, 1.0)); vec2 u = f * f * (3.0 - 2.0 * f); return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y; }
  void main() {
    float originalAlpha = texture2D(uImage, vUv).a; float depthValue = texture2D(uDepthMap, vUv).r; depthValue *= originalAlpha; 
    vec2 offset = uMouse * depthValue * uIntensity; vec2 displacedUV = vUv - offset; displacedUV.x -= (vUv.x - 0.5) * (uVelocity * 0.00005);
    if (displacedUV.x < 0.0 || displacedUV.x > 1.0 || displacedUV.y < 0.0 || displacedUV.y > 1.0) { discard; }
    float r = texture2D(uImage, displacedUV + vec2(uRGBShift, 0.0)).r; float g = texture2D(uImage, displacedUV).g; float b = texture2D(uImage, displacedUV - vec2(uRGBShift, 0.0)).b; vec4 color = vec4(r, g, b, texture2D(uImage, displacedUV).a);
    float dimFactor = clamp(1.0 - (abs(uVelocity) * 0.00015), 0.6, 1.0); color.rgb *= dimFactor;
    if (uDissolve > 0.0) { float noiseVal = noise(vUv * 60.0 + uTime * 0.5); if (noiseVal < uDissolve) discard; float edgeWidth = 0.06; if (noiseVal < uDissolve + edgeWidth) { color.rgb = mix(color.rgb, vec3(1.0, 0.85, 0.6), 0.6); color.a = 1.0; } }
    gl_FragColor = color;
  }
`;
const StonePortalMaterial = shaderMaterial({ uImage: null, uDepthMap: null, uMouse: new Vector2(0, 0), uIntensity: 0.015, uDissolve: 0.0, uTime: 0, uRGBShift: 0.0, uVelocity: 0.0 }, vertexShader, fragmentShader);
extend({ StonePortalMaterial });

const ArtistScene: React.FC<any> = ({ imgUrl, depthUrl, isExpanded, onDissolveComplete, globalScrollVelocity, wrapperRef }) => {
  const materialRef = useRef<ShaderMaterial>(null); const meshRef = useRef<THREE.Mesh>(null); const { viewport, size } = useThree();
  const [image, depth] = useTexture([imgUrl, depthUrl]);
  useMemo(() => { if (image) { try { if ('colorSpace' in image) (image as any).colorSpace = SRGBColorSpace; else if ('encoding' in image) (image as any).encoding = 3001; } catch (e) {} image.anisotropy = 16; } if (depth) depth.anisotropy = 16; }, [image, depth]);
  const targetMouse = useRef(new Vector2(0, 0)); const isHovered = useRef(false);
  useEffect(() => { const handleScroll = () => { targetMouse.current.set(0, 0); }; window.addEventListener('scroll', handleScroll, { passive: true }); return () => window.removeEventListener('scroll', handleScroll); }, []);
  useEffect(() => { if (isExpanded && materialRef.current) gsap.to(materialRef.current.uniforms.uDissolve, { value: 1.0, duration: 1.5, delay: 0.2, ease: "power2.inOut", onComplete: onDissolveComplete }); }, [isExpanded, onDissolveComplete]);
  const handlePointerMove = (e: any) => { isHovered.current = true; if (!e.uv) return; let x = (e.uv.x - 0.5) * 2.0; let y = (e.uv.y - 0.5) * 2.0; targetMouse.current.set(Math.max(-1.0, Math.min(1.0, x)), Math.max(-1.0, Math.min(1.0, y))); };
  const handlePointerLeave = () => { isHovered.current = false; targetMouse.current.set(0, 0); };
  useFrame((state) => {
    if (!materialRef.current || !meshRef.current || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    if (rect.right < 0 || rect.left > window.innerWidth) { meshRef.current.visible = false; return; } else { meshRef.current.visible = true; }
    const wrapperHeightInThree = (rect.height / size.height) * viewport.height; const meshHeight = wrapperHeightInThree * 0.75; const meshWidth = meshHeight * (image.image ? (image.image as HTMLImageElement).width / (image.image as HTMLImageElement).height : 0.8);
    meshRef.current.position.set(((rect.left + rect.width / 2) / size.width) * viewport.width - viewport.width / 2, -(((rect.top + rect.height / 2) / size.height) * viewport.height - viewport.height / 2), 0);
    meshRef.current.scale.set(meshWidth, meshHeight, 1);
    materialRef.current.uniforms.uMouse.value.lerp(targetMouse.current, 0.025); materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    materialRef.current.uniforms.uRGBShift.value = gsap.utils.interpolate(materialRef.current.uniforms.uRGBShift.value, isHovered.current ? 0.015 : 0.0, 0.1);
    materialRef.current.uniforms.uVelocity.value = THREE.MathUtils.lerp(materialRef.current.uniforms.uVelocity.value, Math.abs(globalScrollVelocity.current), 0.1);
  });
  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1, 64, 64), []);
  useEffect(() => { return () => { geometry.dispose(); if (materialRef.current) materialRef.current.dispose(); }; }, [geometry]);
  return (<mesh ref={meshRef} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} geometry={geometry}>{/* @ts-ignore */}<stonePortalMaterial ref={materialRef} uImage={image} uDepthMap={depth} uIntensity={0.015} uRGBShift={0.0} uVelocity={0.0} transparent={true} /></mesh>);
};

const ArtistCard: React.FC<any> = ({ artist, expandedId, setExpandedId, wrapperRef, isDissolving, setIsDissolving }) => {
  const navigate = useNavigate(); const { ref: inViewRef } = useInView({ threshold: 0, rootMargin: "2500px 0px", triggerOnce: false });
  const cardRef = useRef<HTMLDivElement>(null); const setRef = (node: HTMLDivElement) => { cardRef.current = node; inViewRef(node); };
  const blackOverlayRef = useRef<HTMLDivElement>(null); const uiRef = useRef<HTMLDivElement>(null); const isExpanded = expandedId === artist.id;
  
  const handleExpand = (e?: React.MouseEvent) => {
    if (e) { e.preventDefault(); e.stopPropagation(); } if (expandedId !== null) return; setExpandedId(artist.id); document.body.style.overflow = 'hidden';
    const tl = gsap.timeline({ onComplete: () => { document.body.style.overflow = 'auto'; navigate(`/artist/${artist.id}`); } });
    setIsDissolving(true); tl.to(uiRef.current, { opacity: 0, duration: 0.5, ease: "power2.out" }, 0); tl.to(blackOverlayRef.current, { opacity: 1, duration: 1.5, ease: "power2.inOut" }, 0.5); 
  };
  
  return (
    <div ref={setRef} className="artist-card relative flex-shrink-0 flex flex-col items-center justify-center w-[90vw] md:w-[45vw] lg:w-[30vw] h-screen border-e border-white/5 transition-colors duration-500 will-change-transform" style={{ opacity: expandedId !== null && !isExpanded ? 0.2 : 1, pointerEvents: expandedId !== null && !isExpanded ? 'none' : 'auto' }}>
      <div ref={blackOverlayRef} className="fixed inset-0 z-[9999] bg-black opacity-0 pointer-events-none" />
      
      {/* Reduced canvas wrapper height from 60% to 55% to pull UI up */}
      <div ref={wrapperRef} className="canvas-wrapper relative w-full h-[55%] cursor-pointer origin-center z-10" onClick={handleExpand}></div>
      
      {/* Adjusted top margin and spacing to bring the button up gracefully */}
      <div ref={uiRef} className="mt-4 text-center px-6 transition-opacity duration-500 flex flex-col items-center w-full">
        
        {/* Shrunk the label text and padding for elegance */}
        <div className="flex justify-center mb-3">
          <span className="font-sans text-[8px] md:text-[9px] tracking-[0.3em] text-marble/60 uppercase border border-white/10 px-3 py-1 bg-white/5 rounded-sm">
            {artist.categoryTitle}
          </span>
        </div>
        
        <h3 className="font-serif text-3xl md:text-4xl text-limestone uppercase leading-none mb-2">{artist.name}</h3>
        <p className="font-sans text-[10px] md:text-xs text-marble/60 tracking-[0.2em] mb-3 uppercase">{artist.country}</p>
        
        {/* Reduced bottom margin to mb-6 */}
        <p className="font-sans text-[10px] md:text-xs text-earth/50 leading-relaxed max-w-sm mx-auto mb-6 min-h-[2.5rem] px-4">{artist.subtitle}</p>
        
        {/* The button is now safely above the screen edge */}
        <button onClick={(e) => { handleExpand(e); }} className="group relative inline-block px-6 py-3 border border-white/20 hover:border-white/40 transition-colors">
          <span className="font-sans text-[9px] tracking-[0.3em] text-limestone uppercase font-bold group-hover:text-white transition-colors">[ Explore The Master ]</span>
        </button>
      </div>
    </div>
  );
};

const DesktopArtistsGallery: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null); const trackRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null); const [dissolvingId, setDissolvingId] = useState<number | null>(null);
  const globalScrollVelocity = useRef(0); 
  
  const wrapperRefs = useRef(artistsData.map(() => React.createRef<HTMLDivElement>()));

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (expandedId !== null || !trackRef.current) return;
      gsap.to(trackRef.current, { x: () => -(trackRef.current.scrollWidth - window.innerWidth), ease: "none", scrollTrigger: { trigger: containerRef.current, pin: true, scrub: 1, start: "top top", end: () => `+=${trackRef.current.scrollWidth - window.innerWidth}`, invalidateOnRefresh: true, onUpdate: (self) => { globalScrollVelocity.current = self.getVelocity(); gsap.to('.canvas-wrapper', { x: self.getVelocity() * 0.02, duration: 0.5, ease: "power2.out", overwrite: 'auto' }); } } });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, containerRef);
    return () => ctx.revert();
  }, [expandedId]); 

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden hidden md:block">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas dpr={[1, 1.5]} gl={{ powerPreference: "high-performance", alpha: true }} camera={{ position: [0, 0, 5], fov: 50 }}>
          <React.Suspense fallback={null}>
            {artistsData.map((artist, index) => <ArtistScene key={artist.id} imgUrl={artist.image} depthUrl={artist.depthMap} isExpanded={dissolvingId === artist.id} onDissolveComplete={() => { }} globalScrollVelocity={globalScrollVelocity} wrapperRef={wrapperRefs.current[index]} />)}
          </React.Suspense>
        </Canvas>
      </div>
      
      <div className="absolute top-10 start-10 z-20 pointer-events-none mix-blend-difference">
         <p className="font-sans text-xs tracking-[0.4em] text-white/50 uppercase">The Corridor of Masters</p>
      </div>
      
      <div ref={trackRef} className="flex h-full w-[fit-content] items-center ps-[5vw] pe-[20vw]">
        
        {/* Main Intro Block */}
        <div className="flex-shrink-0 w-[40vw] flex flex-col justify-center px-12 border-s border-e border-white/10 me-12 h-[60%]">
          <h2 className="font-serif text-8xl text-limestone font-bold leading-[0.85] mb-8">THE<br/><span className="text-white/20">INFINITE</span><br/>LINE</h2>
          <p className="font-sans text-sm text-earth/50 max-w-xs leading-relaxed">Scroll to traverse the monumental legacy of 15 world-renowned sculptors.</p>
        </div>
        
        {/* Stable, Flat Mapping with internal Labels */}
        {artistsData.map((artist, index) => (
          <ArtistCard 
            key={artist.id} 
            artist={artist} 
            expandedId={expandedId} 
            setExpandedId={setExpandedId} 
            globalScrollVelocity={globalScrollVelocity} 
            wrapperRef={wrapperRefs.current[index]} 
            isDissolving={dissolvingId === artist.id} 
            setIsDissolving={(val: boolean) => setDissolvingId(val ? artist.id : null)} 
          />
        ))}
      </div>
    </section>
  );
};

// --- 4. THE SMART SWITCHER ---
const ArtistsGallery: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);

  useLayoutEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useLayoutEffect(() => {
    if (isMobile) {
      const ctx = gsap.context(() => {
        gsap.to('.mobile-card-reveal', {
          y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: '.mobile-card-reveal', start: 'top 85%' }
        });
      });
      return () => ctx.revert();
    }
  }, [isMobile]);

  return isMobile ? <MobileArtistsGallery /> : <DesktopArtistsGallery />;
};

export default ArtistsGallery;
