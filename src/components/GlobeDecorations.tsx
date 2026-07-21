import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp, Award, Code, Terminal, Cpu } from 'lucide-react';

/**
 * Animated background effects to place behind LeftFloatingCard and RightFloatingCard.
 * High-performance, pure CSS animations, low opacity to remain premium and elegant.
 */
export const CardUnderlayEffects = ({ align }: { align: 'left' | 'right' }) => {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none select-none overflow-visible hidden lg:block">
      {/* Expanding Soft Light Rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-orange-500/10 animate-premium-ring-1 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-blue-500/5 animate-premium-ring-2 pointer-events-none" />

      {/* Gentle Floating Sparks & Glows */}
      <div className="absolute left-[10%] bottom-0 w-1.5 h-1.5 rounded-full bg-orange-400/40 blur-[0.5px] animate-premium-rise-1" />
      <div className="absolute right-[20%] bottom-4 w-2 h-2 rounded-full bg-blue-400/35 blur-[1px] animate-premium-rise-2" />
      <div className="absolute left-[40%] bottom-2 w-1 h-1 rounded-full bg-orange-300/40 blur-[0.5px] animate-premium-rise-3" />

      {/* Subtle Energy Waves */}
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-orange-500/5 to-transparent blur-md opacity-60 animate-premium-wave" />

      {/* Glowing Soft Orb Backdrop */}
      <div className={`absolute -inset-12 rounded-full blur-[60px] opacity-25 pointer-events-none -z-20 ${
        align === 'left' 
          ? 'bg-gradient-to-tr from-orange-500/15 via-transparent to-transparent' 
          : 'bg-gradient-to-tl from-blue-500/15 via-transparent to-transparent'
      }`} />
    </div>
  );
};

/**
 * "Our Vision" Card
 * Positioned on the LEFT side of the globe.
 */
export const VisionCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="hidden lg:block lg:absolute lg:top-12 lg:-left-56 xl:-left-72 w-[240px] xl:w-[260px] rounded-[20px] border border-orange-500/15 bg-black/60 backdrop-blur-xl p-5 shadow-2xl z-20 pointer-events-none select-none animate-premium-float-slow"
    >
      {/* Top micro border-accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
      
      {/* Title */}
      <div className="text-[10px] text-orange-400 font-mono font-semibold uppercase tracking-widest mb-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
        Our Vision
      </div>
      
      {/* Mission statement */}
      <p className="text-[11px] text-white/70 leading-relaxed font-geist mb-4 font-normal">
        To forge high-performance, immersive digital experiences that elevate brand authority, drive massive user engagement, and set new engineering benchmarks.
      </p>

      {/* Small Animated Pillar Icons */}
      <div className="border-t border-white/5 pt-3.5 space-y-2.5">
        <div className="flex items-center gap-2.5 group">
          <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 flex items-center justify-center transition-all duration-300">
            <Lightbulb className="w-3.5 h-3.5 animate-pulse" />
          </div>
          <div>
            <div className="text-[10px] font-semibold text-white/90">Innovation First</div>
            <div className="text-[9px] text-white/40">Pushing web boundaries</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center transition-all duration-300">
            <TrendingUp className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-semibold text-white/90">Scalable Growth</div>
            <div className="text-[9px] text-white/40">Architected for longevity</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center transition-all duration-300">
            <Award className="w-3.5 h-3.5" />
          </div>
          <div>
            <div className="text-[10px] font-semibold text-white/90">Pristine Quality</div>
            <div className="text-[9px] text-white/40">Zero compromises on UI/UX</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * "Our Coding Knowledge" Card
 * Positioned on the RIGHT side of the globe.
 */
export const CodingKnowledgeCard = () => {
  const techs = [
    { name: 'React', icon: '⚛', color: 'text-sky-400' },
    { name: 'Next.js', icon: '▲', color: 'text-white' },
    { name: 'TypeScript', icon: 'TS', color: 'text-blue-400' },
    { name: 'Node.js', icon: '⬢', color: 'text-green-400' },
    { name: 'Cloudflare', icon: '☁', color: 'text-orange-400' },
    { name: 'Tailwind', icon: '≈', color: 'text-cyan-400' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="hidden lg:block lg:absolute lg:top-12 lg:-right-56 xl:-right-72 w-[240px] xl:w-[260px] rounded-[20px] border border-blue-500/15 bg-black/60 backdrop-blur-xl p-5 shadow-2xl z-20 pointer-events-none select-none animate-premium-float-reverse"
    >
      {/* Top micro border-accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Floating Code Snippet Overlay at the background */}
      <div className="absolute right-4 bottom-4 font-mono text-[8px] text-blue-400/15 opacity-60 leading-normal select-none pointer-events-none animate-premium-text-scroll">
        <pre>{`const app = createServer();\nawait app.deploy();`}</pre>
      </div>

      {/* Title */}
      <div className="text-[10px] text-blue-400 font-mono font-semibold uppercase tracking-widest mb-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        Coding Knowledge
      </div>

      <p className="text-[11px] text-white/70 leading-relaxed font-geist mb-4 font-normal">
        We execute with the bleeding edge tech ecosystem, crafting production-grade apps that scale infinitely.
      </p>

      {/* Stack Grid */}
      <div className="grid grid-cols-2 gap-2 mt-2">
        {techs.map((tech) => (
          <div 
            key={tech.name}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 shadow-sm transition-all duration-300"
          >
            <span className={`text-[10px] font-bold ${tech.color}`}>
              {tech.icon}
            </span>
            <span className="text-[9px] font-mono text-white/60 font-medium">
              {tech.name}
            </span>
          </div>
        ))}
      </div>

      {/* Developer Theme Mini-Indicator */}
      <div className="border-t border-white/5 mt-4 pt-3 flex items-center justify-between text-[9px] text-white/35 font-mono">
        <span className="flex items-center gap-1">
          <Terminal className="w-3 h-3 text-blue-400/50" />
          60 FPS Target
        </span>
        <span className="flex items-center gap-1">
          <Cpu className="w-3 h-3 text-orange-400/50" />
          Full-Stack ready
        </span>
      </div>
    </motion.div>
  );
};
