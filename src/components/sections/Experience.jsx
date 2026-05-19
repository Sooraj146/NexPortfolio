import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import FadeInOnScroll from '../animations/FadeInOnScroll';
import { education } from '../../data/experience';
import { cn } from '../../utils/cn';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* HUD Divider Line - Top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Background Decor */}
      <div className="absolute inset-0 cyber-grid opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle 
          title="Journey" 
          subtitle="Experience & Education" 
        />

        {/* Desktop View - Alternating Timeline */}
        <div className="hidden md:block relative mt-8">
          {/* Center Line with Scanning Effect */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan/50 via-neon-purple/50 to-transparent transform -translate-x-1/2 overflow-hidden">
            <motion.div 
              className="w-full h-32 bg-gradient-to-b from-transparent via-neon-cyan to-transparent absolute top-0"
              animate={{ top: ['-10%', '110%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="space-y-4">
            <div className="pt-4">
              {education.map((edu, i) => (
                <div key={edu.id} className="relative flex flex-row items-center mb-6 group">
                   <div className="absolute left-1/2 z-10 transform -translate-x-1/2 flex items-center justify-center">
                     <div className="w-5 h-5 rounded-full bg-neon-purple/20 animate-ping absolute group-hover:bg-neon-purple/40" />
                     <div className="w-3 h-3 rounded-full bg-neon-purple shadow-[0_0_15px_rgba(168,85,247,0.8)] relative border border-white/40" />
                   </div>
                   
                   <div className={cn(
                     "w-1/2",
                     i % 2 === 0 ? "text-right pr-12 order-1" : "text-left pl-12 order-2"
                   )}>
                     <FadeInOnScroll direction={i % 2 === 0 ? 'right' : 'left'}>
                       <GlassCard className="p-5 relative group/card overflow-hidden" hoverGlow tilt>
                         <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/5 rounded-tr-xl pointer-events-none group-hover/card:border-neon-purple/30 transition-colors" />
                         <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/5 rounded-bl-xl pointer-events-none group-hover/card:border-neon-cyan/30 transition-colors" />
                         
                         <div className="flex flex-row justify-between items-center gap-2 mb-3">
                           <div>
                             <div className="flex items-center gap-2 mb-1">
                               <h3 className="text-lg font-bold text-white group-hover:text-neon-cyan transition-colors">{edu.degree}</h3>
                             </div>
                             <p className="text-neon-purple font-medium text-sm">{edu.school}</p>
                           </div>
                           <span className="text-[10px] font-mono text-white/40 px-2 py-1 bg-white/5 rounded border border-white/10">{edu.period}</span>
                         </div>
                         <p className="text-white/60 text-xs leading-relaxed">
                           {edu.description}
                         </p>
                       </GlassCard>
                     </FadeInOnScroll>
                   </div>
                   
                   <div className={cn(
                     "w-1/2",
                     i % 2 === 0 ? "order-2" : "order-1"
                   )} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile View - Numbered List Cards */}
        <div className="md:hidden mt-10 flex flex-col gap-6">
          {education.map((edu, idx) => (
            <FadeInOnScroll key={edu.id} direction="up" delay={idx * 0.1}>
              <div className="relative group">
                {/* Number Badge */}
                <div className="absolute -top-3 -left-2 z-20 w-8 h-8 bg-dark-bg border border-cyan-500/50 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold text-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.2)]">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                
                <div className="glass-strong border border-white/10 rounded-2xl p-6 relative overflow-hidden">
                  {/* Cyber Accents */}
                  <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyan-500/20" />
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-cyan-500/20" />
                  
                  <div className="flex flex-col gap-3">
                    <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest">{edu.period}</span>
                    <h3 className="text-xl font-black text-white leading-tight uppercase tracking-tighter">{edu.degree}</h3>
                    <p className="text-neon-purple text-xs font-bold uppercase">{edu.school}</p>
                    <div className="h-px w-full bg-white/5 my-2" />
                    <p className="text-white/60 text-xs leading-relaxed italic">{edu.description}</p>
                  </div>
                </div>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
