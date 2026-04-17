import { useState, useCallback } from 'react'

let toastId = 0

/**
 * Manages a list of toast notifications with auto-dismiss.
 *
 * Usage:
 *   const { toasts, addToast, removeToast } = useToast()
 *   addToast('Task created!')
 *   addToast('Error!', 'error', 5000)
 */
export function useToast() {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addToast = useCallback(
    (message, type = 'default', duration = 3000) => {
      const id = ++toastId
      setToasts((prev) => [...prev, { id, message, type }])
      setTimeout(() => removeToast(id), duration)
      return id
    },
    [removeToast]
  )

  return { toasts, addToast, removeToast }
}
