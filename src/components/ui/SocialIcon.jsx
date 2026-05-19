import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function SocialIcon({
  href,
  icon: Icon,
  label,
  className,
  color = '#00f0ff',
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        'flex items-center justify-center w-10 h-10 rounded-full border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm text-white/60 transition-all duration-300 hover:text-white hover:border-white/20',
        className
      )}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      style={{ '--icon-color': color }}
    >
      <Icon className="w-4 h-4" style={{ color: 'var(--icon-color)' }} />
    </motion.a>
  );
}
