import { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import FadeInOnScroll from '../animations/FadeInOnScroll';
import profileImg from '../../assets/profile.png';

export default function About() {
  const [isHovered, setIsHovered] = useState(false);
  const [showError, setShowError] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);
  const timeoutRef = useRef(null);

  // 3D Tilt Values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setShowError(true);
    // Decreased duration to 600ms for snappier feel
    timeoutRef.current = setTimeout(() => {
      setShowError(false);
      setIsProcessed(true);
    }, 600);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsHovered(false);
    setShowError(false);
    setIsProcessed(false);
    x.set(0);
    y.set(0);
  };

  // sx/sy are start coordinates on your face. ex/ey are end coordinates at the boxes.
  const scanData = [
    { 
      label: 'HEIGHT', value: '178 CM', pos: 'top-[15%] left-2', 
      sx: 50, sy: 25, mx: 30, my: 15, ex: 10, ey: 10
    },
    { 
      label: 'WEIGHT', value: '76 KG', pos: 'top-[30%] right-2', 
      sx: 70, sy: 50, mx: 80, my: 45, ex: 90, ey: 30
    },
    { 
      label: 'AGE', value: '21 YRS', pos: 'bottom-[35%] left-2', 
      sx: 42, sy: 47, mx: 30, my: 47, ex: 10, ey: 62
    },
    { 
      label: 'PLACE', value: 'KERALA', pos: 'bottom-[18%] right-2', 
      sx: 52, sy: 65, mx: 70, my: 65, ex: 90, ey: 82
    }
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          title="System Architect" 
          subtitle="The Designer Behind the Interface" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Bio Content */}
          <FadeInOnScroll 
            className="lg:col-span-7 space-y-8" 
            direction="right"
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-neon-blue via-neon-purple to-transparent opacity-50 rounded-full" />
              <div className="text-lg md:text-xl text-white/70 leading-relaxed space-y-6 pl-6 font-sans">
                <div className="relative overflow-hidden pt-2">
                  <span className="relative float-left mr-5 mt-1">
                    <span className="relative z-10 text-7xl font-black text-white leading-[0.8] tracking-tighter italic">I</span>
                    <div className="absolute -inset-2 bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 -skew-x-12 z-0 border-l-2 border-neon-blue" />
                    <div className="absolute -bottom-1 -right-2 w-4 h-4 border-b-2 border-r-2 border-neon-purple/50" />
                  </span>
                  <p className="inline">
                    am an <span className="text-neon-pink font-mono tracking-tighter font-bold">MCA</span> student specializing in 
                    <span className="text-neon-cyan italic font-semibold"> Full Stack Engineering</span> and 
                    <span className="text-neon-purple italic"> Machine Learning</span>. 
                    I architect scalable digital ecosystems by merging robust backend logic with intelligent algorithms.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-3 py-2">
                  {[
                    { label: 'Specialization', value: 'Full Stack & ML' },
                    { label: 'Core Stack', value: 'React / Node / Python' },
                    { label: 'Intelligence', value: 'Machine Learning / AI' },
                    { label: 'Infrastructure', value: 'Express / REST / APIs' }
                  ].map((stat, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.04)' }}
                      className="relative p-3 sm:p-5 rounded-lg bg-white/[0.02] border border-white/[0.05] group transition-all duration-300 overflow-hidden"
                    >
                      {/* Decorative elements */}
                      <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-neon-blue transition-all duration-500" />
                      <div className="absolute top-2 right-3 text-[7px] sm:text-[8px] font-mono text-white/10 group-hover:text-neon-blue/40 transition-colors uppercase tracking-widest">{stat.code}</div>
                      
                      <div className="flex flex-col gap-0.5 sm:gap-1">
                        <span className="text-[7px] sm:text-[9px] uppercase tracking-[0.3em] text-white/30 font-mono group-hover:text-neon-blue/60 transition-colors">
                          {stat.label}
                        </span>
                        <span className="text-white font-bold tracking-tight text-sm sm:text-lg group-hover:translate-x-1 transition-transform">
                          {stat.value}
                        </span>
                      </div>
                      
                      {/* Technical Detail Line */}
                      <div className="mt-2 sm:mt-3 h-[1px] w-6 sm:w-8 bg-white/10 group-hover:w-full group-hover:bg-neon-blue/20 transition-all duration-500" />
                    </motion.div>
                  ))}
                </div>

                <p>
                  From designing high-performance <span className="text-neon-cyan italic font-medium">React</span> interfaces to deploying 
                  <span className="text-neon-purple italic"> Python-driven ML models</span>, 
                  I focus on building systems that are not just functional, but intelligent. 
                  My mission is to deliver seamless digital experiences that leverage the power of full-stack connectivity and predictive analytics.
                </p>
              </div>
            </div>
          </FadeInOnScroll>

          {/* Visual Side - Futuristic Photo Container */}
          <FadeInOnScroll 
            className="lg:col-span-5 flex justify-center lg:justify-end" 
            direction="left"
            delay={0.2}
          >
            {/* Desktop Version - Hover & 3D Tilt */}
            <motion.div 
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="hidden lg:block relative group max-w-sm w-full perspective-1000"
            >
              {/* Outer Glowing Ring */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-neon-blue/20 via-neon-purple/20 to-neon-pink/20 rounded-[2.5rem] blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 animate-pulse" />
              
              {/* Spinning Border Effect */}
              <div className="absolute inset-0 rounded-[2rem] border border-white/10 group-hover:border-white/20 transition-colors duration-500 overflow-hidden">
                <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,#00f0ff_360deg)] animate-[spin_4s_linear_infinite] opacity-0 group-hover:opacity-40 transition-opacity" />
              </div>

              {/* Main Photo Container */}
              <motion.div 
                style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
                className="relative z-10 m-1 rounded-[1.8rem] overflow-hidden bg-dark-bg/40 backdrop-blur-xl border border-white/10 shadow-2xl"
              >
                {/* Syntax Error Sequence Overlay (Triangle Warning) */}
                <AnimatePresence>
                  {showError && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-[60] flex flex-col items-center justify-center p-4 overflow-hidden"
                    >
                      {/* Hazard Stripes Background */}
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#ef4444_0,#ef4444_10px,transparent_10px,transparent_20px)] opacity-30 animate-[scanline_2s_linear_infinite]" />
                      <div className="absolute inset-0 bg-red-950/90 backdrop-blur-md" />
                      
                      <motion.div 
                        initial={{ scale: 0.8, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        className="relative z-10 flex flex-col items-center gap-4"
                      >
                        {/* Triangle Warning Sign */}
                        <motion.svg 
                          viewBox="0 0 24 24" 
                          className="w-24 h-24 text-red-500 filter drop-shadow-[0_0_15px_#ef4444]"
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 0.2, repeat: Infinity }}
                        >
                          <path fill="currentColor" d="M12 2L1 21h22L12 2zm0 5l7 12H5l7-12zm-1 3v4h2v-4h-2zm0 6v2h2v-2h-2z"/>
                        </motion.svg>
                        
                        <div className="text-center px-4">
                          <h5 className="text-5xl font-black text-red-500 tracking-tighter uppercase mb-2 italic">SYNTAX ERROR</h5>
                          <div className="h-2 w-full bg-red-500/20 overflow-hidden rounded-full border border-red-500/30">
                            <motion.div 
                              animate={{ x: ["-100%", "100%"] }}
                              transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
                              className="h-full w-1/2 bg-red-500 shadow-[0_0_20px_#ef4444]"
                            />
                          </div>
                          <div className="mt-8 flex flex-col gap-1">
                            <p className="text-[10px] font-mono text-red-400 opacity-90 max-w-[280px] leading-tight mx-auto font-bold">
                              FATAL_EXCEPTION_0x00F12: INVALID_AUTH_TOKEN
                            </p>
                            <p className="text-[8px] font-mono text-red-500 opacity-60">SYSTEM_OVERRIDE_INITIATED...</p>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Futuristic Background Layers */}
                <div className="absolute inset-0 cyber-grid opacity-20 z-0" />
                <div className="absolute inset-0 bg-gradient-mesh opacity-30 z-0" />
                
                {/* HUD Overlay Elements */}
                <div className="absolute top-4 left-4 hud-corner border-t-2 border-l-2 z-20" />
                <div className="absolute top-4 right-4 hud-corner border-t-2 border-r-2 z-20" />
                <div className="absolute bottom-4 left-4 hud-corner border-b-2 border-l-2 z-20" />
                <div className="absolute bottom-4 right-4 hud-corner border-b-2 border-r-2 z-20" />
                
                {/* Internal Scan Overlay */}
                <AnimatePresence>
                  {isProcessed && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-50 pointer-events-none"
                    >
                      {/* Bent Scan Lines SVG */}
                      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 opacity-80 overflow-visible">
                        {scanData.map((data, idx) => (
                          <g key={idx}>
                            {/* Stable path (Removed d vibration) */}
                            <motion.path
                              d={`M ${data.sx} ${data.sy} L ${data.mx} ${data.my} L ${data.ex} ${data.ey}`}
                              stroke="#00f0ff"
                              strokeWidth="0.5"
                              fill="none"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeInOut" }}
                            />
                            {/* Facial Landmark Endpoint (START SIDE) */}
                            <motion.circle
                              cx={data.sx}
                              cy={data.sy}
                              r="1"
                              fill="#00f0ff"
                              initial={{ scale: 0 }}
                              animate={{ scale: [0, 1.5, 1] }}
                              transition={{ delay: 0.2 + idx * 0.1 }}
                            />
                            {/* Data Box Endpoint (END SIDE) */}
                            <motion.circle
                              cx={data.ex}
                              cy={data.ey}
                              r="1"
                              fill="#00f0ff"
                              animate={{
                                r: [1, 2, 1],
                                opacity: [0.6, 1, 0.6]
                              }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            />
                          </g>
                        ))}
                      </svg>

                      {/* Floating Data Points */}
                      {scanData.map((data, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, scale: 0.5, y: 20 }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1, 
                            y: [0, -8, 0],
                          }}
                          transition={{ 
                            opacity: { delay: 0.3 + idx * 0.1 },
                            scale: { delay: 0.3 + idx * 0.1 },
                            y: { 
                              duration: 3, 
                              repeat: Infinity, 
                              ease: "easeInOut",
                              delay: idx * 0.5 
                            }
                          }}
                          className={`absolute ${data.pos} z-50`}
                          style={{ transform: "translateZ(60px)" }}
                        >
                          <div className="bg-dark-bg/95 border border-neon-blue/60 px-3 py-1.5 rounded-sm flex flex-col items-start backdrop-blur-2xl shadow-[0_0_25px_rgba(0,240,255,0.3)] border-l-4 border-l-neon-blue">
                            <span className="text-[7px] text-neon-blue font-mono tracking-widest uppercase leading-none font-black">{data.label}</span>
                            <span className="text-[11px] text-white font-bold font-mono mt-1.5">{data.value}</span>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Scanline Effect */}
                <div className="absolute inset-0 bg-scanline opacity-[0.08] z-30 pointer-events-none" />
                
                {/* Status Bar */}
                <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-black/40 to-transparent z-20 flex items-center justify-end px-6">
                  <span className="text-[9px] font-mono text-white/40 tracking-[0.3em] uppercase italic">Identity Profile</span>
                </div>

                {/* The Image Wrapper with Sketch Effect */}
                <div className="aspect-[4/5] overflow-hidden relative z-10">
                  <motion.img 
                    src={profileImg} 
                    alt="Sooraj V" 
                    className="w-full h-full object-cover transition-all duration-700" 
                    style={{ 
                      filter: isProcessed 
                        ? "grayscale(1) contrast(180%) brightness(1.1) opacity(0.9)" 
                        : "saturate(0.9) contrast(1.1) brightness(0.95)"
                    }}
                    animate={{ 
                      scale: isProcessed ? 1.05 : 1,
                    }}
                  />
                  
                  {/* Digital Overlay */}
                  <div className="absolute inset-0 bg-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-overlay z-20" />
                </div>

                {/* Info Footer */}
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent z-40">
                  <div className="flex items-center justify-between">
                    <motion.div style={{ transform: "translateZ(35px)" }}>
                      <h4 className="text-white font-bold tracking-tighter">SOORAJ V</h4>
                      <p className="text-[10px] text-neon-blue font-mono tracking-widest uppercase font-black">
                        {isHovered ? 'Subject ZER0' : 'LOADING...'}
                      </p>
                    </motion.div>
                    <div className="flex flex-col gap-1 items-end">
                      <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden relative border border-white/5">
                        <motion.div 
                          animate={isProcessed ? { x: "100%" } : { x: ["-100%", "100%"] }}
                          transition={isProcessed ? { duration: 0.4 } : { duration: 2, repeat: Infinity, ease: "linear" }}
                          className={`absolute inset-0 ${isProcessed ? 'bg-red-500 shadow-[0_0_15px_#ef4444]' : 'bg-neon-blue'}`}
                        />
                      </div>
                      <span className={`text-xs font-mono uppercase tracking-tighter font-black ${isProcessed ? 'text-red-500 animate-pulse' : 'text-white/30'}`}>
                        {showError ? 'SYNTAX ERROR' : isProcessed ? 'ERROR' : 'BOOTING'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Geometric Element */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 border-r border-b border-white/10 rounded-br-3xl pointer-events-none z-0" />
            </motion.div>

            {/* Mobile Version - Tap to Toggle Scan (Mirrors PC logic) */}
            <div 
              onClick={() => {
                if (isProcessed) {
                  setIsHovered(false);
                  setIsProcessed(false);
                } else {
                  handleMouseEnter();
                }
              }}
              className="lg:hidden relative group max-w-sm w-full mx-auto"
            >
              {/* Simplified Glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 rounded-[2rem] blur-2xl opacity-50" />
              
              <div className="relative z-10 m-1 rounded-[1.8rem] overflow-hidden bg-dark-bg/40 backdrop-blur-xl border border-white/10 shadow-2xl">
                {/* Syntax Error Sequence Overlay (Mirror of PC) */}
                <AnimatePresence>
                  {showError && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-[60] flex flex-col items-center justify-center p-4 overflow-hidden"
                    >
                      {/* Hazard Stripes Background */}
                      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#ef4444_0,#ef4444_10px,transparent_10px,transparent_20px)] opacity-30 animate-[scanline_2s_linear_infinite]" />
                      <div className="absolute inset-0 bg-red-950/90 backdrop-blur-md" />
                      
                      <motion.div 
                        initial={{ scale: 0.8, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        className="relative z-10 flex flex-col items-center gap-4 text-center"
                      >
                        {/* Triangle Warning Sign */}
                        <motion.svg 
                          viewBox="0 0 24 24" 
                          className="w-16 h-16 text-red-500 filter drop-shadow-[0_0_15px_#ef4444]"
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 0.2, repeat: Infinity }}
                        >
                          <path fill="currentColor" d="M12 2L1 21h22L12 2zm0 5l7 12H5l7-12zm-1 3v4h2v-4h-2zm0 6v2h2v-2h-2z"/>
                        </motion.svg>
                        
                        <div className="px-4">
                          <h5 className="text-2xl font-black text-red-500 tracking-tighter uppercase italic text-[1.5rem]">SYNTAX ERROR</h5>
                          <div className="h-1.5 w-full bg-red-500/20 overflow-hidden rounded-full border border-red-500/30">
                            <motion.div 
                              animate={{ x: ["-100%", "100%"] }}
                              transition={{ duration: 0.3, repeat: Infinity, ease: "linear" }}
                              className="h-full w-1/2 bg-red-500 shadow-[0_0_10px_#ef4444]"
                            />
                          </div>
                          <div className="mt-4 flex flex-col gap-1">
                            <p className="text-[10px] font-mono text-red-400 opacity-90 max-w-[280px] leading-tight mx-auto font-bold">
                              FATAL_EXCEPTION_0x00F12: INVALID_AUTH_TOKEN
                            </p>
                            <p className="text-[8px] font-mono text-red-500 opacity-60 uppercase tracking-normal">SYSTEM_OVERRIDE_INITIATED...</p>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Futuristic Background Layers */}
                <div className="absolute inset-0 cyber-grid opacity-20 z-0" />
                <div className="absolute inset-0 bg-gradient-mesh opacity-30 z-0" />

                {/* HUD Overlay Elements */}
                <div className="absolute top-4 left-4 hud-corner border-t-2 border-l-2 z-20" />
                <div className="absolute top-4 right-4 hud-corner border-t-2 border-r-2 z-20" />
                <div className="absolute bottom-4 left-4 hud-corner border-b-2 border-l-2 z-20" />
                <div className="absolute bottom-4 right-4 hud-corner border-b-2 border-r-2 z-20" />

                {/* Scan Overlay (Mirror of PC) */}
                <AnimatePresence>
                  {isProcessed && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-50 pointer-events-none"
                    >
                      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 opacity-80">
                        {scanData.map((data, idx) => (
                          <motion.path
                            key={idx}
                            d={`M ${data.sx} ${data.sy} L ${data.mx} ${data.my} L ${data.ex} ${data.ey}`}
                            stroke="#00f0ff"
                            strokeWidth="0.5"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                          />
                        ))}
                      </svg>
                      {/* Floating Data Points */}
                      {scanData.map((data, idx) => (
                        <div key={idx} className={`absolute ${data.pos} z-50`}>
                          <div className="bg-dark-bg/95 border border-neon-blue/60 px-3 py-1.5 rounded-sm flex flex-col items-start backdrop-blur-2xl shadow-[0_0_25px_rgba(0,240,255,0.3)] border-l-4 border-l-neon-blue">
                            <span className="text-[7px] text-neon-blue font-mono tracking-widest uppercase leading-none font-black">{data.label}</span>
                            <span className="text-[11px] text-white font-bold font-mono mt-1.5">{data.value}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Status Bar */}
                <div className="absolute top-0 inset-x-0 h-8 bg-gradient-to-b from-black/40 to-transparent z-20 flex items-center justify-end px-4">
                  <span className="text-[7px] font-mono text-white/40 tracking-[0.3em] uppercase italic">Secure Identity Layer</span>
                </div>

                <div className="aspect-[4/5] overflow-hidden relative z-10">
                  <motion.img 
                    src={profileImg} 
                    alt="Sooraj V" 
                    className="w-full h-full object-cover transition-all duration-700" 
                    style={{ 
                      filter: isProcessed 
                        ? "grayscale(1) contrast(180%) brightness(1.1) opacity(0.9)" 
                        : "saturate(0.9) contrast(1.1) brightness(0.95)"
                    }}
                    animate={{ 
                      scale: isProcessed ? 1.05 : 1,
                    }}
                  />
                  <div className="absolute inset-0 bg-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-overlay z-20" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent z-40 flex items-center justify-between">
                  <div style={{ transform: "translateZ(35px)" }}>
                    <h4 className="text-white text-sm font-bold tracking-tighter uppercase">SOORAJ V</h4>
                    <p className="text-[9px] text-neon-blue font-mono tracking-widest uppercase font-black">
                      {isHovered ? 'Subject Z0R0' : 'LOADING'}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden relative border border-white/5">
                      <motion.div 
                        animate={isProcessed ? { x: "100%" } : { x: ["-100%", "100%"] }}
                        transition={isProcessed ? { duration: 0.4 } : { duration: 2, repeat: Infinity, ease: "linear" }}
                        className={`absolute inset-0 ${isProcessed ? 'bg-red-500 shadow-[0_0_15px_#ef4444]' : 'bg-neon-blue'}`}
                      />
                    </div>
                    <span className={`text-[8px] font-mono uppercase tracking-tighter font-black ${isProcessed ? 'text-red-500 animate-pulse' : 'text-white/30'}`}>
                      {showError ? 'SYNTAX ERROR' : isProcessed ? 'ERROR' : 'SYSTEM IDLE'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
}
