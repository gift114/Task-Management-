import { forwardRef } from 'react'

const variants = {
  primary: 'bg-accent text-white border-transparent hover:opacity-90',
  default: 'bg-surface text-secondary border-theme2 hover:bg-surface2',
  danger:  'text-[var(--danger)] border-[color-mix(in_srgb,var(--danger)_30%,transparent)] hover:bg-[var(--danger-light)] bg-surface',
  ghost:   'bg-transparent border-transparent text-secondary hover:bg-surface2',
}

const sizes = {
  sm: 'px-3 py-1.5 text-[13px] gap-1.5',
  md: 'px-4 py-2 text-[14px] gap-2',
  lg: 'px-5 py-2.5 text-[15px] gap-2',
  icon: 'p-2 w-8 h-8',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'default',
    size = 'md',
    fullWidth = false,
    className = '',
    disabled,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center font-medium rounded-[10px]',
        'border transition-all duration-150 active:scale-[0.98] cursor-pointer',
        'whitespace-nowrap select-none',
        variants[variant] ?? variants.default,
        sizes[size] ?? sizes.md,
        fullWidth ? 'w-full' : '',
        disabled ? 'opacity-50 pointer-events-none' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
})

export default Button
