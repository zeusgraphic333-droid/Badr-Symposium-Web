import React, { useRef, useLayoutEffect, useMemo, useState, useEffect } from 'react';
import { useFrame, Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'react-intersection-observer';

gsap.registerPlugin(ScrollTrigger);

// --- 1. WEBGL COMPONENTS (DESKTOP ONLY) ---
const Terrain: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { positions, colors } = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(40, 40, 32, 32);
    const count = geometry.attributes.position.count;
    const positions = geometry.attributes.position.array as Float32Array;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const x = positions[i * 3]; const y = positions[i * 3 + 1];
        const dist = Math.sqrt(x * x + y * y);
        let z = (Math.random() - 0.5) * 4.0; 
        if (dist < 4) z *= dist / 4;
        positions[i * 3 + 2] = z;
        colors[i * 3] = 0.1 + (z + 1) * 0.1; colors[i * 3 + 1] = 0.1 + (z + 1) * 0.05; colors[i * 3 + 2] = 0.1; 
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.z += 0.001;
    const time = state.clock.getElapsedTime();
    meshRef.current.position.z = Math.sin(time * 0.2) * 0.2;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[40, 40, 32, 32]}>
        <bufferAttribute attach="attributes-position" array={positions} count={positions.length / 3} itemSize={3} />
        <bufferAttribute attach="attributes-color" array={colors} count={colors.length / 3} itemSize={3} />
      </planeGeometry>
      <meshStandardMaterial vertexColors wireframe wireframeLinewidth={1.5} roughness={0.8} metalness={0.5} color="#fbbf24" emissive="#d97706" emissiveIntensity={0.4} transparent={true} opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  );
};

const Beacon: React.FC = () => (
  <group position={[0, 0, 0]}><pointLight position={[0, 1, 0]} color="#f59e0b" intensity={15} distance={20} decay={2} /></group>
);

const Scene: React.FC = () => (
  <>
    <PerspectiveCamera makeDefault position={[0, 6, 12]} fov={40} />
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} maxPolarAngle={Math.PI / 2 - 0.1} minPolarAngle={Math.PI / 4} />
    <fog attach="fog" args={['#0a0a0a', 5, 25]} />
    <ambientLight intensity={0.1} />
    <spotLight position={[15, 15, 5]} angle={0.3} penumbra={1} intensity={2} color="#fbbf24" distance={50} />
    <spotLight position={[-15, 10, -5]} angle={0.4} penumbra={1} intensity={1} color="#d97706" distance={50} />
    <spotLight position={[0, 10, -15]} angle={0.5} penumbra={1} intensity={2} color="#3b82f6" distance={40} />
    <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}><Terrain /></Float>
    <Sparkles count={400} scale={30} size={2} speed={0.4} opacity={0.4} color="#fbbf24" />
    <Beacon />
  </>
);

