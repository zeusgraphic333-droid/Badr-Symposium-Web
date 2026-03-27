import React, { useRef, useLayoutEffect, useState, useEffect, useMemo } from 'react';
import { useFrame, useThree, Canvas } from '@react-three/fiber';
import { useTexture, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'react-intersection-observer';

gsap.registerPlugin(ScrollTrigger);

interface VideoHeroProps {
  autoPlayMusic?: boolean;
}

// --- 1. DESKTOP WEBGL SHADER ---
const desktopVertexShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const desktopFragmentShader = `
  uniform sampler2D uImage; uniform float uTime; uniform vec2 uMouse; uniform vec2 uResolution; uniform vec2 uImageRes; varying vec2 vUv;
  float random(vec2 st) { return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123); }
  float noise(vec2 st) { vec2 i = floor(st); vec2 f = fract(st); float a = random(i); float b = random(i + vec2(1.0, 0.0)); float c = random(i + vec2(0.0, 1.0)); float d = random(i + vec2(1.0, 1.0)); vec2 u = f * f * (3.0 - 2.0 * f); return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y; }
  float fbm(vec2 p) { float value = 0.0; float amplitude = 0.5; for (int i = 0; i < 5; i++) { value += amplitude * noise(p); p *= 2.0; amplitude *= 0.5; } return value; }
  void main() {
    float rs = uResolution.x / uResolution.y; float ri = uImageRes.x / uImageRes.y;
    vec2 newRes = rs < ri ? vec2(uImageRes.x * uResolution.y / uImageRes.y, uResolution.y) : vec2(uResolution.x, uImageRes.y * uResolution.x / uImageRes.x);
    vec2 offset = (rs < ri ? vec2((newRes.x - uResolution.x) / 2.0, 0.0) : vec2(0.0, (newRes.y - uResolution.y) / 2.0)) / newRes;
    vec2 bgUv = vUv * uResolution / newRes + offset;
    vec3 imgColor = texture2D(uImage, bgUv).rgb;
    vec2 aspectUv = vUv; aspectUv.x *= rs;
    vec2 mousePos = uMouse; mousePos.x *= rs;
    vec2 q = vec2(0.0); q.x = fbm(aspectUv * 2.0 + uTime * 0.05); q.y = fbm(aspectUv * 2.0 + vec2(1.0));
    vec2 r = vec2(0.0); r.x = fbm(aspectUv * 2.5 + 1.0 * q + vec2(1.7, 9.2) + 0.1 * uTime); r.y = fbm(aspectUv * 2.5 + 1.0 * q + vec2(8.3, 2.8) + 0.08 * uTime);
    float dist = distance(aspectUv, mousePos); float mouseForce = smoothstep(0.5, 0.0, dist);
    float fogShape = fbm(aspectUv * 2.0 + r + (mouseForce * normalize(aspectUv - mousePos) * 0.5));
    float fogAlpha = smoothstep(0.1, 0.8, fogShape);
    fogAlpha -= mouseForce * 1.2; fogAlpha = clamp(fogAlpha, 0.0, 1.0);
    vec3 fogColor = vec3(0.9, 0.75, 0.55); fogColor += vec3(1.0, 0.9, 0.7) * smoothstep(0.5, 1.0, fogShape) * 0.6;
    vec3 finalColor = mix(imgColor, fogColor, fogAlpha * 0.85);
    float vignette = smoothstep(1.3, 0.2, distance(vUv, vec2(0.5))); finalColor *= vignette;
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// Optimized WebP Images
const DESKTOP_IMAGE_URL = 'https://raw.githubusercontent.com/zeusgraphic333-droid/VIDEOHERO/main/Hero%20Image-Desktop.webp';
const MOBILE_IMAGE_URL = 'https://raw.githubusercontent.com/zeusgraphic333-droid/VIDEOHERO/main/Hero%20Image-Mobile.webp';

const DesktopFogScene: React.FC = () => {
  const materialRef = useRef<THREE.ShaderMaterial>(null); const { size, viewport } = useThree(); 
  const texture = useTexture(DESKTOP_IMAGE_URL);
  useMemo(() => { if (texture) texture.colorSpace = THREE.SRGBColorSpace; }, [texture]);
  const targetMouse = useRef(new THREE.Vector2(0.5, 0.5));
  useEffect(() => { const handleMouseMove = (e: MouseEvent) => { targetMouse.current.x = e.clientX / window.innerWidth; targetMouse.current.y = 1.0 - (e.clientY / window.innerHeight); }; window.addEventListener('mousemove', handleMouseMove); return () => window.removeEventListener('mousemove', handleMouseMove); }, []);
  const uniforms = useMemo(() => ({ uImage: { value: texture }, uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0.5, 0.5) }, uResolution: { value: new THREE.Vector2(1, 1) }, uImageRes: { value: new THREE.Vector2(1920, 1080) } }), []);
  useEffect(() => { if (texture && materialRef.current) { materialRef.current.uniforms.uImage.value = texture; materialRef.current.uniforms.uImageRes.value.set((texture.image as any).width, (texture.image as any).height); } }, [texture]);
  useFrame((state) => { if (materialRef.current) { materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime(); materialRef.current.uniforms.uMouse.value.lerp(targetMouse.current, 0.1); materialRef.current.uniforms.uResolution.value.set(size.width, size.height); } });
  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1), []);
  useEffect(() => { return () => { geometry.dispose(); if (materialRef.current) materialRef.current.dispose(); }; }, [geometry]);
  return (<mesh scale={[viewport.width, viewport.height, 1]} geometry={geometry}><shaderMaterial ref={materialRef} vertexShader={desktopVertexShader} fragmentShader={desktopFragmentShader} uniforms={uniforms} depthWrite={false} /></mesh>);
};

// --- 2. MAIN HERO COMPONENT SWITCHER ---
const VideoHero: React.FC<VideoHeroProps> = ({ autoPlayMusic = false }) => {
  const containerRef = useRef<HTMLElement>(null); const canvasWrapperRef = useRef<HTMLDivElement>(null); const textWrapperRef = useRef<HTMLDivElement>(null);
  const { ref: inViewRef, inView } = useInView({ threshold: 0, rootMargin: "200px 0px" });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => setIsMobile(window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);
    checkDevice(); window.addEventListener('resize', checkDevice); return () => window.removeEventListener('resize', checkDevice);
  }, []);

  const setCanvasWrapperRef = (node: HTMLDivElement) => { canvasWrapperRef.current = node; inViewRef(node); };
  const labelRef = useRef<HTMLParagraphElement>(null); const titleRef = useRef<HTMLHeadingElement>(null); const subtitleRef = useRef<HTMLDivElement>(null); const dividerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null); const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => { if (autoPlayMusic && audioRef.current) { const timer = setTimeout(() => { if (audioRef.current) { audioRef.current.volume = 1; audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {}); } }, 500); return () => clearTimeout(timer); } }, [autoPlayMusic]);
  const toggleAudio = () => { if (!audioRef.current) return; if (isPlaying) { gsap.to(audioRef.current, { volume: 0, duration: 0.5, onComplete: () => { audioRef.current?.pause(); setIsPlaying(false); }}); } else { audioRef.current.volume = 0; audioRef.current.play().catch(() => {}); gsap.to(audioRef.current, { volume: 1, duration: 0.5, onComplete: () => setIsPlaying(true) }); } };

  useLayoutEffect(() => {
    if (isMobile) return; 
    const text = textWrapperRef.current; if (!text) return;
    const xTo = gsap.quickTo(text, "x", { duration: 0.8, ease: "power3.out" }); const yTo = gsap.quickTo(text, "y", { duration: 0.8, ease: "power3.out" });
    const handleMouseMove = (e: MouseEvent) => { const x = (e.clientX / window.innerWidth - 0.5) * 80; const y = (e.clientY / window.innerHeight - 0.5) * 80; xTo(x); yTo(y); };
    window.addEventListener('mousemove', handleMouseMove); return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const revealElements = [labelRef.current, titleRef.current, subtitleRef.current, dividerRef.current];
      gsap.set(revealElements, { filter: "blur(20px)", opacity: 0, y: 40, scale: 1.1 });
      gsap.to(revealElements, { filter: "blur(0px)", opacity: 1, y: 0, scale: 1, duration: 3, stagger: 0.3, ease: "expo.out", delay: 0.2 });
      
      const scrollTl = gsap.timeline({ scrollTrigger: { trigger: containerRef.current, start: "top top", end: "bottom top", scrub: true } });
      scrollTl.to(canvasWrapperRef.current, { yPercent: 30, filter: "brightness(0.3)", ease: "none" }, 0);
      scrollTl.to(textWrapperRef.current, { yPercent: -30, opacity: 0, filter: "blur(10px)", ease: "none" }, 0);

      if (isMobile) {
        gsap.to('.mobile-ethereal-fog', { opacity: 0.4, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
    }, containerRef);
    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section ref={containerRef} className="relative min-h-[100dvh] h-[100dvh] w-full overflow-hidden bg-[#050505] md:cursor-none">
      <audio ref={audioRef} loop src="https://cdn.jsdelivr.net/gh/khalid679018-art/3rd-buc@main/song_buc.MP3" />
      <button onClick={toggleAudio} className="fixed bottom-8 sm:bottom-10 end-6 sm:end-10 z-50 group outline-none focus:outline-none cursor-pointer" aria-label="Toggle Sound">
        <div className="relative overflow-hidden bg-black/40 backdrop-blur-md border border-white/10 px-5 sm:px-6 py-2 rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/30 active:scale-95">
          <span className="font-mono text-[9px] sm:text-xs text-[#F5F5F0] tracking-[0.2em] font-light whitespace-nowrap">[ SOUND : {isPlaying ? 'ON' : 'OFF'} ]</span>
        </div>
      </button>
      
      <div ref={setCanvasWrapperRef} className="absolute inset-0 z-0 h-full w-full bg-[#050505]">
        {isMobile ? (
          <div className="relative w-full h-full">
            {/* Using the mobile-specific WebP image */}
            <img src={MOBILE_IMAGE_URL} alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]" />
            <div className="mobile-ethereal-fog absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-600/40 via-transparent to-[#0a0a0a]/90 mix-blend-screen" />
          </div>
        ) : (
          <Canvas dpr={[1, 1.5]} gl={{ powerPreference: "high-performance", alpha: false }} className="w-full h-full">
            <color attach="background" args={['#050505']} />
            {inView && (
              <>
                <PerspectiveCamera makeDefault position={[0, 0, 1]} />
                <React.Suspense fallback={null}>
                  <DesktopFogScene />
                </React.Suspense>
              </>
            )}
          </Canvas>
        )}
      </div>

      <div ref={textWrapperRef} className="relative z-30 flex h-full w-full flex-col items-center justify-center px-6 text-center pointer-events-none space-y-4">
        <div className="overflow-visible w-full flex justify-center order-1"> 
          <h1 ref={titleRef} className="font-serif text-[12vw] sm:text-[9rem] md:text-[12rem] lg:text-[15rem] leading-[0.85] text-white font-bold tracking-tight uppercase drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] [text-shadow:0_0_40px_rgba(255,255,255,0.4)] whitespace-nowrap">
            3RD BUC
          </h1>
        </div>
        <div className="overflow-hidden mb-2 pt-2 order-2">
          <p ref={labelRef} className="font-sans text-[8px] sm:text-xs tracking-[0.4em] sm:tracking-[0.6em] text-marble/80 font-bold uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Cairo • Egypt • 2026
          </p>
        </div>
        <div className="overflow-hidden mt-6 w-full order-3">
          <div ref={subtitleRef} className="font-sans text-[11px] sm:text-sm md:text-base font-bold text-limestone tracking-[0.3em] sm:tracking-[0.6em] uppercase flex flex-col md:flex-row space-y-4 md:space-y-0 items-center justify-center drop-shadow-[0_5px_15px_rgba(0,0,0,0.9)] whitespace-nowrap">
            <span>Symposium</span>
            <span className="hidden md:inline md:mx-4 text-white/50">|</span>
            <span>International Sculpture</span>
            <span className="hidden md:inline md:mx-4 text-white/50">•</span>
            <span>Stone Art</span>
          </div>
        </div>
        <div className="overflow-hidden mt-12 order-4">
           <div ref={dividerRef} className="h-[1px] w-16 bg-white/50 mx-auto shadow-[0_0_15px_rgba(255,255,255,0.4)]"></div>
        </div>
      </div>
    </section>
  );
};

export default VideoHero;
