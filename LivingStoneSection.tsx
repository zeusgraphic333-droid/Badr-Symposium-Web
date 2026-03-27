import React, { useRef, useMemo, useLayoutEffect, useEffect } from 'react';
import { useFrame, useThree, Canvas } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'react-intersection-observer';

gsap.registerPlugin(ScrollTrigger);

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uAspect;
  varying vec2 vUv;

  mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

  float hash(vec2 p) {
    p  = fract(p * vec2(5.3983, 5.4427));
    p += dot(p.yx, p.xy + vec2(21.5351, 14.3137));
    return fract(p.x * p.y * 95.4337);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
               mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
  }

  float fbm(vec2 p) {
    float f = 0.0;
    float amp = 0.5;
    for(int i = 0; i < 6; i++) {
      f += amp * noise(p);
      p = rot(1.5) * p * 2.0;
      amp *= 0.5;
    }
    return f;
  }

  void main() {
    vec2 uv = vUv * 2.0 - 1.0;
    uv.x *= uAspect;

    vec2 mouse = uMouse;
    mouse.x *= uAspect;
    
    float mouseDist = length(uv - mouse);
    float mouseGlow = exp(-mouseDist * 2.5);

    vec2 q = vec2(0.0);
    q.x = fbm(uv + 0.05 * uTime);
    q.y = fbm(uv + vec2(1.0));

    vec2 r = vec2(0.0);
    r.x = fbm(uv + 1.0 * q + vec2(1.7, 9.2) + 0.03 * uTime);
    r.y = fbm(uv + 1.0 * q + vec2(8.3, 2.8) + 0.04 * uTime);
    
    vec2 distortion = r * mouseGlow * 0.5;
    float f = fbm(uv + r + distortion);

    vec3 colorVoid = vec3(0.02, 0.015, 0.01);
    vec3 colorSmoke = vec3(0.55, 0.35, 0.15);
    vec3 colorMagic = vec3(1.0, 0.85, 0.4);

    vec3 color = mix(colorVoid, colorSmoke, smoothstep(0.1, 0.7, f));
    color = mix(color, colorMagic, smoothstep(0.6, 0.9, f));

    float shimmer = fract(sin(dot(uv + uTime * 0.1, vec2(12.9898, 78.233))) * 43758.5453);
    float shimmerMask = smoothstep(0.7, 1.0, f) * 0.15;
    color += colorMagic * shimmer * shimmerMask;

    color += colorMagic * mouseGlow * 0.2 * (f + 0.2);

    float vignette = smoothstep(2.0, 0.1, length(uv));
    color *= vignette;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const EtherealFogCanvas: React.FC<{ mouseRef: React.MutableRefObject<{x: number, y: number}> }> = ({ mouseRef }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const currentMouse = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uAspect: { value: 1.0 } 
  }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uAspect.value = size.width / size.height;
      
      currentMouse.current.x += (mouseRef.current.x - currentMouse.current.x) * 0.08;
      currentMouse.current.y += (mouseRef.current.y - currentMouse.current.y) * 0.08;
      materialRef.current.uniforms.uMouse.value.copy(currentMouse.current);
    }
  });

  return (
    <>
      <OrthographicCamera makeDefault position={[0, 0, 1]} zoom={1} left={-1} right={1} top={1} bottom={-1} />
      <mesh frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          depthWrite={false}
          depthTest={false}
          toneMapped={false}
          transparent={false}
        />
      </mesh>
    </>
  );
};

const chapters = [
  { 
    subtitle: "UNDER THE AUSPICES OF THE FACULTY OF APPLIED ARTS", 
    title: "THE\nFOUNDATION", 
    desc: "Launched with the enlightened vision of Prof. Dr. Hassan El-Kalla, Chairman of the Board of Trustees, and the generous support of Prof. Dr. Mohamed Soliman, Secretary-General. A cultural project born to shape awareness and elevate the aesthetic taste of new generations." 
  },
  { 
    subtitle: "PROF. DR. IMAN EL-BANA — SYMPOSIUM PRESIDENT", 
    title: "THE\nEXPANSION", 
    desc: "From our first edition in 2016 to founding the first open-air sculpture museum in an Egyptian university. Today, supported by Prof. Dr. George Noubar, Dean of Applied Arts, we expand to transform 'CAPITALMED' into a sanctuary where art, architectural space, and the human dimension unite." 
  },
  { 
    subtitle: "OMAR TOUSSOUN — GENERAL COMMISSAR", 
    title: "CULTURAL\nEXCHANGE", 
    desc: "The 3rd edition creates a monumental visual climate for CAPITALMED. It is a profound cultural exchange between Egyptian, Arab, and international artists—acting as cultural ambassadors, uniting their global perspectives with Egypt's monumental heritage." 
  },
  { 
    subtitle: "A CREATIVE HEALING LANDSCAPE", 
    title: "THE\nAMBASSADORS", 
    desc: "Beyond the chisel and stone, it is a journey through history—from the Pyramids to the Grand Egyptian Museum. We scatter art across the gardens and halls of CAPITALMED, offering a unique, living harmony between colossal medical institutions and monumental art." 
  }
];

const LivingStoneSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const chaptersRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressInnerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const { ref: inViewRef, inView } = useInView({
    threshold: 0,
    rootMargin: "200px 0px", 
  });

  const setRefs = (node: HTMLElement | null) => {
    // @ts-ignore
    containerRef.current = node;
    inViewRef(node);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window !== 'undefined') {
      const { innerWidth, innerHeight } = window;
      mouseRef.current = {
        x: (e.clientX / innerWidth) * 2 - 1,
        y: -(e.clientY / innerHeight) * 2 + 1
      };
    }
  };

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
          start: "top top",
          end: "+=400%",
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        }
      });

      // PERFORMANCE FIX: Removed filter: 'blur(10px)' which kills mobile GPUs.
      // Changed initial Y distance from 50 to 30 for a tighter, more polished mobile feel.
      gsap.set(chaptersRef.current, { opacity: 0, y: 30 });

      if (progressInnerRef.current) {
        tl.to(progressInnerRef.current, {
          scaleY: 1,
          ease: "none",
          duration: chapters.length * 3
        }, 0);
      }

      chaptersRef.current.forEach((chapter, i) => {
        if (!chapter) return;

        const startTime = i * 3;

        // Fade IN (No blur)
        tl.to(chapter, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out"
        }, startTime);

        // Fade OUT (No blur)
        if (i < chapters.length - 1) {
          tl.to(chapter, {
            y: -30,
            opacity: 0,
            duration: 1,
            ease: "power2.in"
          }, startTime + 2); 
        }
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={setRefs} 
      onMouseMove={handleMouseMove}
      className="relative h-[100dvh] w-full bg-[#020202] overflow-hidden flex items-center justify-center border-t border-white/5"
    >
      <div className="absolute top-0 start-0 w-full h-full z-0 pointer-events-none">
        {/* Lowered max dpr to 1.25 to save mobile battery while keeping it looking sharp */}
        <Canvas dpr={[1, 1.25]} gl={{ powerPreference: "high-performance", alpha: true }} className="w-full h-full">
          {inView && <EtherealFogCanvas mouseRef={mouseRef} />}
        </Canvas>
      </div>

      {/* Progress Line */}
      <div className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 h-[40vh] w-[1px] bg-white/10 z-20">
        <div ref={progressInnerRef} className="w-full h-full bg-marble origin-top scale-y-0"></div>
      </div>

      <div className="relative z-10 w-full px-4 md:px-6 text-center pointer-events-none select-none h-full flex items-center justify-center">
         {chapters.map((chapter, index) => (
           <div 
             key={index} 
             ref={el => { if (el) chaptersRef.current[index] = el; }}
             // Added extra padding (px-8 md:px-16) to ensure text never touches screen edges
             className="absolute w-full px-8 md:px-16 flex flex-col items-center justify-center"
             style={{ opacity: 0 }}
           >
             {/* Reduced subtitle size on mobile */}
             <span className="font-sans text-[9px] md:text-xs tracking-[0.2em] md:tracking-[0.4em] text-marble/60 mb-4 md:mb-6 uppercase block leading-relaxed">
               {chapter.subtitle}
             </span>
             
             {/* Reduced title size on mobile (text-4xl instead of 5xl) and adjusted line-height */}
             <h2 className="font-serif text-4xl sm:text-5xl md:text-8xl text-limestone font-bold tracking-tight mb-6 md:mb-8 leading-[1.15] md:leading-[0.9] drop-shadow-2xl">
               {chapter.title.split('\\n')[0]}
               {chapter.title.split('\\n')[1] && (
                 <>
                   <br/>
                   {chapter.title.split('\\n')[1]}
                 </>
               )}
             </h2>
             
             {/* Added padding to paragraph to squeeze it safely inside the screen */}
             <p className="font-sans text-earth/80 text-sm md:text-xl max-w-2xl mx-auto font-light leading-relaxed px-2 md:px-0">
               {chapter.desc}
             </p>
           </div>
         ))}
      </div>
    </section>
  );
};

export default LivingStoneSection;
