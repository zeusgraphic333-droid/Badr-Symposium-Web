import React, { useMemo, useRef } from 'react';
import { useFrame, useThree, ThreeElements } from '@react-three/fiber';
import { Vector3, Color, Points, ShaderMaterial, NormalBlending } from 'three';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      points: ThreeElements['points'];
      bufferGeometry: ThreeElements['bufferGeometry'];
      bufferAttribute: ThreeElements['bufferAttribute'];
      shaderMaterial: ThreeElements['shaderMaterial'];
    }
  }
}

// Palette: Egyptian Limestone & Galala Marble (Desaturated for realism)
const COLORS = ['#F5F5F0', '#E6D5B8', '#DBCBBD', '#A89F91'];
// OPTIMIZATION: Reduced from 40000 to 24000 for better frame rates on high-DPI/mobile devices
const PARTICLE_COUNT = 24000; 
const BOUNDS_X = 20;
const BOUNDS_Y = 15;
const BOUNDS_Z = 10;

// GLSL Vertex Shader
// Implements Simplex Noise for chaotic organic movement
const vertexShader = `
  uniform float uTime;
  uniform vec3 uMouse;
  uniform float uScroll;
  
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aSpeed; // Random speed per particle
  
  varying vec3 vColor;
  varying float vAlpha;

  // --- Simplex Noise 3D ---
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

    // First corner
    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 = v - i + dot(i, C.xxx) ;

    // Other corners
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );

    //   x0 = x0 - 0.0 + 0.0 * C.xxx;
    //   x1 = x0 - i1  + 1.0 * C.xxx;
    //   x2 = x0 - i2  + 2.0 * C.xxx;
    //   x3 = x0 - 1.0 + 3.0 * C.xxx;
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy; // 2.0*C.x = 1/3 = C.y
    vec3 x3 = x0 - D.yyy;      // -1.0+3.0*C.x = -0.5 = -D.y

    // Permutations
    i = mod289(i); 
    vec4 p = permute( permute( permute( 
              i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
            + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

    // Gradients: 7x7 points over a square, mapped onto an octahedron.
    // The ring size 17*17 = 289 is close to a multiple of 49 (49*6 = 294)
    float n_ = 0.142857142857; // 1.0/7.0
    vec3  ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * n_ * n_);  // mod(p,7*7)

    vec4 x_ = floor(j * n_);
    vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );

    //vec4 s0 = vec4(lessThan(b0,0.0))*2.0 - 1.0;
    //vec4 s1 = vec4(lessThan(b1,0.0))*2.0 - 1.0;
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);

    //Normalise gradients
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    // Mix final noise value
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    vColor = aColor;
    
    vec3 pos = position;
    
    // 1. CHAOTIC NOISE MOVEMENT
    // We add noise to the position based on time to simulate turbulence
    float timeScale = uTime * 0.3 * aSpeed;
    float noiseValX = snoise(vec3(pos.x * 0.1, pos.y * 0.1, timeScale));
    float noiseValY = snoise(vec3(pos.x * 0.1, pos.y * 0.1, timeScale + 100.0));
    float noiseValZ = snoise(vec3(pos.z * 0.1, timeScale, 0.0));
    
    pos.x += noiseValX * 0.4;
    pos.y += noiseValY * 0.4;
    pos.z += noiseValZ * 0.2;

    // 2. MOUSE REPULSION (Forcefield)
    vec3 mousePos = uMouse;
    // Calculate distance only in XY plane for better "window" feel, or 3D if preferred.
    // Here we do 3D but mouse is projected to z=0 usually.
    float dist = distance(pos, mousePos);
    float repulsionRadius = 5.0;
    // Smoother falloff
    float force = smoothstep(repulsionRadius, 0.0, dist);
    force = pow(force, 2.0); // Make the center of repulsion stronger
    
    vec3 dir = normalize(pos - mousePos);
    pos += dir * force * 2.5;

    // 3. SCROLL WIND
    // Aggressive Z push
    pos.z += uScroll * 35.0; 
    
    // Disperse violently as they fly past
    float disperse = uScroll * uScroll * 10.0;
    pos.x += normalize(pos.x) * disperse;
    pos.y += normalize(pos.y) * disperse;

    // Fade logic
    float alphaFade = 1.0 - smoothstep(0.0, 0.5, uScroll);
    vAlpha = alphaFade;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // SIZE ATTENUATION
    // Keep them tiny (microscopic dust)
    // aSize varies from 0.5 to 1.5. 
    // We scale this down significantly.
    // 300.0 is a scaling factor for perspective.
    gl_PointSize = (aSize * 0.8) * (200.0 / -mvPosition.z);
    
    // Hard clamp to prevent big blobs
    gl_PointSize = clamp(gl_PointSize, 1.0, 4.0); 
  }
`;

