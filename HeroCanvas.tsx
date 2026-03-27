import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { useInView } from 'react-intersection-observer';
import StoneDust from './StoneDust';

interface HeroCanvasProps {
  scrollProgress: React.MutableRefObject<number>;
}

const HeroCanvas: React.FC<HeroCanvasProps> = ({ scrollProgress }) => {
  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: "200px 0px",
  });

  return (
    <div ref={ref} className="absolute inset-0 z-0 h-screen w-full bg-[#0a0a0a]">
      <Canvas
        dpr={[1, 1.5]} // Optimization: Cap at 1.5x pixel ratio for better performance on high-res screens
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ 
          antialias: true, 
          powerPreference: "high-performance",
          alpha: true,
          toneMapping: 3, // CineonToneMapping
          toneMappingExposure: 1.2
        }}
      >
        {inView && (
          <Suspense fallback={null}>
            {/* Lighting - Warm Volumetric Feel */}
            {/* @ts-ignore */}
            <ambientLight intensity={0.2} color="#1a1a1a" />
            
            {/* Key Light - Warm Spot simulating sunset/studio lamp */}
            {/* @ts-ignore */}
            <spotLight 
              position={[10, 10, 5]} 
              angle={0.3} 
              penumbra={1} 
              intensity={2} 
              color="#E6D5B8" 
            />
            
            {/* Rim Light - Cool contrast */}
            {/* @ts-ignore */}
            <pointLight position={[-10, -5, -5]} intensity={1} color="#4a4a5a" />

            {/* The Dust System */}
            <StoneDust scrollProgress={scrollProgress} />
            
            {/* Environment for subtle reflections if we add meshes later */}
            <Environment preset="night" />
          </Suspense>
        )}
      </Canvas>
    </div>
  );
};

export default HeroCanvas;