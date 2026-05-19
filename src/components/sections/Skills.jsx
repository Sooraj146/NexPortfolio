import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import FadeInOnScroll from '../animations/FadeInOnScroll';
import { skillCategories } from '../../data/skills';

const DesktopSkillItem = ({ skill }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const handleTap = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <motion.div
      whileHover={{ 
        scale: 1.05, 
        x: 8,
        rotateY: 10,
        transition: { type: "spring", stiffness: 400, damping: 10 }
      }}
      whileTap={{ scale: 0.98 }}
      onTap={handleTap}
      className="relative z-10"
    >
      <div className="p-3.5 rounded-xl glass-strong border border-white/10 flex items-center gap-4 group/skill cursor-pointer transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] overflow-hidden">
        {/* Status Light */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-transparent group-hover/skill:bg-white transition-colors rounded-full" />
        
        <motion.div 
          className="w-11 h-11 rounded-xl flex items-center justify-center bg-dark-bg/80 border border-white/5 transition-all duration-300 group-hover/skill:border-white/30 group-hover/skill:rotate-12"
          style={{ color: skill.color }}
        >
          <skill.icon size={22} className="filter drop-shadow-[0_0_10px_currentColor]" />
        </motion.div>
        
        <div className="flex flex-wrap">
          {skill.name.split('').map((letter, letterIdx) => (
            <motion.span
              key={letterIdx}
              className="text-[11px] font-black uppercase tracking-widest text-white/80 group-hover/skill:text-white transition-colors inline-block whitespace-pre"
              animate={isAnimating ? {
                y: [0, -4, 0],
                rotate: [0, -10, 10, 0],
                scale: [1, 1.2, 1]
              } : {}}
              transition={{
                duration: 0.6,
                delay: letterIdx * 0.05,
                ease: "easeInOut"
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const MobileSkillItem = ({ skill, skillIdx }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  
  const handleTap = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: (skillIdx % 3) * 0.1,
        ease: "easeOut"
      }}
      viewport={{ once: true }}
      onTap={handleTap}
      className="relative aspect-square group cursor-pointer"
    >
      {/* Background Plate */}
      <div className="absolute inset-0 bg-white/[0.03] border border-white/[0.08] rounded-xl backdrop-blur-[2px] transition-colors group-active:bg-neon-cyan/5" />
      
      {/* Corner Brackets */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neon-cyan/40 rounded-tl-xl" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neon-cyan/40 rounded-br-xl" />

      {/* Skill Content */}
      <div className="relative h-full flex flex-col items-center justify-center p-2 gap-2 text-center overflow-hidden">
        <motion.div 
          className="relative flex items-center justify-center w-10 h-10"
          animate={isAnimating ? { rotateY: 360 } : { rotateY: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Orbital Ring */}
          <div className="absolute inset-0 border border-neon-cyan/10 rounded-full animate-[spin_8s_linear_infinite]" />
          <div className="absolute inset-1.5 border-[0.5px] border-white/5 rounded-full" />
          
          <skill.icon 
            size={20} 
            style={{ color: skill.color }} 
            className="filter drop-shadow-[0_0_8px_currentColor] z-10 transition-transform group-active:scale-110" 
          />
        </motion.div>
        
        <div className="flex flex-wrap justify-center px-1">
          {skill.name.split('').map((letter, letterIdx) => (
            <motion.span
              key={letterIdx}
              className="text-[9px] font-black text-white/80 uppercase tracking-tight leading-none inline-block whitespace-pre"
              animate={isAnimating ? {
                y: [0, -4, 0],
                rotate: [0, -10, 10, 0],
                scale: [1, 1.2, 1]
              } : { y: 0, rotate: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: letterIdx * 0.05,
                ease: "easeInOut"
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Micro Status Bit */}
        <div className="absolute bottom-1.5 right-1.5 flex gap-0.5">
          <div className="w-[2px] h-[2px] bg-neon-cyan/40 rounded-full" />
          <div className="w-[2px] h-[2px] bg-neon-cyan animate-pulse rounded-full" />
        </div>
      </div>
    </motion.div>
  );
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          title="Technical Arsenal" 
          subtitle="My Toolkit" 
        />

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-stretch">
          {skillCategories.map((category, catIdx) => (
            <FadeInOnScroll 
              key={category.title} 
              delay={catIdx * 0.1}
              className="flex flex-col h-full min-h-[650px]"
            >
              {/* The "Futuristic Vessel" */}
              <motion.div 
                className="relative flex-1 flex flex-col bg-white/[0.03] border border-white/[0.08] rounded-b-[60px] rounded-t-2xl overflow-hidden glass group shadow-[0_30px_100px_rgba(0,0,0,0.5)] transform-gpu"
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: catIdx * 0.5 
                }}
              >
                {/* Holographic Scanline Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_4px,3px_100%]" />
                
                {/* Vessel Rim Highlight */}
                <div className="h-1 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent w-full absolute top-0 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                
                {/* Category Identity Header */}
                <div className="p-8 relative z-20 text-center">
                   <h3 className="text-xs font-black text-neon-cyan tracking-[0.3em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">
                    {category.title}
                  </h3>
                  <div className="mt-2 h-0.5 w-12 bg-white/10 mx-auto" />
                </div>

                {/* The "Content Reservoir" */}
                <div className="flex-1 flex flex-col justify-end p-5 gap-3 relative">
                  {/* Digital Atmosphere Glow */}
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-neon-cyan/10 via-neon-purple/5 to-transparent pointer-events-none" />
                  
                  {category.skills.map((skill) => (
                    <DesktopSkillItem key={skill.name} skill={skill} />
                  ))}

                  {/* High-Tech Vessel Base */}
                  <div className="relative h-12 w-full mt-4 flex items-center justify-center">
                    <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-neon-cyan/20 to-transparent rounded-b-[60px] blur-md" />
                    <div className="w-2/3 h-1.5 bg-white/5 rounded-full relative overflow-hidden">
                       <div className="absolute inset-0 bg-neon-cyan/20 animate-pulse" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeInOnScroll>
          ))}
        </div>

        {/* Mobile View - Holographic Technical HUD */}
        <div className="md:hidden flex flex-col gap-10 mt-8">
          {skillCategories.map((category, idx) => (
            <div key={category.title} className="relative">
              {/* Category Header - Compact HUD Terminal */}
              <div className="flex items-center gap-3 mb-6 px-2">
                <div className="relative">
                  <div className="w-1 h-5 bg-neon-cyan shadow-[0_0_10px_#00f0ff] rounded-full" />
                  <div className="absolute inset-0 w-1 h-5 bg-neon-cyan animate-pulse rounded-full" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[6px] font-mono text-cyan-400/50 tracking-[0.3em] uppercase">Sector_{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-black text-white uppercase tracking-wider">{category.title}</h3>
                </div>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-neon-cyan/40 via-neon-cyan/10 to-transparent ml-4" />
              </div>

              {/* Compact Holographic Grid */}
              <div className="grid grid-cols-3 gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <MobileSkillItem key={skill.name} skill={skill} skillIdx={skillIdx} />
                ))}
              </div>

              {/* Decorative Background ID */}
              <div className="absolute -top-6 -right-2 text-[32px] font-black text-white/[0.03] pointer-events-none select-none italic uppercase">
                {category.title.split(' ')[0]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