// GLSL Fragment Shader
// Renders sharp specs of dust, no glowing orbs
const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Basic circular clip for point sprites, but keep edges fairly sharp
    vec2 coord = gl_PointCoord - vec2(0.5);
    if (length(coord) > 0.5) discard;

    // Simple, flat color with slight alpha variation
    // No radial gradient means it looks like a solid physical speck
    gl_FragColor = vec4(vColor, 0.6 * vAlpha);
  }
`;

interface StoneDustProps {
  scrollProgress: React.MutableRefObject<number>;
}

const StoneDust: React.FC<StoneDustProps> = ({ scrollProgress }) => {
  const meshRef = useRef<Points>(null);
  const shaderRef = useRef<ShaderMaterial>(null);
  const { viewport } = useThree();

  // Generate particles
  const { positions, colors, sizes, speeds } = useMemo(() => {
    const p = new Float32Array(PARTICLE_COUNT * 3);
    const c = new Float32Array(PARTICLE_COUNT * 3);
    const s = new Float32Array(PARTICLE_COUNT);
    const sp = new Float32Array(PARTICLE_COUNT);

    const _color = new Color();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Position: fill the volume
      const x = (Math.random() - 0.5) * BOUNDS_X;
      const y = (Math.random() - 0.5) * BOUNDS_Y;
      // Bias Z towards slightly in front of camera to deep background
      const z = (Math.random() - 0.5) * BOUNDS_Z;

      p[i * 3] = x;
      p[i * 3 + 1] = y;
      p[i * 3 + 2] = z;

      // Color: Random selection from palette
      const colorHex = COLORS[Math.floor(Math.random() * COLORS.length)];
      _color.set(colorHex);
      
      // Slight variation per particle for realism
      _color.offsetHSL(0, 0, (Math.random() - 0.5) * 0.1);

      c[i * 3] = _color.r;
      c[i * 3 + 1] = _color.g;
      c[i * 3 + 2] = _color.b;

      // Size: very small variation
      s[i] = Math.random() * 1.5 + 0.5;
      
      // Speed: random multiplier for noise
      sp[i] = Math.random() * 0.5 + 0.5;
    }

    return { positions: p, colors: c, sizes: s, speeds: sp };
  }, []);

  useFrame((state) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      
      // Map mouse to world space
      const targetMouse = new Vector3(
        (state.mouse.x * viewport.width) / 2,
        (state.mouse.y * viewport.height) / 2,
        0
      );
      
      // Smooth lerp
      shaderRef.current.uniforms.uMouse.value.lerp(targetMouse, 0.1);
      
      // Sync scroll
      shaderRef.current.uniforms.uScroll.value = scrollProgress.current;
    }
  });

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new Vector3(0, 0, 0) },
    uScroll: { value: 0 },
  }), []);

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aColor"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aSpeed"
          count={speeds.length}
          array={speeds}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={shaderRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent={true}
        depthWrite={false}
        blending={NormalBlending} // No additive blending to avoid "glowing" look
        uniforms={uniforms}
      />
    </points>
  );
};

export default StoneDust;