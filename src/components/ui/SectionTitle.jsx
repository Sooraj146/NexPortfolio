import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function SectionTitle({
  title,
  subtitle,
  align = 'center',
  className,
  hideLines = false,
}) {
  const alignClass = {
    center: 'text-center',
    left: 'text-left',
    right: 'text-right',
  }[align];

  return (
    <motion.div
      className={cn('mb-12 md:mb-16 relative py-4', alignClass, className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* HUD Lines */}
      {!hideLines && (
        <div className={cn(
          "absolute top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent",
          align === 'center' ? "left-0 right-0" : align === 'left' ? "left-0 w-64" : "right-0 w-64"
        )} />
      )}

      {subtitle && (
        <span className="inline-block text-[10px] font-mono uppercase tracking-[0.4em] text-cyan-400 mb-3 px-2 py-0.5 border-l-2 border-cyan-500/50 bg-cyan-500/5">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight uppercase">
        <span className="text-gradient">{title}</span>
      </h2>
      
      {!hideLines && (
        <div
          className={cn(
            'mt-6 h-1 w-24 bg-gradient-to-r from-cyan-500/50 to-purple-500/50 rounded-full',
            align === 'center' && 'mx-auto',
            align === 'right' && 'ml-auto'
          )}
        />
      )}
    </motion.div>
  );
}
