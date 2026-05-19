import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function MagneticButton({
  children,
  className,
  variant = 'primary',
  href,
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_40px_rgba(0,240,255,0.5)]',
    secondary: 'glass text-cyan-300 border border-cyan-500/30 hover:border-cyan-400/60 hover:bg-white/[0.06]',
    outline: 'bg-transparent border-2 border-white/20 text-white hover:border-cyan-400 hover:text-cyan-300',
    ghost: 'bg-transparent text-white/70 hover:text-white hover:bg-white/[0.05]',
  };

  const MotionTag = href ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      className={cn(
        'relative inline-flex items-center justify-center px-6 py-2.5 rounded-full font-bold text-[11px] tracking-[0.15em] uppercase transition-all duration-300 cursor-pointer overflow-hidden group',
        variants[variant],
        className
      )}
      style={{ x: position.x, y: position.y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ 
        scale: 1.02,
        boxShadow: variant === 'primary' 
          ? '0 0 20px rgba(0, 240, 255, 0.3), inset 0 0 10px rgba(255, 255, 255, 0.1)'
          : '0 0 15px rgba(34, 211, 238, 0.15), inset 0 0 5px rgba(34, 211, 238, 0.05)'
      }}
      whileTap={{ scale: 0.96 }}
      {...(href && { href })}
      {...(!href && { onClick })}
      {...props}
    >
      {/* Background Energy Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-xl" />

      {/* Cyber Border SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
        <rect
          x="0" y="0" width="100%" height="100%"
          rx="999"
          className="fill-none stroke-cyan-500/0 group-hover:stroke-cyan-400 transition-all duration-500"
          style={{ 
            strokeDasharray: '20 1000',
            strokeDashoffset: '0',
            strokeWidth: '2px'
          }}
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0" to="-1000"
            dur="3s"
            repeatCount="indefinite"
          />
        </rect>
      </svg>

      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>

      {/* Digital Scanline */}
      <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-300">
        <div className="absolute inset-0 w-full h-[200%] bg-gradient-to-b from-transparent via-white to-transparent animate-scanline" />
      </div>

      {/* Glitch Overlay (Hidden by default, flashes on hover start) */}
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:animate-glitch pointer-events-none" style={{ animationIterationCount: 1, animationDuration: '0.2s' }} />
    </MotionTag>
  );
}
