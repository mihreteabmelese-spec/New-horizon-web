import React, { useEffect, useRef, useState } from 'react';

export default function PremiumAmbientVisuals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [deviceTier, setDeviceTier] = useState<'low' | 'mid' | 'high'>('mid');

  // Fast direct ref storage - zero React re-renders during pointer movement
  const pointerRef = useRef({
    x: -100,
    y: -100,
    targetX: -100,
    targetY: -100,
    hasMoved: false,
    isHoveringInteractive: false,
  });

  const isTabActiveRef = useRef(true);
  const prefersReducedMotionRef = useRef(false);
  const trailPointsRef = useRef<{ x: number; y: number; time: number }[]>([]);

  // 1. Hardware capability detection & device profiling
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    prefersReducedMotionRef.current = prefersReducedMotion;

    // Detect touch / coarse pointer
    const hasTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    setIsTouchDevice(hasTouch);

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

    const startTimer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    const handleVisibilityChange = () => {
      isTabActiveRef.current = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange, { passive: true });

    return () => {
      clearTimeout(startTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // 2. Master Optimized Animation Loop
  useEffect(() => {
    if (!isVisible || typeof window === 'undefined' || isTouchDevice) return;

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;

    let width = canvas ? (canvas.width = window.innerWidth) : window.innerWidth;
    let height = canvas ? (canvas.height = window.innerHeight) : window.innerHeight;

    // Create cursor elements on body
    const dot = document.createElement('div');
    const ring = document.createElement('div');

    dot.style.cssText = `
      position: fixed;
      top: -4px;
      left: -4px;
      width: 8px;
      height: 8px;
      background-color: #ff7a00;
      border-radius: 50%;
      border: 1px solid #ffffff;
      pointer-events: none;
      z-index: 2147483647;
      box-shadow: 0 0 12px #ff7a00, 0 0 20px rgba(255, 122, 0, 0.8);
      will-change: transform;
      display: none;
      opacity: 1;
      transform: translate3d(-100px, -100px, 0);
    `;

    ring.style.cssText = `
      position: fixed;
      top: -11px;
      left: -11px;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 1px solid rgba(255, 122, 0, 0.35);
      background-color: rgba(255, 122, 0, 0.05);
      pointer-events: none;
      z-index: 2147483646;
      box-shadow: 0 0 12px rgba(255, 122, 0, 0.08), inset 0 0 4px rgba(255, 122, 0, 0.02);
      will-change: transform, width, height, background-color, border-color, box-shadow;
      transition: width 0.25s cubic-bezier(0.16, 1, 0.3, 1), height 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease-out;
      filter: blur(0.6px);
      display: none;
      opacity: 1;
      transform: translate3d(-100px, -100px, 0);
    `;

    document.body.appendChild(dot);
    document.body.appendChild(ring);

    // Passive PointerMove Listener - ONLY records pointer target position with O(1) complexity
    const handlePointerMove = (e: PointerEvent) => {
      const p = pointerRef.current;
      const x = e.clientX;
      const y = e.clientY;

      p.targetX = x;
      p.targetY = y;

      if (!p.hasMoved) {
        p.hasMoved = true;
        p.x = x;
        p.y = y;
        dot.style.display = 'block';
        ring.style.display = 'block';
        dot.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        ring.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }
    };

    // Passive PointerOver Listener - checks interactive elements ONCE on element boundaries
    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target) {
        pointerRef.current.isHoveringInteractive = !!target.closest(
          'a, button, .btn, .interactive-card, [role="button"], input, select, textarea, .tech-badge, .cursor-pointer, .hover-glow-trigger, .group-magnetic'
        );
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });

    // Hide/show cursor when mouse leaves/enters viewport
    const handlePointerLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const handlePointerEnter = () => {
      if (pointerRef.current.hasMoved) {
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    };

    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });
    document.addEventListener('mouseenter', handlePointerEnter, { passive: true });

    // Magnetic pull caching (stores page absolute coordinates)
    interface MagneticItem {
      el: HTMLElement;
      pageCenterX: number;
      pageCenterY: number;
      isPulled: boolean;
    }

    let magneticItems: MagneticItem[] = [];

    const updateMagneticCache = () => {
      const scrollX = window.scrollX || window.pageXOffset || 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;

      // Reset active transforms before measuring to avoid corrupting base center positions
      magneticItems.forEach((item) => {
        if (item.isPulled) {
          item.el.style.transform = '';
          item.isPulled = false;
        }
      });

      const selectors = 'button, .btn, .group-magnetic, a.inline-flex';
      const els = Array.from(document.querySelectorAll(selectors)) as HTMLElement[];

      magneticItems = els.map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          el,
          pageCenterX: rect.left + scrollX + rect.width / 2,
          pageCenterY: rect.top + scrollY + rect.height / 2,
          isPulled: false,
        };
      });
    };

    updateMagneticCache();

    // Debounced cache refresh on resize/scroll
    let resizeTimer: any = null;
    const handleResizeOrScroll = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
      if (!resizeTimer) {
        resizeTimer = setTimeout(() => {
          updateMagneticCache();
          resizeTimer = null;
        }, 200);
      }
    };

    window.addEventListener('resize', handleResizeOrScroll, { passive: true });
    window.addEventListener('scroll', handleResizeOrScroll, { passive: true });

    // Observer for DOM structure changes (debounced)
    let domObsTimer: any = null;
    const domObserver = new MutationObserver(() => {
      if (!domObsTimer) {
        domObsTimer = setTimeout(() => {
          updateMagneticCache();
          domObsTimer = null;
        }, 300);
      }
    });
    domObserver.observe(document.body, { childList: true, subtree: true });

    // Magnetic Pull Logic inside RAF loop - ZERO transition conflict
    const activeRange = 85;
    const activeRangeSq = activeRange * activeRange;

    const applyMagneticPull = (mX: number, mY: number) => {
      const scrollX = window.scrollX || window.pageXOffset || 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;

      for (let i = 0; i < magneticItems.length; i++) {
        const item = magneticItems[i];
        const viewportCenterX = item.pageCenterX - scrollX;
        const viewportCenterY = item.pageCenterY - scrollY;

        const dx = mX - viewportCenterX;
        const dy = mY - viewportCenterY;
        const distSq = dx * dx + dy * dy;

        if (distSq < activeRangeSq) {
          const dist = Math.sqrt(distSq);
          const intensity = (activeRange - dist) / activeRange;
          const pullX = dx * intensity * 0.14;
          const pullY = dy * intensity * 0.14;

          // Remove transition during active JS drag so it moves instantly without fighting
          if (!item.isPulled) {
            item.el.style.transition = 'none';
            item.isPulled = true;
          }
          item.el.style.transform = `translate3d(${pullX.toFixed(2)}px, ${pullY.toFixed(2)}px, 0)`;
        } else if (item.isPulled) {
          // Smoothly snap back on release
          item.el.style.transition = 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)';
          item.el.style.transform = '';
          item.isPulled = false;
        }
      }
    };

    // Particle budgeting
    let maxParticles = 40;
    if (deviceTier === 'high') maxParticles = 75;
    else if (deviceTier === 'low') maxParticles = 12;

    interface Particle {
      x: number;
      y: number;
      baseSpeedX: number;
      baseSpeedY: number;
      size: number;
      baseAlpha: number;
      alpha: number;
      pulsePhase: number;
      pulseSpeed: number;
      color: string;
      offsetX: number;
      offsetY: number;
    }

    const particles: Particle[] = [];
    const colors = [
      '#ff7a00',
      '#f59e0b',
      '#d97706',
      '#fdba74',
    ];

    for (let i = 0; i < maxParticles; i++) {
      const baseAlpha = 0.12 + Math.random() * 0.25;
      const colorIndex = Math.floor(Math.random() * colors.length);

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        baseSpeedX: (Math.random() - 0.5) * 0.15,
        baseSpeedY: (Math.random() - 0.5) * 0.2 - 0.08,
        size: 0.8 + Math.random() * 1.4,
        baseAlpha,
        alpha: baseAlpha,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.008 + Math.random() * 0.012,
        color: colors[colorIndex],
        offsetX: 0,
        offsetY: 0,
      });
    }

    let animationFrameId: number;
    let lastTime = performance.now();
    let prevHoverState = false;

    // MASTER RAF RENDER LOOP
    const render = (time: number) => {
      if (!isTabActiveRef.current) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const delta = Math.min((time - lastTime) / 16.667, 2.5);
      lastTime = time;

      const p = pointerRef.current;

      if (p.hasMoved) {
        const dx = p.targetX - p.x;
        const dy = p.targetY - p.y;
        const distSq = dx * dx + dy * dy;

        // Dot tracks 1:1 with physical pointer position for absolute zero-latency response
        dot.style.transform = `translate3d(${p.targetX.toFixed(2)}px, ${p.targetY.toFixed(2)}px, 0)`;

        // Ring follows with high-responsiveness lerp. When distance is negligible (< 0.01px²), snap 1:1 immediately
        // This eliminates sticking, subpixel drift, and delayed catch-up jumps when movement resumes
        if (distSq < 0.01) {
          p.x = p.targetX;
          p.y = p.targetY;
        } else {
          const lerpFactor = 1 - Math.pow(1 - 0.75, delta);
          p.x += dx * lerpFactor;
          p.y += dy * lerpFactor;
        }

        ring.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;

        // Toggle hover expansion cleanly only on state change
        if (p.isHoveringInteractive !== prevHoverState) {
          prevHoverState = p.isHoveringInteractive;
          if (p.isHoveringInteractive) {
            ring.style.width = '46px';
            ring.style.height = '46px';
            ring.style.top = '-23px';
            ring.style.left = '-23px';
            ring.style.backgroundColor = 'rgba(255, 122, 0, 0.16)';
            ring.style.borderColor = 'rgba(255, 122, 0, 0.75)';
            ring.style.boxShadow = '0 0 28px rgba(255, 122, 0, 0.50), inset 0 0 10px rgba(255, 122, 0, 0.25)';
            ring.style.filter = 'blur(0.3px)';
          } else {
            ring.style.width = '22px';
            ring.style.height = '22px';
            ring.style.top = '-11px';
            ring.style.left = '-11px';
            ring.style.backgroundColor = 'rgba(255, 122, 0, 0.05)';
            ring.style.borderColor = 'rgba(255, 122, 0, 0.35)';
            ring.style.boxShadow = '0 0 12px rgba(255, 122, 0, 0.08), inset 0 0 4px rgba(255, 122, 0, 0.02)';
            ring.style.filter = 'blur(0.6px)';
          }
        }

        // Apply magnetic pull
        if (magneticItems.length > 0) {
          applyMagneticPull(p.targetX, p.targetY);
        }
      }

      // Render Canvas Ambient Effects
      if (ctx && canvas) {
        ctx.clearRect(0, 0, width, height);

        // Trail Points (recorded smoothly in RAF)
        if (!prefersReducedMotionRef.current && p.hasMoved) {
          const now = Date.now();
          const points = trailPointsRef.current;
          
          const lastPt = points[points.length - 1];
          if (!lastPt || Math.hypot(p.targetX - lastPt.x, p.targetY - lastPt.y) > 8) {
            points.push({ x: p.targetX, y: p.targetY, time: now });
            if (points.length > 15) points.shift();
          }

          for (let i = points.length - 1; i >= 0; i--) {
            const pt = points[i];
            const age = now - pt.time;
            if (age >= 250) continue;

            const lifeFactor = (250 - age) / 250;
            const intensity = lifeFactor * 0.12;
            const trailSize = 12 * lifeFactor;

            if (intensity > 0.01 && trailSize > 0.5) {
              ctx.fillStyle = `rgba(255, 122, 0, ${intensity})`;
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, trailSize, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Ambient Particles
        for (let i = 0; i < particles.length; i++) {
          const particle = particles[i];

          const dx = p.targetX - particle.x;
          const dy = p.targetY - particle.y;
          const distSq = dx * dx + dy * dy;
          const repelRadius = 120;
          const repelRadiusSq = repelRadius * repelRadius;

          if (distSq < repelRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (repelRadius - dist) / repelRadius;
            const repelX = -(dx / dist) * force * 10;
            const repelY = -(dy / dist) * force * 10;

            particle.offsetX += (repelX - particle.offsetX) * 0.1;
            particle.offsetY += (repelY - particle.offsetY) * 0.1;
            particle.alpha = Math.min(particle.baseAlpha * 1.8, 0.55);
          } else {
            particle.offsetX += (0 - particle.offsetX) * 0.05;
            particle.offsetY += (0 - particle.offsetY) * 0.05;
            particle.pulsePhase += particle.pulseSpeed * delta;
            particle.alpha = particle.baseAlpha + Math.sin(particle.pulsePhase) * 0.12 * particle.baseAlpha;
          }

          particle.x += particle.baseSpeedX * delta;
          particle.y += particle.baseSpeedY * delta;

          if (particle.x < 0) particle.x = width;
          if (particle.x > width) particle.x = 0;
          if (particle.y < 0) particle.y = height;
          if (particle.y > height) particle.y = 0;

          const renderX = particle.x + particle.offsetX;
          const renderY = particle.y + particle.offsetY;

          ctx.globalAlpha = Math.max(0, Math.min(1, particle.alpha));
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          ctx.arc(renderX, renderY, particle.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('resize', handleResizeOrScroll);
      window.removeEventListener('scroll', handleResizeOrScroll);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('mouseenter', handlePointerEnter);
      domObserver.disconnect();
      if (resizeTimer) clearTimeout(resizeTimer);
      if (domObsTimer) clearTimeout(domObsTimer);
      cancelAnimationFrame(animationFrameId);

      if (dot && document.body.contains(dot)) {
        document.body.removeChild(dot);
      }
      if (ring && document.body.contains(ring)) {
        document.body.removeChild(ring);
      }

      magneticItems.forEach((item) => {
        item.el.style.transform = '';
        item.el.style.transition = '';
      });
    };
  }, [isVisible, isTouchDevice, deviceTier]);

  if (!isVisible) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1] select-none opacity-85 transition-opacity duration-1000"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

