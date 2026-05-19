import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      // Scrolled threshold for switching modes
      const isScrolled = window.scrollY > 100;
      setScrolled(isScrolled);

      // Determine active section
      const sections = navLinks.map((link) => link.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 300) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 0;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* 1. TOP NAVBAR (Home Only) */}
      <AnimatePresence>
        {!scrolled && (
          <motion.nav
            className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-20 md:h-24">
                {/* Logo */}
                <a
                  href="#hero"
                  onClick={(e) => handleClick(e, '#hero')}
                  className="group relative flex items-center justify-center w-12 h-12 rounded-full border border-white/10 glass transition-all duration-500 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                >
                  <span className="text-xl font-black tracking-tighter text-gradient group-hover:scale-110 transition-transform duration-300">SV</span>
                  {/* Rotating border effect */}
                  <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/0 group-hover:border-cyan-500/30 group-hover:animate-spin-slow" />
                </a>

                {/* Desktop Nav (Horizontal) */}
                <div className="hidden md:flex items-center gap-2">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href.replace('#', '');
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleClick(e, link.href)}
                        className={cn(
                          'relative px-6 py-2 text-xs font-black uppercase tracking-[0.2em] transition-all duration-300',
                          isActive ? 'text-white' : 'text-white/40 hover:text-white'
                        )}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeNavTop"
                            className="absolute inset-0 bg-white/[0.05] rounded-lg border border-white/10"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative z-10">{link.label}</span>
                      </a>
                    );
                  })}
                </div>

                {/* Mobile Toggle */}
                <button
                  className="md:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle menu"
                >
                  <div className="w-6 h-0.5 bg-white rounded-full" />
                  <div className="w-6 h-0.5 bg-white rounded-full" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* 2. SIDE NAVBAR (Scrolled - Desktop Only) */}
      <AnimatePresence>
        {scrolled && (
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-50 hidden md:flex items-center pr-4 pointer-events-none"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="flex flex-col gap-8 p-3 glass-strong rounded-full border border-white/10 pointer-events-auto shadow-[0_0_50px_rgba(0,0,0,0.3)]">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <button
                    key={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="group relative flex items-center justify-center h-16 w-6"
                  >
                    {/* Rotated Text */}
                    <span 
                      className={cn(
                        "absolute whitespace-nowrap text-[9px] font-black uppercase tracking-[0.3em] transition-all duration-500 -rotate-90",
                        isActive 
                          ? "text-neon-cyan drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] scale-110" 
                          : "text-white/20 group-hover:text-white/60"
                      )}
                    >
                      {link.label}
                    </span>

                    {/* Active Indicator Dot */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavSide"
                        className="absolute -right-2 w-1 h-8 bg-neon-cyan rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* 3. MOBILE FLOATING MENU BUTTON (Scrolled - Mobile Only) */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            className="md:hidden fixed bottom-6 left-6 z-[70] w-14 h-14 rounded-full glass-strong border border-cyan-500/50 flex flex-col items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setMobileOpen(true)}
          >
            <div className="w-6 h-0.5 bg-cyan-400 rounded-full" />
            <div className="w-4 h-0.5 bg-cyan-400 rounded-full self-start ml-4" />
            <div className="w-6 h-0.5 bg-cyan-400 rounded-full" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Menu (Shared) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[100] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Immersive Background */}
            <div className="absolute inset-0 bg-dark-bg/60 backdrop-blur-2xl" onClick={() => setMobileOpen(false)} />
            
            {/* Scanline Effect */}
            <div className="absolute inset-0 bg-scanline opacity-[0.05] pointer-events-none" />

            <motion.div
              className="absolute inset-y-0 right-0 w-[85%] glass-strong border-l border-white/10 p-8 flex flex-col justify-between"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            >
              {/* HUD Corner Accents */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyan-500/40" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyan-500/40" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyan-500/40" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyan-500/40" />

              <div className="mt-12 flex flex-col gap-6">
                <div className="flex flex-col gap-1 mb-8">
                  <span className="text-[10px] font-mono text-cyan-400 tracking-[0.4em] uppercase">Navigation</span>
                  <div className="h-px w-12 bg-cyan-500/50" />
                </div>

                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.replace('#', '');
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleClick(e, link.href)}
                      className={cn(
                        "group flex items-center gap-6 py-2 transition-all duration-300",
                        isActive ? "translate-x-2" : "hover:translate-x-2"
                      )}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                    >
                      <span className={cn(
                        "text-xs font-mono font-bold transition-colors",
                        isActive ? "text-cyan-400" : "text-white/20 group-hover:text-white/40"
                      )}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className={cn(
                        "text-3xl font-black uppercase tracking-tighter transition-all",
                        isActive 
                          ? "text-white drop-shadow-[0_0_15px_rgba(0,240,255,0.4)]" 
                          : "text-white/40 group-hover:text-white"
                      )}>
                        {link.label}
                      </span>
                      {isActive && (
                        <motion.div 
                          layoutId="mobileActive"
                          className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#00f0ff]"
                        />
                      )}
                    </motion.a>
                  );
                })}
              </div>

              {/* System Footer */}
              <div className="flex flex-col gap-2 opacity-40">
                <div className="flex items-center justify-between text-[8px] font-mono text-cyan-200 tracking-widest uppercase">
                  <span>Identity Core</span>
                  <span>v2.0.4</span>
                </div>
                <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyan-500/50"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <button 
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 py-4 bg-red-500/20 border border-red-500/50 text-[10px] font-mono text-red-400 tracking-[0.5em] uppercase hover:bg-red-500/30 transition-colors rounded-xl"
                >
                  Close Terminal
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
