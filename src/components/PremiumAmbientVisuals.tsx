import React, { useEffect, useRef, useState } from 'react';

export default function PremiumAmbientVisuals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [deviceTier, setDeviceTier] = useState<'low' | 'mid' | 'high'>('mid');

  // Keep tracking mouse position in ref to access inside the requestAnimationFrame loop
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const isTabActiveRef = useRef(true);
  const prefersReducedMotionRef = useRef(false);
  const trailPointsRef = useRef<{ x: number; y: number; time: number }[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Detect device properties and prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    prefersReducedMotionRef.current = prefersReducedMotion;
    const hasTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    setIsTouchDevice(hasTouch);

    // Dynamic Hardware Capability Profiling
    let tier: 'low' | 'mid' | 'high' = 'mid';
    if (prefersReducedMotion) {
      tier = 'low';
    } else {
      const cores = navigator.hardwareConcurrency || 4;
      const memory = (navigator as any).deviceMemory || 4;
      if (cores >= 8 && memory >= 8) {
        tier = 'high';
      } else if (cores <= 2 || memory <= 2) {
        tier = 'low';
      } else {
        tier = 'mid';
      }
    }
    setDeviceTier(tier);

    // Delay visual initialization slightly to prioritize main content loading
    const startTimer = setTimeout(() => {
      setIsVisible(true);
    }, 200);

    // Track tab active state to pause calculations
    const handleVisibilityChange = () => {
      isTabActiveRef.current = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange, { passive: true });

    return () => {
      clearTimeout(startTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // 2. Custom Cursor and Magnetic Effects Hook
  useEffect(() => {
    if (typeof window === 'undefined' || isTouchDevice) return;

    // Create cursor elements dynamically on document.body
    const dot = document.createElement('div');
    const ring = document.createElement('div');

    // Style the inner small center dot with a solid orange center, thin white outline, and soft orange glow
    dot.style.position = 'fixed';
    dot.style.top = '0';
    dot.style.left = '0';
    dot.style.width = '8px';
    dot.style.height = '8px';
    dot.style.backgroundColor = '#ff7a00';
    dot.style.borderRadius = '50%';
    dot.style.border = '1px solid #ffffff';
    dot.style.pointerEvents = 'none';
    dot.style.zIndex = '2147483647';
    dot.style.boxShadow = '0 0 12px #ff7a00, 0 0 20px rgba(255, 122, 0, 0.8)';
    dot.style.willChange = 'transform';
    dot.style.display = 'none'; // Hidden until first mouse movement
    dot.style.opacity = '1';
    dot.style.transform = 'translate3d(0px, 0px, 0) translate(-50%, -50%)';

    // Style the outer larger soft glow ring with high visibility
    ring.style.position = 'fixed';
    ring.style.top = '0';
    ring.style.left = '0';
    ring.style.width = '22px';
    ring.style.height = '22px';
    ring.style.borderRadius = '50%';
    ring.style.border = '1px solid rgba(255, 122, 0, 0.35)';
    ring.style.backgroundColor = 'rgba(255, 122, 0, 0.05)';
    ring.style.pointerEvents = 'none';
    ring.style.zIndex = '2147483646';
    ring.style.boxShadow = '0 0 12px rgba(255, 122, 0, 0.08), inset 0 0 4px rgba(255, 122, 0, 0.02)';
    ring.style.willChange = 'transform';
    ring.style.transition = 'width 0.3s ease-out, height 0.3s ease-out, background-color 0.3s ease-out, border-color 0.3s ease-out, box-shadow 0.3s ease-out, filter 0.3s ease-out, opacity 0.2s ease-out';
    ring.style.filter = 'blur(0.6px)';
    ring.style.display = 'none'; // Hidden until first mouse movement
    ring.style.opacity = '1';
    ring.style.transform = 'translate3d(0px, 0px, 0) translate(-50%, -50%)';

    // Append directly to document.body to ensure it is outside any React hierarchy, clipping, or z-index context
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    // Track Mouse positions
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let hasMovedLocal = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMovedLocal) {
        hasMovedLocal = true;
        dot.style.display = 'block';
        ring.style.display = 'block';
      }

      mouseX = e.clientX;
      mouseY = e.clientY;
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;

      // Append mouse path points with linear interpolation for high-velocity swipes
      if (!prefersReducedMotionRef.current) {
        const points = trailPointsRef.current;
        const lastPt = points[points.length - 1];
        const now = Date.now();

        if (lastPt) {
          const dx = e.clientX - lastPt.x;
          const dy = e.clientY - lastPt.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Interpolate points if distance exceeds 6px to avoid dotted gaps
          if (dist > 6) {
            const steps = Math.min(Math.floor(dist / 6), 12);
            for (let s = 1; s < steps; s++) {
              const t = s / steps;
              points.push({
                x: lastPt.x + dx * t,
                y: lastPt.y + dy * t,
                time: now - (1 - t) * 16
              });
            }
          }
        }

        points.push({
          x: e.clientX,
          y: e.clientY,
          time: now
        });
        
        if (points.length > 120) {
          trailPointsRef.current = points.slice(-120);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Hide custom cursor when mouse leaves the viewport, restore when re-entering
    const handleMouseLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const handleMouseEnter = () => {
      if (hasMovedLocal) {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true });

    // Track Dynamic Hover States for Custom Cursor
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      
      const isInteractive = target.closest(
        'a, button, .btn, .interactive-card, [role="button"], input, select, textarea, .tech-badge, .cursor-pointer, .hover-glow-trigger'
      );
      
      if (isInteractive) {
        ring.style.width = '46px';
        ring.style.height = '46px';
        ring.style.backgroundColor = 'rgba(255, 122, 0, 0.16)';
        ring.style.borderColor = 'rgba(255, 122, 0, 0.75)';
        ring.style.boxShadow = '0 0 28px rgba(255, 122, 0, 0.50), inset 0 0 10px rgba(255, 122, 0, 0.25)';
        ring.style.filter = 'blur(0.3px)';
      } else {
        ring.style.width = '22px';
        ring.style.height = '22px';
        ring.style.backgroundColor = 'rgba(255, 122, 0, 0.05)';
        ring.style.borderColor = 'rgba(255, 122, 0, 0.35)';
        ring.style.boxShadow = '0 0 12px rgba(255, 122, 0, 0.08), inset 0 0 4px rgba(255, 122, 0, 0.02)';
        ring.style.filter = 'blur(0.6px)';
      }
    };

    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    // Manage Magnetic Button Effects
    const updateMagneticElements = () => {
      const selectors = 'button, .btn, .group-magnetic, a.inline-flex';
      return Array.from(document.querySelectorAll(selectors)) as HTMLElement[];
    };

    let magneticElements = updateMagneticElements();
    
    // Watch for dynamic DOM insertions (like modals opening)
    const domObserver = new MutationObserver(() => {
      magneticElements = updateMagneticElements();
    });
    domObserver.observe(document.body, { childList: true, subtree: true });

    // Magnetic loop triggered on mouse move
    const applyMagneticPull = (e: MouseEvent) => {
      const mX = e.clientX;
      const mY = e.clientY;

      magneticElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = mX - centerX;
        const dy = mY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const activeRange = 90; // Subtle magnetic trigger threshold

        if (dist < activeRange) {
          // Linear decay pull force
          const intensity = (activeRange - dist) / activeRange;
          
          // Max 3.5px pull for premium subtle feeling
          const pullX = dx * intensity * 0.12;
          const pullY = dy * intensity * 0.12;

          el.style.transform = `translate3d(${pullX}px, ${pullY}px, 0)`;
          el.style.transition = 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)';
        } else if (el.style.transform) {
          el.style.transform = '';
          el.style.transition = 'transform 0.45s cubic-bezier(0.25, 1, 0.5, 1)';
        }
      });
    };

    window.addEventListener('mousemove', applyMagneticPull, { passive: true });

    // Cursor position smoothing loop
    let animId: number;
    const updateCursor = () => {
      if (!isTabActiveRef.current) {
        animId = requestAnimationFrame(updateCursor);
        return;
      }

      // Smooth easing trailing math (lerp) - 0.15 for responsive fluid trail
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      // Access current mouse coords in our particle simulation
      mouseRef.current.x = mouseX;
      mouseRef.current.y = mouseY;

      // GPU accelerated transforms
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      animId = requestAnimationFrame(updateCursor);
    };

    updateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousemove', applyMagneticPull);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      domObserver.disconnect();
      cancelAnimationFrame(animId);
      
      // Clean up dynamic elements from document.body on unmount
      if (document.body.contains(dot)) {
        document.body.removeChild(dot);
      }
      if (document.body.contains(ring)) {
        document.body.removeChild(ring);
      }

      // Clear inline magnetic offsets on exit
      magneticElements.forEach((el) => {
        el.style.transform = '';
        el.style.transition = '';
      });
    };
  }, [isTouchDevice]);

  // 3. Canvas Ambient Particles System Hook
  useEffect(() => {
    if (!isVisible) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Multi-device responsive particle budgeting & hardware capability scale
    let maxParticles = 60; // Default Mid-tier
    if (deviceTier === 'high') {
      maxParticles = 120;
    } else if (deviceTier === 'low') {
      maxParticles = 15;
    }

    interface Particle {
      x: number;
      y: number;
      baseSpeedX: number;
      baseSpeedY: number;
      vx: number;
      vy: number;
      size: number;
      baseAlpha: number;
      alpha: number;
      pulsePhase: number;
      pulseSpeed: number;
      color: string;
      glowActive: boolean;
      glowProgress: number;
      glowSize: number;
      glowSpeed: number;
      offsetX: number;
      offsetY: number;
    }

    const particles: Particle[] = [];

    // Horizon Palette variations: glowing warm embers, soft gold, warm ambers
    const colors = [
      'rgba(255, 122, 0, ',  // Horizon Orange #ff7a00
      'rgba(245, 158, 11, ',  // Warm Amber
      'rgba(217, 119, 6, ',   // Deep Gold
      'rgba(253, 186, 116, ', // Soft Peach / Golden highlight
    ];

    for (let i = 0; i < maxParticles; i++) {
      const baseAlpha = 0.10 + Math.random() * 0.25; // Keep it low opacity to never compete with text
      const colorIndex = Math.floor(Math.random() * colors.length);
      
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        baseSpeedX: (Math.random() - 0.5) * 0.15,
        baseSpeedY: (Math.random() - 0.5) * 0.2 - 0.08, // Soft upward drift bias
        vx: 0,
        vy: 0,
        size: 0.6 + Math.random() * 1.4,
        baseAlpha: baseAlpha,
        alpha: baseAlpha,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.008 + Math.random() * 0.012,
        color: colors[colorIndex],
        glowActive: false,
        glowProgress: 0,
        glowSize: 0,
        glowSpeed: 0,
        offsetX: 0,
        offsetY: 0
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let animationFrameId: number;
    let lastScrollY = window.scrollY;

    const render = () => {
      // Pause drawing computations if page tab is inactive or hidden
      if (!isTabActiveRef.current) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // --- Draw Smooth Cinematic Mouse Trail ---
      if (!prefersReducedMotionRef.current && trailPointsRef.current.length > 0) {
        const now = Date.now();
        // Keep trail items representing the last 300ms
        trailPointsRef.current = trailPointsRef.current.filter(p => now - p.time < 300);

        for (let i = 0; i < trailPointsRef.current.length; i++) {
          const pt = trailPointsRef.current[i];
          const age = now - pt.time;
          const lifeFactor = Math.max(0, 1 - age / 300); // 1.0 (new) down to 0.0 (expired)

          // Soft glowing comet circles fading continuously
          const intensity = lifeFactor * 0.12;
          const trailSize = 15 * lifeFactor;

          if (intensity > 0.01 && trailSize > 0.5 && isFinite(pt.x) && isFinite(pt.y)) {
            const trailGlow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, trailSize);
            trailGlow.addColorStop(0, `rgba(255, 122, 0, ${intensity})`);
            trailGlow.addColorStop(0.5, `rgba(245, 158, 11, ${intensity * 0.4})`);
            trailGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

            ctx.fillStyle = trailGlow;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, trailSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      const currentScrollY = window.scrollY;
      const scrollDiff = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      // Get real-time mouse coordinate trackers
      const mouse = mouseRef.current;

      // Draw and update each particle
      particles.forEach((p) => {
        // Continuous upward base movement
        p.vx = p.baseSpeedX;
        p.vy = p.baseSpeedY;

        // Interactive Cursor Reactions (Repel & Brighten)
        const dx = mouse.targetX - p.x;
        const dy = mouse.targetY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repelRadius = 130;

        if (dist < repelRadius && dist > 0.5 && !isTouchDevice) {
          const force = (repelRadius - dist) / repelRadius;
          
          // Push particles gently away (guarded against division by zero)
          const repelX = -(dx / dist) * force * 12;
          const repelY = -(dy / dist) * force * 12;

          // Target offsets smoothly
          p.offsetX += (repelX - p.offsetX) * 0.08;
          p.offsetY += (repelY - p.offsetY) * 0.08;

          // Brighten up dynamically near the cursor
          p.alpha = Math.min(p.baseAlpha * 2.0, 0.6);
        } else {
          // Elastic recovery to baseline trajectory
          p.offsetX += (0 - p.offsetX) * 0.05;
          p.offsetY += (0 - p.offsetY) * 0.05;
          
          // Natural soft pulsing alpha cycle
          p.pulsePhase += p.pulseSpeed;
          p.alpha = p.baseAlpha + Math.sin(p.pulsePhase) * 0.12 * p.baseAlpha;
        }

        // Apply velocities
        p.x += p.vx;
        p.y += p.vy;

        // Parallax scroll shift: particles move slower than content
        const parallaxStrength = 0.35;
        p.y += (isFinite(scrollDiff) ? scrollDiff : 0) * parallaxStrength;

        // Infinite viewport wrap-around logic
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Rendered positions including reactive spring offsets (strictly validated for finite numbers)
        if (!isFinite(p.offsetX)) p.offsetX = 0;
        if (!isFinite(p.offsetY)) p.offsetY = 0;
        if (!isFinite(p.x)) p.x = Math.random() * width;
        if (!isFinite(p.y)) p.y = Math.random() * height;

        const renderX = p.x + p.offsetX;
        const renderY = p.y + p.offsetY;

        // Dynamically fade out particles as they approach viewport edges to prevent clipping or sticking at margins
        const edgeMargin = 30;
        let edgeAlphaFactor = 1;
        if (renderX < edgeMargin) edgeAlphaFactor *= (renderX / edgeMargin);
        else if (renderX > width - edgeMargin) edgeAlphaFactor *= ((width - renderX) / edgeMargin);
        if (renderY < edgeMargin) edgeAlphaFactor *= (renderY / edgeMargin);
        else if (renderY > height - edgeMargin) edgeAlphaFactor *= ((height - renderY) / edgeMargin);
        
        edgeAlphaFactor = Math.max(0, Math.min(1, edgeAlphaFactor));
        const finalAlpha = p.alpha * edgeAlphaFactor;

        // Skip rendering completely if particle is outside or completely transparent
        if (finalAlpha <= 0.005) return;

        // Randomly trigger luxurious expanding "soft background ember glow" (only on high/mid end)
        if (deviceTier !== 'low' && !p.glowActive && Math.random() < 0.0002) {
          p.glowActive = true;
          p.glowProgress = 0;
          p.glowSize = p.size * (6 + Math.random() * 8);
          p.glowSpeed = 0.003 + Math.random() * 0.005;
        }

        // Draw soft halo glow first if active
        if (p.glowActive && isFinite(renderX) && isFinite(renderY)) {
          p.glowProgress += p.glowSpeed;
          if (p.glowProgress >= 1) {
            p.glowActive = false;
          } else {
            const auraSize = p.glowSize * (1 + p.glowProgress * 1.3);
            const auraAlpha = (1 - p.glowProgress) * 0.20 * finalAlpha;
            
            if (isFinite(auraSize) && auraSize > 0 && isFinite(p.size) && p.size > 0) {
              const radialGlow = ctx.createRadialGradient(
                renderX, renderY, p.size,
                renderX, renderY, auraSize
              );
              radialGlow.addColorStop(0, `rgba(255, 122, 0, ${auraAlpha})`);
              radialGlow.addColorStop(0.4, `rgba(245, 158, 11, ${auraAlpha * 0.3})`);
              radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
              
              ctx.fillStyle = radialGlow;
              ctx.beginPath();
              ctx.arc(renderX, renderY, auraSize, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Draw primary core particle with soft radial gradient
        if (isFinite(renderX) && isFinite(renderY) && isFinite(p.size) && p.size > 0) {
          const coreGradient = ctx.createRadialGradient(
            renderX, renderY, 0,
            renderX, renderY, p.size * 2
          );
          coreGradient.addColorStop(0, `${p.color}${finalAlpha})`);
          coreGradient.addColorStop(1, `${p.color}0)`);

          ctx.fillStyle = coreGradient;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.size * 2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, deviceTier]);

  if (!isVisible) return null;

  return (
    <>
      {/* Subtle Ambient Parallax Canvas behind all page elements to prevent text overlaps */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[1] select-none opacity-85 transition-opacity duration-1000"
        style={{ mixBlendMode: 'screen' }}
      />
    </>
  );
}