// --- 2. MOBILE CSS 3D GRID FALLBACK (SOULFUL UPGRADE) ---
const MobileCSSGrid: React.FC = () => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Grid flow
      gsap.to('.css-grid-bg', { backgroundPosition: '50px 50px', duration: 2.5, repeat: -1, ease: 'none' });
      
      // Radar Scanline Effect
      gsap.to('.radar-scan', { y: '150vh', duration: 3.5, repeat: -1, ease: 'none' });

      // Floating Sparkles (Embers)
      gsap.utils.toArray('.mobile-sparkle').forEach((sparkle: any) => {
        gsap.fromTo(sparkle, 
          { y: '100vh', x: 'random(-50, 50)', opacity: 0 },
          { 
            y: '-20vh', 
            x: 'random(-100, 100)', 
            opacity: 'random(0.3, 0.8)', 
            duration: 'random(3, 7)', 
            repeat: -1, 
            ease: 'sine.inOut',
            delay: 'random(0, 5)' 
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050505] flex items-center justify-center perspective-[1000px] z-0">
      
      {/* Deep Space / Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-screen pointer-events-none"></div>
      
      {/* Blue Rim Light (matches Desktop WebGL) */}
      <div className="absolute top-[-10%] right-[-20%] w-[80vw] h-[80vw] bg-[radial-gradient(circle,_rgba(59,130,246,0.15)_0%,_transparent_60%)] mix-blend-screen pointer-events-none"></div>

      {/* Central Massive Amber Beacon */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[100vh] bg-[radial-gradient(ellipse_at_center,_rgba(245,158,11,0.2)_0%,_transparent_70%)] animate-pulse pointer-events-none" style={{ animationDuration: '4s' }}></div>

      {/* Floating Embers / Sparkles */}
      {[...Array(20)].map((_, i) => (
         <div key={i} className="mobile-sparkle absolute bottom-0 w-1 h-1 bg-amber-400 rounded-full blur-[1px] shadow-[0_0_8px_rgba(245,158,11,1)]" style={{ left: `${Math.random() * 100}%` }}></div>
      ))}
      
      {/* 3D Wireframe Terrain */}
      <div className="absolute bottom-[-10%] left-[-50%] w-[200%] h-[120%] rotate-x-[75deg] origin-bottom z-0">
        <div className="css-grid-bg absolute inset-0" 
             style={{ 
               backgroundImage: 'linear-gradient(rgba(245,158,11,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.4) 1px, transparent 1px)', 
               backgroundSize: '50px 50px' 
             }}>
        </div>
        
        {/* Sweeping Radar Scanline */}
        <div className="radar-scan absolute top-[-50vh] left-0 w-full h-[30vh] bg-gradient-to-b from-transparent via-amber-500/20 to-amber-500/60 blur-[5px]"></div>

        {/* Fade horizon smoothly into the black void */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#050505]/95 to-[#050505]"></div>
      </div>
    </div>
  );
};

// --- 3. MAIN SMART SWITCHER COMPONENT ---
const LocationCoordinates: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);
  const titleBlockRef = useRef<HTMLDivElement>(null);
  const bottomBlockRef = useRef<HTMLDivElement>(null);
  const addressBlockRef = useRef<HTMLDivElement>(null);
  
  const { ref: inViewRef, inView } = useInView({ threshold: 0, rootMargin: "2500px 0px" });

  useEffect(() => {
    const checkDevice = () => setIsMobile(window.innerWidth < 768);
    checkDevice(); window.addEventListener('resize', checkDevice); return () => window.removeEventListener('resize', checkDevice);
  }, []);

  const setRefs = (node: HTMLElement | null) => {
    // @ts-ignore
    containerRef.current = node; inViewRef(node);
  };
  
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(containerRef.current, { opacity: 0 }, { opacity: 1, ease: "power2.inOut", scrollTrigger: { trigger: containerRef.current, start: "top bottom", end: "center center", scrub: 1 } });

      const tl = gsap.timeline({ scrollTrigger: { trigger: containerRef.current, pin: true, scrub: 1, start: "top top", end: "+=150%" } });

      // Adaptive Animation: Mobile drops the heavy blur filter
      const blurEffect = isMobile ? 'blur(0px)' : 'blur(10px)';
      const scaleEffect = isMobile ? 1.2 : 2.5;

      tl.to(canvasWrapperRef.current, { scale: scaleEffect, opacity: 0, ease: 'power2.in', duration: 1 }, 0)
        .to(titleBlockRef.current, { y: -100, opacity: 0, filter: blurEffect, ease: 'power2.in', duration: 0.8 }, 0)
        .to(addressBlockRef.current, { y: 100, opacity: 0, filter: blurEffect, ease: 'power2.in', duration: 0.8 }, 0)
        .to(bottomBlockRef.current, { y: 100, opacity: 0, filter: blurEffect, ease: 'power2.in', duration: 0.8 }, 0);

      if (!isMobile && buttonRef.current) {
        xTo.current = gsap.quickTo(buttonRef.current, "x", { duration: 0.4, ease: "power3" });
        yTo.current = gsap.quickTo(buttonRef.current, "y", { duration: 0.4, ease: "power3" });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile || !buttonRef.current || !xTo.current || !yTo.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = clientX - (left + width / 2); const y = clientY - (top + height / 2);
    xTo.current(x * 0.5); yTo.current(y * 0.5);
  };

  const handleMouseLeave = () => { if (!isMobile && xTo.current && yTo.current) { xTo.current(0); yTo.current(0); } };

  return (
    <section ref={setRefs} className="relative w-full h-[100dvh] bg-[#0a0a0a] overflow-hidden flex flex-col items-center justify-center border-t border-white/5">
      
      {/* 1. BACKGROUND RENDERER */}
      <div ref={canvasWrapperRef} className="absolute inset-0 z-0">
        {isMobile ? (
          <MobileCSSGrid />
        ) : (
          <Canvas className="w-full h-full" dpr={[1, 1.5]} gl={{ powerPreference: "high-performance", alpha: false }}>
            <color attach="background" args={['#0a0a0a']} />
            {inView && <Scene />}
          </Canvas>
        )}
      </div>

      {/* 2. Main HUD Wrapper */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-between py-[12vh] md:py-[15vh] pointer-events-none px-6">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6)_0%,transparent_70%)] pointer-events-none"></div>
        
        {/* Top Section: Title & Subtitle */}
        <div ref={titleBlockRef} className="relative z-10 flex flex-col items-center mt-4">
           <p className="font-sans text-[9px] md:text-xs tracking-[0.6em] text-amber-500 uppercase font-bold mb-4 drop-shadow-lg">Symposium Location</p>
           <h3 className="font-serif text-4xl sm:text-5xl md:text-7xl text-limestone tracking-[0.15em] md:tracking-[0.3em] uppercase text-center drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] leading-tight">
             CapitalMed<br/>Medical City
           </h3>
        </div>
        
        {/* Middle Section: Address */}
        <div ref={addressBlockRef} className="relative z-10 flex flex-col items-center mt-10 md:mt-0">
            <div className="h-[1px] w-12 md:w-32 bg-amber-500/40 mb-4"></div>
            <p className="font-mono text-[9px] sm:text-[10px] md:text-xs tracking-[0.1em] md:tracking-[0.2em] text-amber-400/90 uppercase bg-black/60 backdrop-blur-md px-4 md:px-8 py-3 md:py-4 border border-amber-500/30 rounded-sm text-center shadow-[0_0_20px_rgba(0,0,0,0.8)]" dir="ltr">
              4Q53+88, Badr, Cairo Governorate
            </p>
            <div className="h-[1px] w-12 md:w-32 bg-amber-500/40 mt-4"></div>
        </div>
        
        {/* Bottom Section: Button */}
        <div ref={bottomBlockRef} className="relative z-10 pointer-events-auto mb-4 flex justify-center items-center mt-10 md:mt-0">
            <div className="absolute w-[110%] h-[130%] rounded-full border border-amber-500/30 animate-ping opacity-40 pointer-events-none"></div>
            <button
              ref={buttonRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={() => window.open('https://maps.app.goo.gl/Bw6DkS4c3v5v4E2a7', '_blank')}
              className="group relative px-8 py-5 md:px-14 md:py-6 bg-black/80 backdrop-blur-md border border-amber-500/40 rounded-full overflow-hidden transition-all duration-500 hover:border-amber-400 hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] shadow-[0_0_15px_rgba(245,158,11,0.2)] active:scale-95"
            >
               <div className="absolute inset-0 bg-amber-900/40 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-start ease-out"></div>
               <span className="relative z-10 font-sans text-[10px] md:text-sm tracking-[0.25em] md:tracking-[0.4em] text-amber-50 group-hover:text-amber-200 transition-colors uppercase font-bold flex items-center gap-3 whitespace-nowrap">
                  <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.8)]"></span>
                  Open Satellite Link
               </span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default LocationCoordinates;
