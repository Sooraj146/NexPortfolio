import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import MagneticButton from '../ui/MagneticButton';
import { projects } from '../../data/projects';

/* ── Animation Variants ──────────────────────────────────────────────── */
const getCardTransform = (index, current, total) => {
  const diff = (index - current + total) % total;
  const relativePos = diff > total / 2 ? diff - total : diff;
  
  return {
    x: relativePos * 340,
    z: Math.abs(relativePos) * -250,
    rotateY: relativePos * -45,
    opacity: Math.abs(relativePos) > 2 ? 0 : 1 - Math.abs(relativePos) * 0.3,
    scale: 1 - Math.abs(relativePos) * 0.15,
    zIndex: 10 - Math.abs(relativePos),
  };
};

/* ── Mobile Project Card ────────────────────────────────────────────── */
function MobileProjectCard({ project }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <motion.div
        layout
        onClick={() => setIsExpanded(true)}
        className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/5 bg-dark-surface group cursor-pointer"
        whileTap={{ scale: 0.96 }}
      >
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-white/5 text-white/10 font-mono font-black text-4xl">
            {String(project.id).padStart(2, '0')}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-white/90 truncate">{project.title}</h4>
          <p className="text-[8px] text-neon-cyan/60 font-mono mt-0.5">{project.category}</p>
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setIsExpanded(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-sm bg-dark-bg border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="aspect-video relative">
                <img src={project.image || 'https://placehold.co/600x400/0a0e27/00f0ff?text=Project+Preview'} alt={project.title} className="w-full h-full object-cover" />
                <button onClick={() => setIsExpanded(false)} className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md border border-white/10">×</button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black text-white uppercase tracking-tight leading-none">{project.title}</h3>
                  <span className="text-[10px] font-mono text-neon-cyan bg-neon-cyan/10 px-2 py-0.5 rounded border border-neon-cyan/20">{project.category}</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed mb-6">{project.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest">
                    <FaGithub /> GitHub
                  </a>
                  <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-3 rounded-xl bg-neon-blue/20 border border-neon-blue/50 text-neon-blue text-[10px] font-bold uppercase tracking-widest">
                    <FaExternalLinkAlt /> Live
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Blueprint SVG Overlay (Now Screenshot Gallery) ───────────────────── */
function BlueprintOverlay({ screenshots }) {
  return (
    <motion.div
      className="absolute inset-0 z-20 overflow-hidden rounded-2xl p-4 bg-[#020c14]/95 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="absolute inset-0 cyber-grid opacity-[0.1] pointer-events-none" />
      
      {/* HUD Scanline */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent pointer-events-none z-30"
        animate={{ top: ['-1%', '101%'] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
      />

      {/* Screenshot Grid */}
      <div className="relative z-10 w-full h-full grid grid-cols-2 grid-rows-2 gap-3 pt-6 pb-2">
        {screenshots?.map((src, i) => (
          <motion.div 
            key={i}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            className="relative group overflow-hidden rounded-lg border border-white/5 bg-dark-bg/40"
          >
            <img 
              src={src} 
              alt={`Screenshot ${i + 1}`}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              onError={(e) => {
                e.target.src = 'https://placehold.co/200x100/0a0e27/00f0ff?text=Available+Soon';
              }}
            />
            {/* Corner Deco */}
            <div className="absolute top-1 left-1 w-2 h-2 border-t border-l border-neon-cyan/40" />
            <div className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-neon-cyan/40" />
          </motion.div>
        ))}
      </div>

      <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neon-cyan tracking-[0.3em] uppercase">
        Visual Interface
      </div>
    </motion.div>
  );
}

/* ── Card Content ───────────────────────────────────────────────────── */
function ProjectCard({ project, isActive }) {
  const [blueprintMode, setBlueprintMode] = useState(false);

  // Reset blueprint when card becomes inactive
  useEffect(() => { if (!isActive) setBlueprintMode(false); }, [isActive]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden">
      {/* Background image / placeholder */}
      <div className="absolute inset-0 bg-dark-surface">
        {project.image
          ? <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-50" />
          : (
            <div className="w-full h-full bg-gradient-to-br from-neon-cyan/5 via-dark-surface to-neon-purple/5 flex items-center justify-center">
              <span className="text-white/[0.04] text-[8rem] font-black font-mono select-none leading-none">
                {String(project.id).padStart(2, '0')}
              </span>
            </div>
          )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/55 to-transparent" />
      </div>

      {/* Blueprint overlay */}
      <AnimatePresence>
        {blueprintMode && isActive && (
          <BlueprintOverlay screenshots={project.screenshots} />
        )}
      </AnimatePresence>

      {/* Blueprint toggle — only interactive on active card */}
      {isActive && (
        <div className="absolute top-4 right-4 z-30">
          <button
            onClick={() => setBlueprintMode(p => !p)}
            className={`flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-full border transition-all duration-300 ${
              blueprintMode
                ? 'bg-neon-cyan/15 border-neon-cyan/50 text-neon-cyan shadow-[0_0_14px_rgba(0,240,255,0.25)]'
                : 'bg-black/50 border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full transition-colors ${blueprintMode ? 'bg-neon-cyan' : 'bg-white/25'}`} />
            {blueprintMode ? 'Interface' : 'Blueprint'}
          </button>
        </div>
      )}

      {/* Front Face Info */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end pointer-events-none">
        <div className="relative z-10">
          <motion.span 
            className="inline-block text-[10px] font-mono text-neon-cyan tracking-[0.4em] uppercase mb-3 px-3 py-1 rounded-full bg-neon-cyan/5 border border-neon-cyan/20"
            animate={{ opacity: isActive ? 1 : 0.5 }}
          >
            {project.category}
          </motion.span>
          
          <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 leading-none">
            {project.title}
          </h3>
          
          <p className={`text-sm text-white/50 leading-relaxed mb-8 max-w-md transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {project.description}
          </p>
          
          <div className={`flex gap-4 pointer-events-auto transition-all duration-500 delay-100 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <a 
              href={project.github} 
              target="_blank" 
              rel="noreferrer"
              className="group/btn flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-[11px] font-black uppercase tracking-widest transition-all hover:bg-white/10 hover:border-white/30"
            >
              <FaGithub className="text-lg transition-transform group-hover/btn:-rotate-12" />
              Repository
            </a>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noreferrer"
              className="group/btn flex items-center gap-2 px-6 py-3 rounded-xl bg-neon-cyan text-black text-[11px] font-black uppercase tracking-widest transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]"
            >
              <FaExternalLinkAlt className="text-lg transition-transform group-hover/btn:rotate-12" />
              Live Site
            </a>
          </div>
        </div>
      </div>
      
      {/* Active Indicator Line */}
      <motion.div 
        className="absolute bottom-0 left-0 h-1 bg-neon-cyan shadow-[0_0_15px_#00f0ff]"
        initial={{ width: 0 }}
        animate={{ width: isActive ? '100%' : '0%' }}
        transition={{ duration: 0.8 }}
      />
    </div>
  );
}

/* ── Main Projects Component ────────────────────────────────────────── */
export default function Projects() {
  const [current, setCurrent] = useState(0);
  const total = projects.length;

  const next = () => setCurrent((prev) => (prev + 1) % total);
  const prev = () => setCurrent((prev) => (prev - 1 + total) % total);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-dark-bg">
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-neon-cyan/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle title="Projects" subtitle="Works & Builds" />

        {/* Desktop 3D Stage */}
        <div
          className="hidden md:flex relative h-[480px] w-full items-center justify-center"
          style={{ perspective: '1400px', perspectiveOrigin: '50% 40%' }}
        >
          <div className="relative w-full max-w-2xl h-full flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}>
            {projects.map((project, i) => {
              const style = getCardTransform(i, current, total);
              return (
                <motion.div
                  key={project.id}
                  className="absolute w-full h-[440px] cursor-pointer"
                  animate={style}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                  onClick={() => i !== current && setCurrent(i)}
                >
                  <ProjectCard project={project} isActive={i === current} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex justify-center items-center gap-6 mt-6">
          <MagneticButton variant="secondary" className="w-11 h-11 p-0 rounded-full" onClick={prev}>
            <FaChevronLeft />
          </MagneticButton>

          <div className="flex gap-2 items-center">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-8 h-2 bg-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.6)]'
                    : 'w-2 h-2 bg-white/10 hover:bg-white/30'
                }`}
              />
            ))}
          </div>

          <MagneticButton variant="secondary" className="w-11 h-11 p-0 rounded-full" onClick={next}>
            <FaChevronRight />
          </MagneticButton>
        </div>

        {/* Mobile Stage - 2 Column Grid */}
        <div className="md:hidden mt-8 grid grid-cols-2 gap-4">
          {projects.map((project) => (
            <MobileProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
