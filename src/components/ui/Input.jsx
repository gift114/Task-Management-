import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  { as: Tag = 'input', label, error, className = '', children, ...props },
  ref
) {
  const base = [
    'w-full px-3.5 py-2.5 rounded-[10px]',
    'bg-surface border border-theme2 text-primary',
    'text-[15px] font-sans outline-none transition-all duration-150',
    'placeholder:text-tertiary',
    'focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_15%,transparent)]',
    error ? 'border-[var(--danger)]' : '',
    Tag === 'textarea' ? 'resize-vertical min-h-[80px]' : '',
    className,
  ].join(' ')

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-[12px] font-semibold uppercase tracking-wider text-secondary">
          {label}
        </label>
      )}
      <Tag ref={ref} className={base} {...props}>
        {children}
      </Tag>
      {error && (
        <p className="text-[12px] text-[var(--danger)]">{error}</p>
      )}
    </div>
  )
})

export default Input
