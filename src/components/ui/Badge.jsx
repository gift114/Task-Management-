const variantClasses = {
  'priority-high':   'badge-high',
  'priority-medium': 'badge-medium',
  'priority-low':    'badge-low',
  'status-todo':       'status-todo',
  'status-inprogress': 'status-inprogress',
  'status-done':       'status-done',
  category: 'bg-[var(--purple-light)] text-[var(--purple)]',
}

export default function Badge({ variant = 'category', children, className = '' }) {
  return (
    <span
      className={[
        'inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold',
        variantClasses[variant] ?? '',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
