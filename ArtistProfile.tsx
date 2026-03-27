import React, { useRef, useLayoutEffect, useMemo, Suspense, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import { OrthographicCamera, useTexture, shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

// --- 1. DYNAMIC ARTISTS DATA DICTIONARY ---
const artistsProfileData: Record<string, any> = {
  "1": {
    name: "Omar Toussoun",
    specialization: "General Commissar | Monolithic Stone & Kinetic Space",
    bio: "Omar Toussoun is a master of bridging mathematical precision with the fluid architecture of the soul. Deeply rooted in the ancestral legacy of Egyptian stonemasonry, Toussoun's kinetic philosophy transforms raw, static mass into monumental symphonies of form and void. He captures the kinetic energy hidden within granite and limestone, forcing the eternal stone to surrender to a flawless, expansive rhythm. Since 2016, he has served as the General Commissar of the Badr University International Symposium, guiding a global dialogue on the collision of art and architecture, and turning Cairo's spatial narratives into an open-air sanctuary of form and time.",
    quote: "We seek the form trapped within the void. Every strike of the chisel must liberate the kinetic pulse hidden deep inside the static mass.",
    galleryImages: [
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-10.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-11.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-3.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-4.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-5.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-6.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-7.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-8.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/Omar-Tousson/main/Omar%20Tousson%20Profile-9.webp"
    ]
  },
  "4": {
    name: "Said Abdou Sleem",
    specialization: "Pioneer of Bronze | Surrealism & The Kinetic Void",
    quote: "I do not sculpt the mass as much as I sculpt the void. The solid, opaque mass is merely a frame that limits and defines the direction of that void.",
    bio: [
      { type: 'moniker', text: 'Said Abdo Selim: The Alchemist of Bronze and Shadows' },
      
      { type: 'title', text: 'Act I: The Primordial Clay / Awakening in the Shadows' },
      { type: 'paragraph', text: 'From the benighted depths of the raw earth emerges a vision shaped by the interplay of light and shadow. Born on November 3, 1952, in the village of Ibshan, Kafr El-Sheikh, El-Sayed Mohamed El-Sayed Abdo Selim began his journey not merely as an artist, but as a philosopher of form. His life’s canvas spans the geographies of Kafr El-Sheikh, Cairo, Alexandria, and Giza, but his soul has always been anchored in the monumental task of freeing the spirit from stone and metal.' },
      { type: 'paragraph', text: 'His academic forging began with a Bachelor of Fine Arts from the Sculpture Department at Alexandria University in 1976. Driven by a relentless hunger for mastery, he pursued higher echelons of thought, earning a Postgraduate Diploma from the Faculty of Fine Arts, Helwan University, before culminating his academic triumphs with both a Master\'s and a Doctorate (PhD) from Helwan University between 1994 and 1998. To broaden his visual vocabulary, he embarked on artistic pilgrimages to Paris, Berlin, Rome, Pisa, Pietrasanta, and Lithuania, internalizing the global echoes of the chisel. In 1979, he was awarded an internal mission at the Pioneers Preparation Center, followed by a prestigious four-year Full-Time Grant from the Ministry of Culture beginning in 1990.' },

      { type: 'title', text: 'Act II: The Crucible of Creation / The First Foundry & Academic Ascendance' },
      { type: 'paragraph', text: 'Selim is not merely a sculptor; he is an institution. In a historic act of defiance against the limitations of his time, he established the first major bronze foundry in Egypt in his village of Ibshan, forever transforming the nation\'s capacity for monumental bronze casting. Here, he poured the molten bronze for legendary Egyptian artists, including Mahmoud Mokhtar, Adam Henein, Sobhy Girgis, and Gamal El-Sagini, alongside a multitude of Arab and international sculptors. In 1987, he expanded this vision by founding a specialized School for Sculpture, Hammered Copper, and Bronze in Ibshan, passing the torch to a new generation.' },
      { type: 'paragraph', text: 'His academic and professional reign is equally formidable. He served as the Head of Plastic Arts at the Kafr El-Sheikh Culture Directorate, before answering the call of academia as a Professor of Sculpture at the Faculty of Specific Education, Kafr El-Sheikh University. His leadership saw him rise to Head of the Art Education Department, Vice Dean for Environmental and Community Affairs, and ultimately, Dean of the Faculty, where he now holds the title of Professor Emeritus. His expertise was sought nationwide: he was delegated to teach at the Faculty of Fine Arts at Luxor University during its genesis and served as a Visiting Professor at Sfax University in Tunisia.' },
      { type: 'paragraph', text: 'An authoritative voice in the cultural landscape, Selim has been an integral member of the Supreme Council of Culture\'s Plastic Arts Committee since 2007 and the Supreme Technical and Historical Committee for the "Memory of the Nation" project since December 2010. He has served on the judging committee for the State Awards in Sculpture and operated as the Aesthetics Consultant for both Kafr El-Sheikh (1997-2000) and Giza (2001-2004). His allegiances bridge the artistic community, holding memberships in the Syndicate of Plastic Artists (No. 1415/173) where he was a board member for nine years, the Artists and Writers Groups at the Cairo, Alexandria, and Mansoura Ateliers, the Al-Ghouri Artists Group, the National Association of Arts, the Union of Arab Sculptors, and as a founding member of the "Al-Makan" Group.' },

      { type: 'title', text: 'Act III: The Chisel\'s Echo / A Global Odyssey of Exhibitions' },
      { type: 'paragraph', text: 'A master of chiaroscuro, Selim’s works have been summoned into the light across the globe, revealing an unparalleled exhibition history that spans decades and continents.' },
      { type: 'subtitle', text: 'The Private Exhibitions (A Solitary Brilliance):' },
      { type: 'list', text: '1978 & Beyond: Four seminal exhibitions in Kafr El-Sheikh, Desouk, and Fuwwah, alongside his debut at the Cairo Atelier and Ragab Gallery (1978).\\n1980s: Pioneers Preparation Institute and Al-Gomhouria Theater in Cairo (1980).\\n1990s: Ragab Gallery and Cairo Atelier (1990); Cairo Atelier and Ibshan Cultural Week (1993); Alexandria Atelier (1994, 1995); the Egyptian Arts Academy in Rome (1995); Kafr El-Sheikh Faculty of Specific Education and the Egyptian Cultural Center in Paris (1996); Dar Ibn Luqman Museum (Mansoura) and returning to Paris (1999).\\n2000s: Mahmoud Said Museum in Alexandria (2002); a prestigious private showing in Syria (2003); Paris once more (2004); Ebdaa Gallery in Cairo (2005) and Mohandeseen (2006); Picasso Gallery (2006); Kafr El-Sheikh Faculty of Specific Education, Cairo Atelier (with his "Incoming Stars" students), and Kafr El-Sheikh Culture Palace (with Yemeni artists) in 2008; culminating the decade at the Faculty of Fine Arts in Luxor (2009).\\n2010s to Present: Alexandria Creativity Center (2011); Mahmoud Said Museum (2012); Dai Gallery in Mohandeseen (2017); Al-Makan Group Exhibition (2018); Misr Gallery (2019); Dreamland\'s "Island Camera" (2020); Post-Corona Exhibition (2022); "Art with a Pharaonic Flavor" (2023); and "The Roots" in Zamalek (2024). He is also a fixture at the Arab Artists Exhibition (2019, 2021, 2023, 2025).' },
      { type: 'subtitle', text: 'The Group & International Triumphs (The Collective Shadow):' },
      { type: 'list', text: 'International Symposia & Biennales: 5th Cairo International Biennale (1994); representing Egypt at the Dialogue of Civilizations ("Configura") in Germany (1995); 3rd Rachana International Symposium in Beirut and 9th India International Triennale (1996); the 1st International Granite Sculpture Symposium in Aswan (1996); the 1st Lithuania International Granite Symposium (1997); the 2nd China International Granite Symposium (1998); Paris (2005); the Ecuador National Arts Biennale ("Path of the Sun") (2006); Tripoli, Libya, and the 1st International Plastic Art Conference in Sana\'a, Yemen (2008).\\nNational Milestones: A constant presence at every session of the General Exhibition for Egyptian Artists since 1980. Featured in the National Exhibition of Plastic Arts for its 23rd (1993), 25th (1997), 26th (1999), 27th (2001), 28th (2003), and 29th (2005) sessions.\\nCurated Salons: "Egyptian Colors" at the Italian Cultural Institute (2000); the 5th Salon of Small Artworks (2002); the 1st Sculpture Salon for Noble Materials (2005); "Art and Revolution" in Port Said. He dominated the Plastic Creativity Festivals (2007, 2008, 2010) and showcased at the Alexandria Museum Acquisitions, Ebdaa Salon, Saad Zaghloul Center, and Horizon One Gallery between 2008 and 2010. His legacy was further cemented at the Mervat Massoud Gallery (2012) and the Pioneers of the Egyptian Plastic Movement Exhibition (2016).' },

      { type: 'title', text: 'Act IV: The Monumental Epics / Shaping the Public Soul' },
      { type: 'paragraph', text: 'Selim\'s philosophy extends beyond gallery walls, embedding itself into the very infrastructure of civilization through colossal field works. He breathed life into the 4-meter bronze statue of Nobel Laureate Naguib Mahfouz at Sphinx Square, Giza, and a 3.5-meter bronze of literary giant Taha Hussein at Galaa Square. He honored the "Prince of Poets," Ahmed Shawqi, with two 250cm bronze statues in Giza, alongside a 3.5-meter bronze of scientist Ali Moustafa Mosharafa and a bronze of writer Bint Al-Shati in Damietta.' },
      { type: 'paragraph', text: 'His monumental visions include the towering 26-meter Egyptian Navy Martyrs Memorial at Burullus, a 15 x 3.5-meter mural narrating the Suez Canal\'s struggle in Port Said, and six massive field works ranging from 8 to 16 meters in Kafr El-Sheikh. He forged a 6-meter bronze Eagle for the Al-Ahly Club, a 5-meter statue of President Anwar El-Sadat, statues of Dr. Ahmed Zewail, a bust of Mostafa Kamel, a 270cm bronze of artist Ahmed Nawar, and two field statues at Stalingrad Square, Port Said.' },
      { type: 'paragraph', text: 'Internationally, his chisel has commanded the landscape with a 12-meter moving fountain in Haql, Saudi Arabia, a 5-meter granite giant in Changchun, China, a 5-meter artificial stone marvel in Vilnius, Lithuania, a 230cm marble creation in Rachana, Lebanon, and a 3-meter granite piece standing guard before the Alexandria Library.' },

      { type: 'title', text: 'Act V: The Chiaroscuro Triumphs / Awards & Immortality' },
      { type: 'paragraph', text: 'A career of this magnitude is carved in the annals of prestige. Selim’s mastery was recognized early with the First Prize at the Kafr El-Sheikh Artists Exhibition for four consecutive years (1980-1983), and the First Art Festival Prize in 1979, complete with a Presidential Certificate of Appreciation. He captured the Opera Prize for Medal Art in 1989, the Sculpture Prize at the Nile Competition in 1994, and the illustrious State Incentive Award in 2008 for his bronze masterpiece, Horus and Houris, crowned by the Order of Arts and Letters, First Class, in 2008.' },
      { type: 'paragraph', text: 'On the global stage, he secured the Medal of the Cultural Weeks in Spain (1980), the Order of Arts from China (1998), and the Grand Prize at the Ecuador Biennale (2006).' },
      { type: 'paragraph', text: 'Today, his soul—freed from the raw material—resides in the permanent collections of the Museum of Modern Egyptian Art (Cairo, Alexandria, Port Said), the Cairo Opera House, the Alexandria Library, the Ministry of Foreign Affairs, the International Conference Center, and the Al-Ahram Building. His outdoor monoliths grace open museums in Aswan, Lebanon, Japan, China, and Lithuania, while private collectors across Egypt, Germany, Spain, the USA, France, Italy, Kuwait, Bahrain, and Saudi Arabia guard his legacy.' },
      
      { type: 'contact', text: 'Contact: Aasleem1952@yahoo.com' }
    ],
    galleryImages: [
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-1.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-2.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-3.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-4.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-5.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-6.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-7.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-8.webp",
      "https://raw.githubusercontent.com/zeusgraphic333-droid/SAID-ABDOU-SLEEM-/main/SAID%20ABDOU%20SLEEM%20PROFILE-9.webp"
    ]
  }
};

// --- 2. SHADERS (DESKTOP ONLY) ---
const fogVertexShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const fogFragmentShader = `
  uniform float uTime; uniform vec2 uMouse; uniform float uAspect; varying vec2 vUv;
  mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
  float hash(vec2 p) { p = fract(p * vec2(5.3983, 5.4427)); p += dot(p.yx, p.xy + vec2(21.5351, 14.3137)); return fract(p.x * p.y * 95.4337); }
  float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x), mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y); }
  float fbm(vec2 p) { float f = 0.0; float amp = 0.5; for(int i = 0; i < 6; i++) { f += amp * noise(p); p = rot(1.5) * p * 2.0; amp *= 0.5; } return f; }
  void main() {
    vec2 uv = vUv * 2.0 - 1.0; uv.x *= uAspect;
    vec2 mouse = uMouse; mouse.x *= uAspect;
    float mouseDist = length(uv - mouse); float mouseGlow = exp(-mouseDist * 2.5);
    vec2 q = vec2(0.0); q.x = fbm(uv + 0.05 * uTime); q.y = fbm(uv + vec2(1.0));
    vec2 r = vec2(0.0); r.x = fbm(uv + 1.0 * q + vec2(1.7, 9.2) + 0.03 * uTime); r.y = fbm(uv + 1.0 * q + vec2(8.3, 2.8) + 0.04 * uTime);
    vec2 distortion = r * mouseGlow * 0.5; float f = fbm(uv + r + distortion);
    vec3 colorVoid = vec3(0.02, 0.015, 0.01); vec3 colorSmoke = vec3(0.55, 0.35, 0.15); vec3 colorMagic = vec3(1.0, 0.85, 0.4);
    vec3 color = mix(colorVoid, colorSmoke, smoothstep(0.1, 0.7, f)); color = mix(color, colorMagic, smoothstep(0.6, 0.9, f));
    float shimmer = fract(sin(dot(uv + uTime * 0.1, vec2(12.9898, 78.233))) * 43758.5453);
    float shimmerMask = smoothstep(0.7, 1.0, f) * 0.15; color += colorMagic * shimmer * shimmerMask;
    color += colorMagic * mouseGlow * 0.2 * (f + 0.2);
    float vignette = smoothstep(2.0, 0.1, length(uv)); color *= vignette;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const EtherealFog: React.FC<{ mouseRef: React.MutableRefObject<{x: number, y: number}> }> = ({ mouseRef }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();
  const currentMouse = useRef(new THREE.Vector2(0, 0));
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0, 0) }, uAspect: { value: 1.0 } }), []);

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
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={materialRef} vertexShader={fogVertexShader} fragmentShader={fogFragmentShader} uniforms={uniforms} depthWrite={false} depthTest={false} />
    </mesh>
  );
};

declare global { namespace JSX { interface IntrinsicElements { brutalistImageMaterial: any; } } }

const BrutalistImageMaterial = shaderMaterial(
  { uTexture: new THREE.Texture(), uVelocity: 0 },
  `varying vec2 vUv; uniform float uVelocity; void main() { vUv = uv; vec3 pos = position; pos.x += (uv.y - 0.5) * uVelocity * 0.08; gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0); }`,
  `uniform sampler2D uTexture; uniform float uVelocity; varying vec2 vUv; void main() { vec4 texColor = texture2D(uTexture, vUv); float darkening = clamp(1.0 - (abs(uVelocity) * 0.06), 0.5, 1.0); gl_FragColor = vec4(texColor.rgb * darkening, texColor.a); }`
);
extend({ BrutalistImageMaterial });

const WebGLGallery: React.FC<{ progress: React.MutableRefObject<number>, velocity: React.MutableRefObject<number>, images: string[] }> = ({ progress, velocity, images }) => {
  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const textures = useTexture(images) as THREE.Texture[];
  const materialsRef = useRef<any[]>([]);
  const planeHeight = viewport.height * 0.65;
  const gap = viewport.width * 0.15;

  const layout = useMemo(() => {
    let currentX = 0;
    const items = textures.map((tex, i) => {
      const imgAspect = (tex.image as any).width / (tex.image as any).height;
      const planeWidth = planeHeight * imgAspect;
      if (i > 0) {
        const prevAspect = (textures[i-1].image as any).width / (textures[i-1].image as any).height;
        const prevWidth = planeHeight * prevAspect;
        currentX += (prevWidth / 2) + gap + (planeWidth / 2);
      }
      return { tex, width: planeWidth, x: currentX };
    });
    return { items, totalWidth: currentX };
  }, [textures, planeHeight, gap]);

  useFrame(() => {
    if (groupRef.current) {
      const targetX = -progress.current * layout.totalWidth;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.1);
    }
    materialsRef.current.forEach(mat => {
      if (mat) mat.uVelocity = THREE.MathUtils.lerp(mat.uVelocity, velocity.current, 0.1);
    });
  });

  return (
    <group ref={groupRef}>
      {layout.items.map((item, i) => (
        <mesh key={i} position={[item.x, 0, 0]} frustumCulled={false}>
          <planeGeometry args={[item.width, planeHeight, 64, 64]} />
          {/* @ts-ignore */}
          <brutalistImageMaterial ref={(el) => (materialsRef.current[i] = el)} uTexture={item.tex} transparent />
        </mesh>
      ))}
    </group>
  );
};

// --- 3. MAIN COMPONENT ---
const ArtistProfile: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentArtist = artistsProfileData[id as keyof typeof artistsProfileData] || artistsProfileData["4"];
  const containerRef = useRef<HTMLDivElement>(null);
  const galleryTriggerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const scrollVelocity = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => setIsMobile(window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);
    checkDevice(); window.addEventListener('resize', checkDevice); return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      // Reveal Texts
      gsap.fromTo('.text-reveal', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.hero-section', start: 'top 60%' }
      });
      
      // Desktop WebGL Pinned Gallery
      if (!isMobile && galleryTriggerRef.current) {
        gsap.to(galleryTriggerRef.current, {
          scrollTrigger: {
            trigger: galleryTriggerRef.current,
            pin: true,
            scrub: 1,
            start: "top top",
            end: `+=${currentArtist.galleryImages.length * 80}%`,
            onUpdate: (self) => {
              scrollProgress.current = self.progress;
              scrollVelocity.current = self.getVelocity() * 0.002;
            }
          }
        });
      }

      // Mobile CSS Animated Fog
      if (isMobile) {
        gsap.to('.profile-fog-1', { y: 'random(-30, 30)', x: 'random(-20, 20)', scale: 'random(0.9, 1.1)', duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to('.profile-fog-2', { y: 'random(-40, 40)', x: 'random(-30, 30)', scale: 'random(0.9, 1.15)', duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" });
        
        // Mobile Vertical Gallery Reveal
        gsap.utils.toArray('.mobile-gallery-item').forEach((item: any) => {
          gsap.fromTo(item, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: item, start: 'top 85%' }});
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, [currentArtist, isMobile]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    const { innerWidth, innerHeight } = window;
    mouseRef.current = { x: (e.clientX / innerWidth) * 2 - 1, y: -(e.clientY / innerHeight) * 2 + 1 };
  };

  const handleClose = () => {
    gsap.to(containerRef.current, { opacity: 0, duration: 1, onComplete: () => navigate('/') });
  };

  return (
    <div ref={containerRef} onMouseMove={handleMouseMove} className="relative w-full bg-[#0a0a0a] text-limestone overflow-x-hidden font-sans">
      
      <button onClick={handleClose} className="fixed bottom-10 end-10 z-50 interactive group p-4 mix-blend-difference outline-none focus:outline-none">
        <span className="font-sans text-xs sm:text-sm tracking-widest text-limestone/50 uppercase">RETURN</span>
        <span className="text-marble/80 ms-4 transition-transform duration-500 group-hover:translate-x-3 inline-block">→</span>
      </button>
      
      <section className="hero-section relative w-full min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 z-10 border-b border-white/5">
        <div className="absolute inset-0 z-0 pointer-events-none">
          {isMobile ? (
            // CSS Optimized Fog for Mobile (Matches WebGL Colors perfectly)
            <div className="absolute inset-0 overflow-hidden bg-[#050504]">
              <div className="profile-fog-1 absolute top-[0%] left-[-10%] w-[120vw] h-[60vh] bg-[radial-gradient(ellipse_at_center,_rgba(140,90,40,0.3)_0%,_transparent_70%)] mix-blend-screen opacity-70"></div>
              <div className="profile-fog-2 absolute top-[50%] right-[-20%] w-[140vw] h-[50vh] bg-[radial-gradient(ellipse_at_center,_rgba(255,215,100,0.1)_0%,_transparent_70%)] mix-blend-screen opacity-60"></div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#050504_100%)]"></div> {/* Vignette */}
            </div>
          ) : (
            // Original High-End WebGL Fog for Desktop
            <Canvas orthographic camera={{ position: [0, 0, 1], zoom: 1 }}>
              <EtherealFog mouseRef={mouseRef} />
            </Canvas>
          )}
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto pointer-events-none space-y-6">
          {/* Adjusted typography for mobile fit */}
          <h1 className="text-reveal font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] uppercase tracking-tighter leading-[0.9] mb-6 text-white mix-blend-difference drop-shadow-2xl">
            {currentArtist.name.split(' ')[0]}<br/>
            <span className="text-neutral-500">{currentArtist.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <div className="text-reveal h-[1px] w-full max-w-md mx-auto bg-white/20 my-8 md:my-12" />
          <h2 className="text-reveal font-sans text-[10px] md:text-sm tracking-[0.3em] md:tracking-[0.4em] uppercase text-marble/80 mb-12 md:mb-16 font-bold px-4">{currentArtist.specialization}</h2>

          {/* Editorial Biography Text - Added mobile padding */}
          <div className="text-reveal max-w-4xl mx-auto text-left mb-24 md:mb-32 px-4 md:px-0">
            {Array.isArray(currentArtist.bio) ? currentArtist.bio.map((item: any, index: number) => {
              switch (item.type) {
                case 'moniker':
                  return <h3 key={index} className="font-serif text-2xl md:text-5xl text-limestone mb-10 md:mb-16 text-center border-b border-white/10 pb-8 leading-tight">{item.text}</h3>;
                case 'title':
                  return <h4 key={index} className="font-serif text-xl md:text-3xl text-marble mt-12 md:mt-16 mb-4 md:mb-6 tracking-wide leading-tight">{item.text}</h4>;
                case 'subtitle':
                  return <h5 key={index} className="font-sans text-xs md:text-base tracking-[0.2em] uppercase text-earth/80 mt-10 md:mt-12 mb-4 leading-relaxed">{item.text}</h5>;
                case 'paragraph':
                  return <p key={index} className="font-sans text-base md:text-xl text-limestone/80 font-light leading-relaxed mb-6">{item.text}</p>;
                case 'list':
                  return (
                    <ul key={index} className="space-y-4 mb-8">
                      {item.text.split('\\n').map((line: string, i: number) => (
                        <li key={i} className="font-sans text-sm md:text-lg text-limestone/60 font-light leading-relaxed border-l border-white/10 pl-4">{line}</li>
                      ))}
                    </ul>
                  );
                case 'contact':
                   return (
                      <div key={index} className="mt-16 pt-8 border-t border-white/10 text-center">
                        <a href={`mailto:${item.text.replace('Contact: ', '')}`} className="font-sans text-sm md:text-base tracking-widest text-marble hover:text-white transition-colors">{item.text}</a>
                     </div>
                   );
                default:
                  return null;
              }
            }) : (
              <p className="font-sans text-lg md:text-3xl text-limestone/70 font-light leading-relaxed whitespace-pre-line">{currentArtist.bio}</p>
            )}
          </div>

          <blockquote className="text-reveal font-serif text-xl md:text-4xl text-white italic leading-tight max-w-2xl mx-auto border-l-2 border-marble/50 pl-6 md:pl-8 text-left px-4 md:px-0">"{currentArtist.quote}"</blockquote>
        </div>
      </section>
      
      {/* GALLERY RENDERER */}
      {isMobile ? (
        // NATIVE HTML VERTICAL GALLERY FOR MOBILE
        <section className="w-full bg-[#050505] py-20 px-6 z-[60]">
          <div className="mb-12 border-b border-white/10 pb-4 text-center">
            <p className="font-sans text-[10px] tracking-[0.4em] text-white/50 uppercase">Sculptural Archives</p>
          </div>
          <div className="flex flex-col gap-10">
            {currentArtist.galleryImages.map((img: string, i: number) => (
              <div key={i} className="mobile-gallery-item w-full bg-[#111] border border-white/5 rounded-sm overflow-hidden opacity-0">
                <img src={img} alt={`Gallery ${i+1}`} className="w-full h-auto object-contain" loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        // ORIGINAL WEBGL HORIZONTAL GALLERY FOR DESKTOP
        <section ref={galleryTriggerRef} className="relative w-full h-screen bg-[#050505] z-[60]">
          <div className="absolute inset-0 z-10 pointer-events-none">
            <Canvas dpr={[1, 1.5]} orthographic camera={{ position: [0, 0, 5], zoom: 100 }}>
               <Suspense fallback={null}>
                  <WebGLGallery progress={scrollProgress} velocity={scrollVelocity} images={currentArtist.galleryImages} />
               </Suspense>
            </Canvas>
          </div>
          <div className="absolute bottom-12 left-12 z-20 pointer-events-none">
             <p className="font-sans text-xs tracking-[0.4em] text-white/50 uppercase">Sculptural Archives &mdash; Scroll to Navigate</p>
          </div>
        </section>
      )}
    </div>
  );
};

export default ArtistProfile;
