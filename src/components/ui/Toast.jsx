import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

/*Single toast notification.*/
function Toast({ id, message, type = 'default', onRemove }) {
  const [exiting, setExiting] = useState(false)

  const dismiss = () => {
    setExiting(true)
    setTimeout(() => onRemove(id), 280)
  }

  const typeStyles = {
    default: 'bg-[var(--text)] text-[var(--bg)]',
    success: 'bg-[var(--success)] text-white',
    error:   'bg-[var(--danger)] text-white',
  }

  return (
    <div
      className={[
        'flex items-center gap-3 px-4 py-2.5 rounded-[10px] shadow-theme-lg',
        'text-[13px] font-medium max-w-[300px] pointer-events-auto',
        typeStyles[type] ?? typeStyles.default,
        exiting ? 'animate-toast-out' : 'animate-toast-in',
      ].join(' ')}
    >
      <span className="flex-1">{message}</span>
      <button
        onClick={dismiss}
        className="opacity-60 hover:opacity-100 transition-opacity"
        aria-label="Dismiss"
      >
        <X size={13} />
      </button>
    </div>
  )
}

export default function ToastContainer({ toasts, onRemove }) {
  return (
    <div className="fixed bottom-6 right-6 z-[500] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <Toast key={t.id} {...t} onRemove={onRemove} />
      ))}
    </div>
  )
}
