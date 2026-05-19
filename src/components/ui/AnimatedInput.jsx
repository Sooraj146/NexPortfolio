import { cn } from '../../utils/cn';

export default function AnimatedInput({
  label,
  type = 'text',
  name,
  placeholder,
  required,
  className,
  textarea = false,
  ...props
}) {
  const InputComponent = textarea ? 'textarea' : 'input';

  return (
    <div className={cn('relative group', className)}>
      {label && (
        <label className="block text-xs font-mono uppercase tracking-wider text-white/50 mb-2 transition-colors group-focus-within:text-neon-cyan">
          {label}
        </label>
      )}
      <div className="relative">
        <InputComponent
          type={textarea ? undefined : type}
          name={name}
          placeholder={placeholder}
          required={required}
          className={cn(
            'w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 text-white placeholder:text-white/20 transition-all duration-300 outline-none',
            'focus:border-cyan-500/50 focus:bg-white/[0.05] focus:shadow-[0_0_20px_rgba(0,240,255,0.1)] text-sm md:text-base',
            textarea ? 'py-3 md:py-4 min-h-[120px] md:min-h-[140px] resize-none' : 'py-2.5 md:py-3 h-10 md:h-11'
          )}
          {...props}
        />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-300 group-focus-within:w-full" />
      </div>
    </div>
  );
}
