import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, Check, ArrowRight
} from 'lucide-react';

interface DeveloperPortfolioProps {
  onOpenModal: (packageName?: string) => void;
}

export default function DeveloperPortfolio({ onOpenModal }: DeveloperPortfolioProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const techStack = [
    { name: 'React', color: 'border-cyan-500/20 text-cyan-400 bg-cyan-950/20' },
    { name: 'TypeScript', color: 'border-blue-500/20 text-blue-400 bg-blue-950/20' },
    { name: 'JavaScript', color: 'border-yellow-500/20 text-yellow-400 bg-yellow-950/20' },
    { name: 'Tailwind CSS', color: 'border-sky-500/20 text-sky-400 bg-sky-950/20' },
    { name: 'Framer Motion', color: 'border-pink-500/20 text-pink-400 bg-pink-950/20' },
    { name: 'Cloudflare', color: 'border-orange-500/20 text-orange-400 bg-orange-950/20' },
    { name: 'Node.js', color: 'border-green-500/20 text-green-400 bg-green-950/20' },
    { name: 'HTML5', color: 'border-orange-500/20 text-orange-400 bg-orange-950/20' },
    { name: 'CSS3', color: 'border-blue-500/20 text-blue-400 bg-blue-950/20' },
    { name: 'Vite', color: 'border-purple-500/20 text-purple-400 bg-purple-950/20' },
    { name: 'Git', color: 'border-red-500/20 text-red-400 bg-red-950/20' },
    { name: 'GitHub', color: 'border-neutral-500/20 text-neutral-300 bg-neutral-900/20' },
    { name: 'Responsive Design', color: 'border-indigo-500/20 text-indigo-400 bg-indigo-950/20' },
    { name: 'Accessibility', color: 'border-emerald-500/20 text-emerald-400 bg-emerald-950/20' },
    { name: 'Technical SEO', color: 'border-teal-500/20 text-teal-400 bg-teal-950/20' },
  ];

  const highlights = [
    'Lightning Fast Performance',
    'Premium UI/UX',
    'Mobile First',
    'SEO Optimized',
    'WCAG Accessible',
    'Modern Animations',
    'Cloudflare Deployment',
    'Responsive Design',
    'Clean Code'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section 
      ref={sectionRef} 
      id="work" 
      className="py-24 relative overflow-hidden bg-[#030305]/40 border-b border-white/5 z-10"
    >
      {/* Subtle background grids */}
      <div className="absolute inset-0 bg-radial-grid opacity-10 pointer-events-none z-0"></div>
      
      {/* Soft animated background radial glows */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.03, 0.05, 0.03],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-orange-500/5 to-blue-500/5 rounded-full blur-[140px] pointer-events-none -z-10"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Section Heading & Introduction */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          
          {/* Glowing ribbon and floating badge reveal */}
          <div className="relative mb-6 inline-flex items-center justify-center min-h-[44px] px-16 overflow-visible">
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.6, duration: 0.4, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 text-[11px] uppercase tracking-wider font-semibold text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.06)]"
            >
              👨‍💻 Meet Our Lead Developer
            </motion.div>

            {/* Glowing sweep ribbon matching Horizon's branding */}
            <motion.div
              initial={{ left: "-15%", right: "115%", opacity: 0 }}
              whileInView={{ 
                left: ["-15%", "115%"],
                right: ["115%", "-15%"],
                opacity: [0, 1, 1, 0]
              }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.3, ease: "easeInOut" }}
              className="absolute top-1/2 -translate-y-1/2 h-[1.5px] bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_8px_rgba(249,115,22,0.5)] pointer-events-none"
              style={{ width: "90px" }}
            />
          </div>

          {/* Title Reveal - Words rise up seamlessly */}
          <h2 className="text-4xl sm:text-5xl font-medium font-geist tracking-tight text-white mb-6 pb-1 flex flex-wrap justify-center gap-x-2 gap-y-1.5">
            {"Meet the Developer Who Will Build Your Website".split(" ").map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden py-1">
                <motion.span
                  initial={{ y: "100%", opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.8 + idx * 0.05,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="inline-block bg-clip-text text-transparent bg-gradient-to-b from-white via-white/95 to-white/75"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.5, ease: "easeOut" }}
            className="text-lg text-white/60 leading-relaxed font-geist mb-4"
          >
            Behind every successful project is a developer committed to <span className="text-orange-400 font-medium">lightning-fast performance</span>, modern design, accessibility, and exceptional <span className="text-orange-400 font-medium">digital experiences</span>.
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.7, ease: "easeOut" }}
            className="text-base text-white/40 leading-relaxed font-geist"
          >
            Explore the personal <span className="text-orange-400 font-medium">portfolio</span> of our founder and lead developer to see the quality, creativity, and technical expertise that powers every Horizon Web project.
          </motion.p>
        </div>

        {/* Premium storytelling card / bento dossier structure */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent border border-white/5 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-md overflow-hidden p-8 md:p-12"
        >
          {/* Subtle internal atmospheric glows inside the card */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#4FD1FF]/5 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#FF7A00]/5 rounded-full blur-[100px] pointer-events-none"></div>

          {/* Premium layout grid inside the profile card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 relative z-10">
            
            {/* Left Column: Bio Details, Stats and CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              {/* Lead Dev badge rating */}
              <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-orange-400 text-xs font-medium font-geist mb-5">
                <div className="flex text-orange-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-orange-400 stroke-none" />
                  ))}
                </div>
                <span className="text-white font-semibold ml-1">Lead Developer</span>
              </div>

              {/* Developer identity headers */}
              <h3 className="text-3xl sm:text-4xl font-semibold font-geist text-white tracking-tight leading-none mb-1">
                Mihreteab Melese
              </h3>
              
              <p className="text-sm font-semibold text-orange-400 tracking-wider font-geist uppercase mb-6">
                <span className="text-orange-400">Founder</span> & <span className="text-orange-400">Lead Web Developer</span>
              </p>

              {/* Bio block with precise visual emphasis on important keywords */}
              <p className="text-white/60 text-sm md:text-base leading-relaxed font-geist mb-8">
                At <span className="text-orange-400 font-medium">Horizon Web Development</span>, every <span className="text-orange-400 font-medium">beautiful website</span> is personally designed and engineered with a focus on <span className="text-orange-400 font-medium">lightning-fast performance</span>, modern aesthetics, accessibility, <span className="text-orange-400 font-medium">technical SEO</span>, <span className="text-orange-400 font-medium">security</span>, and conversion-driven user experiences. Explore the lead developer's <span className="text-orange-400 font-medium">portfolio</span> to see real projects, advanced UI systems, and production-quality craftsmanship built to the <span className="text-orange-400 font-medium">highest professional standards</span> to earn your <span className="text-orange-400 font-medium">customers' trust</span> and drive business <span className="text-orange-400 font-medium">growth</span>.
              </p>

              {/* Double CTA Button group */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <motion.a 
                  href="https://mihreteab-portfolio.horizonweb.workers.dev/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-orange-500 text-black font-semibold text-sm transition-all duration-300 overflow-hidden shadow-[0_4px_20px_rgba(249,115,22,0.15)] hover:bg-orange-400"
                  whileHover="hover"
                  initial="initial"
                  animate="initial"
                  variants={{
                    hover: {
                      y: -2,
                      boxShadow: "0 10px 25px rgba(249, 115, 22, 0.45)",
                    }
                  }}
                >
                  <span className="relative z-10 font-geist tracking-wide">View My Portfolio</span>
                  <motion.span
                    className="relative z-10 flex items-center justify-center"
                    variants={{
                      initial: { x: 0 },
                      hover: { x: 4 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                  {/* Soft internal gradient shine */}
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </motion.a>

                <button 
                  onClick={() => onOpenModal('Business Pro')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition duration-300 text-sm font-semibold text-white"
                >
                  Start Your Project
                </button>
              </div>

            </div>

            {/* Right Column: Expertise tags & Architecture Checklist */}
            <div className="lg:col-span-5 flex flex-col justify-center lg:border-l lg:border-white/5 lg:pl-10">
              
              {/* Tech stack badge cloud */}
              <div className="mb-8">
                <h4 className="text-xs font-semibold text-white/40 tracking-wider uppercase font-mono mb-3">
                  Expertise & Technologies
                </h4>
                <motion.div 
                  className="flex flex-wrap gap-1.5"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {techStack.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      variants={itemVariants}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium font-mono border ${tech.color} hover:scale-105 hover:bg-opacity-30 transition-all`}
                    >
                      {tech.name}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Architecture Checklist */}
              <div className="border-t border-white/5 pt-6">
                <h4 className="text-xs font-semibold text-white/40 tracking-wider uppercase font-mono mb-4">
                  Architecture Principles
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {highlights.map((feat, idx) => (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      key={idx} 
                      className="flex items-center gap-2.5"
                    >
                      <div className="w-4 h-4 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/20 text-orange-400 shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className="text-xs text-white/80 font-geist font-medium">{feat}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
