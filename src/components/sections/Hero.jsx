import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SceneContainer from '../three/SceneContainer';
import MagneticButton from '../ui/MagneticButton';
import { FaGithub, FaLinkedin, FaWhatsapp, FaChevronRight } from 'react-icons/fa';

const roles = [
  'Creative Developer',
  'UI/UX Architect',
  'Fullstack Engineer',
  'API Developer',
  'ML Engineer'
];

const stats = [
  { label: 'Education', value: 'MCA' },
  { label: 'Projects', value: '7' },
  { label: 'Availability', value: 'Ready' }
];

const HeroSocialIcon = ({ href, icon: Icon, label, color = '#00f0ff' }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm text-white/60 transition-colors duration-150 hover:text-white"
    whileHover={{ 
      scale: 1.2, 
      y: -5,
      borderColor: color,
      boxShadow: `0 0 20px ${color}80, inset 0 0 10px ${color}40`,
      backgroundColor: `${color}10`
    }}
    whileTap={{ scale: 0.9 }}
    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
  >
    <Icon className="w-4 h-4" style={{ color }} />
  </motion.a>
);

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [spinnerSpeed, setSpinnerSpeed] = useState(2.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const increaseSpeed = () => setSpinnerSpeed(prev => Math.min(prev + 0.5, 10));
  const decreaseSpeed = () => setSpinnerSpeed(prev => Math.max(prev - 0.5, 0.5));

  // Speedometer calculation (0.5 - 10.0 -> -80deg to 80deg for the vertical arc)
  const speedPercentage = (spinnerSpeed - 0.5) / 9.5;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Enhancements */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 cyber-lines opacity-10 pointer-events-none" />
      
      {/* Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20 opacity-[0.03]">
        <div className="absolute inset-0 w-full h-[200%] bg-gradient-to-b from-transparent via-cyan-500 to-transparent animate-scanline" />
      </div>
      
      {/* HUD Decorations */}
      <div className="absolute top-40 left-10 w-32 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent hidden lg:block" />
      <div className="absolute top-40 left-10 w-px h-32 bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent hidden lg:block" />
      
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 pointer-events-none">
        
        {/* Left Content - Re-enable pointer events for buttons/links */}
        <div className="relative pointer-events-auto">
          {/* HUD Corner Deco */}
          <div className="hud-corner top-0 left-0 border-t-2 border-l-2 -translate-x-4 -translate-y-4" />
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-300 text-[10px] font-mono uppercase tracking-[0.2em] mb-6 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                Available for new projects
              </motion.div>

              <h1 className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tighter leading-tight mb-1 relative py-0 flex flex-col">
                <span className="text-white/20 select-none text-xl md:text-2xl lg:text-3xl tracking-[0.2em] mb-0 uppercase">I AM</span>
                <div className="flex items-center gap-1">
                  <span className="relative block">
                    <span className="text-gradient glow-text inline-block relative z-10 whitespace-nowrap text-5xl md:text-6xl lg:text-8xl">SOORAJ V</span>
                    <span className="absolute inset-0 text-cyan-500/20 blur-2xl -z-10 whitespace-nowrap">SOORAJ V</span>
                    <span className="absolute -inset-1 text-purple-500/10 blur-3xl -z-20 whitespace-nowrap">SOORAJ V</span>
                  </span>
                </div>
              </h1>

              <div className="h-8 overflow-hidden mb-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={roles[roleIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "anticipate" }}
                    className="text-xl md:text-2xl font-mono text-cyan-400/80 uppercase tracking-widest flex items-center gap-3"
                  >
                    <FaChevronRight className="text-xs text-cyan-500/50" />
                    {roles[roleIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-lg text-lg text-white/50 leading-relaxed font-light mt-2"
            >
              Architecting the future of the web with cutting-edge 3D visuals, 
              immersive UI/UX, and high-performance digital experiences.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex gap-3">
                <MagneticButton variant="primary" href="#projects">
                  Explore Work
                </MagneticButton>
                <MagneticButton variant="secondary" href="#contact">
                  Start Project
                </MagneticButton>
              </div>
              
              <div className="flex items-center gap-3 border-l border-white/10 pl-4 h-8">
                <HeroSocialIcon href="https://github.com/Sooraj146" icon={FaGithub} label="GitHub" color="#fff" />
                <HeroSocialIcon href="https://www.linkedin.com/in/sooraj-v-948426352/" icon={FaLinkedin} label="LinkedIn" color="#0077b5" />
                <HeroSocialIcon href="https://wa.me/918547869146" icon={FaWhatsapp} label="WhatsApp" color="#00f0ff" />
              </div>
            </motion.div>

            {/* Stats Section */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5"
            >
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-xs font-mono text-white/30 uppercase tracking-tighter">{stat.label}</div>
                  <div className="text-xl font-bold text-white/80">{stat.value}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Right Space - Vertical Arc Speedometer HUD - Moved to far right */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center pointer-events-none z-30">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="relative h-[320px] w-[80px] flex items-center justify-center pointer-events-auto"
          >
            {/* Speedometer Gauge - Vertical Arc ) */}
            <div className="relative">
              <svg width="60" height="240" viewBox="0 0 60 120">
                {/* Background Arc - Shaped like ) */}
                <path 
                  d="M 10 10 A 60 60 0 0 1 10 110" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.05)" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                />
                {/* Colored Progress Arc - Corrected to follow ) direction */}
                <motion.path 
                  d="M 10 110 A 60 60 0 0 0 10 10" 
                  fill="none" 
                  stroke="url(#verticalSpeedGradient)" 
                  strokeWidth="5" 
                  strokeLinecap="round"
                  strokeDasharray="160"
                  animate={{ strokeDashoffset: 160 * (1 - speedPercentage) }}
                  transition={{ type: 'spring', stiffness: 50 }}
                />
                <defs>
                  <linearGradient id="verticalSpeedGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#0066ff" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ff00ff" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Digital Readout - Floating near center */}
              <div className="absolute right-[50px] top-1/2 -translate-y-1/2 flex flex-col items-end whitespace-nowrap">
                <div className="text-2xl font-black font-mono text-white tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                  {spinnerSpeed.toFixed(1)}
                </div>
                <div className="text-[7px] font-mono text-white/30 tracking-[0.2em] uppercase">Propulsion</div>
              </div>
            </div>

            {/* Speed Increase - Top Endpoint */}
            <div className="absolute top-0 left-0">
              <motion.button 
                whileHover={{ scale: 1.2, color: '#4ade80' }}
                whileTap={{ scale: 0.9 }}
                onClick={increaseSpeed}
                className="text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.6)]"
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 15l-6-6-6 6" />
                </svg>
              </motion.button>
            </div>

            {/* Speed Decrease - Bottom Endpoint */}
            <div className="absolute bottom-0 left-0">
              <motion.button 
                whileHover={{ scale: 1.2, color: '#f87171' }}
                whileTap={{ scale: 0.9 }}
                onClick={decreaseSpeed}
                className="text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]"
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Screen 3D Scene Background Layer - Desktop Only */}
      <div className="absolute inset-0 z-0 hidden lg:block">
        <SceneContainer speed={spinnerSpeed} />
      </div>

      {/* Bottom Decoration */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
        <div className="w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
      </div>
    </section>
  );
}
