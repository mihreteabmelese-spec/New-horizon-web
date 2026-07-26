import React, { useEffect, useRef, useState } from 'react';

const techLogos = [
  { name: 'React', icon: '⚛', color: 'text-[#61dafb]' },
  { name: 'TypeScript', icon: 'TS', color: 'text-[#3178c6]' },
  { name: 'Next.js', icon: '▲', color: 'text-white' },
  { name: 'Node.js', icon: '⬢', color: 'text-[#339933]' },
  { name: 'Tailwind', icon: '≈', color: 'text-[#06b6d4]' },
  { name: 'Three.js', icon: '✦', color: 'text-[#ff7a00]' },
];

export default function DynamicGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isInViewport, setIsInViewport] = useState(false);
  const [deviceTier, setDeviceTier] = useState<'low' | 'mid' | 'high'>('mid');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Detect Device Tier and Preferences
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Detect user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReducedMotion);

    // Dynamic Hardware Capability Profiling
    let tier: 'low' | 'mid' | 'high' = 'mid';
    const cores = navigator.hardwareConcurrency || 4;
    const memory = (navigator as any).deviceMemory || 4; 

    if (prefersReducedMotion) {
      tier = 'low';
    } else if (cores >= 8 && memory >= 8) {
      tier = 'high';
    } else if (cores <= 2 || memory <= 2) {
      tier = 'low';
    } else {
      tier = 'mid';
    }
    
    setDeviceTier(tier);

    // 2. Intersection Observer to Lazy-Load 3D elements only when visible
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInViewport(true);
          observer.disconnect(); // Only trigger loading once
        }
      },
      { rootMargin: '100px' } // Pre-load 100px before entering viewport
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // 3. Lazy-Load Three.js and Initialize Scene
  useEffect(() => {
    if (!isInViewport || !canvasRef.current) return;

    let active = true;
    let renderer: any = null;
    let scene: any = null;
    let camera: any = null;
    let globePoints: any = null;
    let orbitPoints: any = null;
    let animationFrameId: number;

    const initThree = async () => {
      try {
        // Dynamically import Three.js to keep initial bundle size minimal
        const THREE = await import('three');
        if (!active) return;

        const width = canvasRef.current!.parentElement?.clientWidth || 400;
        const height = canvasRef.current!.parentElement?.clientHeight || 400;

        // Create Scene, Camera, Renderer
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
        camera.position.z = deviceTier === 'high' ? 6 : 6.5;

        renderer = new THREE.WebGLRenderer({
          canvas: canvasRef.current!,
          antialias: deviceTier !== 'low', // No antialiasing on low-end
          alpha: true,
          powerPreference: deviceTier === 'high' ? 'high-performance' : 'low-power',
        });

        // Device adaptation: set pixel ratio and sizes
        const dpr = deviceTier === 'high' ? Math.min(window.devicePixelRatio, 2) : 1;
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height);

        // Build Globe Point Cloud
        const particleCount = deviceTier === 'high' ? 600 : deviceTier === 'mid' ? 300 : 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        const radius = 2;
        const colorPrimary = new THREE.Color('#ff7a00');
        const colorSecondary = new THREE.Color('#38bdf8');

        for (let i = 0; i < particleCount; i++) {
          // Uniform spherical distribution
          const phi = Math.acos(-1 + (2 * i) / particleCount);
          const theta = Math.sqrt(particleCount * Math.PI) * phi;

          const x = radius * Math.cos(theta) * Math.sin(phi);
          const y = radius * Math.sin(theta) * Math.sin(phi);
          const z = radius * Math.cos(phi);

          // Add subtle random variance for depth
          const noise = 1 + (Math.random() - 0.5) * 0.04;
          positions[i * 3] = x * noise;
          positions[i * 3 + 1] = y * noise;
          positions[i * 3 + 2] = z * noise;

          // Interpolate colors between Warm Horizon Orange and Soft Blue
          const mixFactor = Math.random();
          const mixedColor = new THREE.Color().lerpColors(colorPrimary, colorSecondary, mixFactor);
          colors[i * 3] = mixedColor.r;
          colors[i * 3 + 1] = mixedColor.g;
          colors[i * 3 + 2] = mixedColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // Create Custom circular dot texture via HTML Canvas to avoid external image asset load overhead
        const textureCanvas = document.createElement('canvas');
        textureCanvas.width = 16;
        textureCanvas.height = 16;
        const ctx = textureCanvas.getContext('2d');
        if (ctx) {
          const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
          grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(8, 8, 8, 0, Math.PI * 2);
          ctx.fill();
        }

        const dotTexture = new THREE.CanvasTexture(textureCanvas);
        const material = new THREE.PointsMaterial({
          size: deviceTier === 'high' ? 0.08 : 0.06,
          vertexColors: true,
          transparent: true,
          opacity: 0.85,
          map: dotTexture,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        globePoints = new THREE.Points(geometry, material);
        scene.add(globePoints);

        // Device adaptation: add glowing outer orbital ring only for high & mid-end devices
        if (deviceTier !== 'low') {
          const orbitCount = deviceTier === 'high' ? 120 : 60;
          const orbitGeometry = new THREE.BufferGeometry();
          const orbitPos = new Float32Array(orbitCount * 3);
          const orbitColors = new Float32Array(orbitCount * 3);

          for (let i = 0; i < orbitCount; i++) {
            const angle = (i / orbitCount) * Math.PI * 2;
            const orbitRadius = radius * 1.35;
            
            // Tilted orbital plane
            orbitPos[i * 3] = Math.cos(angle) * orbitRadius;
            orbitPos[i * 3 + 1] = Math.sin(angle) * orbitRadius * 0.3; 
            orbitPos[i * 3 + 2] = Math.sin(angle) * orbitRadius * 0.9;

            orbitColors[i * 3] = colorPrimary.r;
            orbitColors[i * 3 + 1] = colorPrimary.g;
            orbitColors[i * 3 + 2] = colorPrimary.b;
          }

          orbitGeometry.setAttribute('position', new THREE.BufferAttribute(orbitPos, 3));
          orbitGeometry.setAttribute('color', new THREE.BufferAttribute(orbitColors, 3));

          const orbitMaterial = new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.6,
            map: dotTexture,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });

          orbitPoints = new THREE.Points(orbitGeometry, orbitMaterial);
          scene.add(orbitPoints);
        }

        setIsLoaded(true);

        // Animation Loop
        let angle = 0;
        const animate = () => {
          if (!active) return;

          // Respect prefers-reduced-motion: skip/freeze heavy rotation loops
          if (!reducedMotion) {
            angle += 0.003;
            if (globePoints) {
              globePoints.rotation.y = angle;
              globePoints.rotation.x = angle * 0.15;
            }
            if (orbitPoints) {
              orbitPoints.rotation.y = -angle * 1.4;
            }
          }

          renderer.render(scene, camera);
          animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        // Responsive Resizing Handler
        const handleResize = () => {
          if (!canvasRef.current || !renderer || !camera) return;
          const w = canvasRef.current.parentElement?.clientWidth || 400;
          const h = canvasRef.current.parentElement?.clientHeight || 400;

          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        window.addEventListener('resize', handleResize, { passive: true });

        return () => {
          window.removeEventListener('resize', handleResize);
        };
      } catch (err) {
        console.error('Failed to load Three.js component dynamically:', err);
      }
    };

    initThree();

    return () => {
      active = false;
      cancelAnimationFrame(animationFrameId);
      if (renderer) {
        renderer.dispose();
      }
    };
  }, [isInViewport, deviceTier, reducedMotion]);

  return (
    <div className="flex flex-col gap-6 w-full items-center select-none">
      {/* 3D Canvas Box - Height adaptively optimized for all screens */}
      <div 
        ref={containerRef} 
        className="relative w-full h-[280px] sm:h-[350px] flex items-center justify-center overflow-hidden rounded-2xl bg-black/40 border border-white/5 z-10"
      >
        {/* Dynamic Background Glow Layer */}
        <div className="absolute inset-0 bg-radial-gradient from-orange-500/5 via-transparent to-transparent pointer-events-none z-0" />

        {/* Progressive Placeholder Loader with Elegant Shimmer */}
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 font-geist">
            <div className="relative w-16 h-16 rounded-full border border-orange-500/20 flex items-center justify-center animate-pulse">
              <div className="w-10 h-10 rounded-full border border-orange-500/40 border-t-transparent animate-spin" />
            </div>
            <p className="text-xs text-white/40 mt-4 tracking-widest uppercase font-mono">
              Optimizing atmospheric 3D environment...
            </p>
          </div>
        )}

        {/* Target Canvas */}
        <canvas 
          ref={canvasRef} 
          className={`w-full h-full relative z-10 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      {/* Two Glowing Orange Cards (Highly tactile glassmorphic badges, visible on all devices) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        {/* Card 1: Company */}
        <div className="relative overflow-hidden rounded-xl border border-orange-500/30 bg-gradient-to-br from-black/60 to-orange-950/10 p-4 shadow-[0_0_20px_rgba(255,122,0,0.1)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,122,0,0.25)] hover:border-orange-500/50 group">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
          <div className="absolute -inset-px bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="text-[10px] font-mono tracking-widest text-orange-400 uppercase font-medium">
            Company
          </div>
          <div className="text-sm font-semibold text-white mt-1 tracking-wide font-geist">
            Horizon Web Development
          </div>
        </div>

        {/* Card 2: Client Rating */}
        <div className="relative overflow-hidden rounded-xl border border-orange-500/30 bg-gradient-to-br from-black/60 to-orange-950/10 p-4 shadow-[0_0_20px_rgba(255,122,0,0.1)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,122,0,0.25)] hover:border-orange-500/50 group">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
          <div className="absolute -inset-px bg-gradient-to-r from-orange-500/0 via-orange-500/5 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="text-[10px] font-mono tracking-widest text-orange-400 uppercase font-medium">
            Client Rating
          </div>
          <div className="text-sm font-semibold text-white mt-1 tracking-wide font-geist flex items-center justify-between sm:justify-start gap-3">
            <span>9.5 / 10 Satisfaction</span>
            <span className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-3.5 h-3.5 ${i < 4 ? 'text-orange-400 fill-orange-400' : 'text-orange-400/30 fill-orange-400/30'}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              ))}
            </span>
          </div>
        </div>
      </div>

      {/* Colorful Tech Logo Cards (Micro-interactive language stack) */}
      <div className="w-full flex flex-col items-center gap-2.5 mt-3">
        <div className="text-[10px] font-mono tracking-widest text-white/30 uppercase">
          Crafted with Modern Ecosystem
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {techLogos.map((tech) => (
            <div 
              key={tech.name} 
              className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300 flex items-center gap-2 group cursor-default"
            >
              <span className={`text-xs ${tech.color} transition-transform duration-300 group-hover:scale-110 font-bold`}>
                {tech.icon}
              </span>
              <span className="text-[11px] font-mono text-white/60 group-hover:text-white transition-colors duration-200">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
