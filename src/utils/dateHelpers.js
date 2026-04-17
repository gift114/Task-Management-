export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr + 'T00:00:00')
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const diff = Math.round((d - now) / 86400000)
  if (diff === 0)  return 'Today'
  if (diff === 1)  return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  if (diff < 0)   return `${Math.abs(diff)}d overdue`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function todayStr() {
  return new Date().toISOString().split('T')[0]
}

/*Returns true if the task is past its due date and not done.*/
export function isOverdue(task) {
  if (!task.due || task.status === 'done') return false
  return task.due < todayStr()
}

/*Returns true if the task is due today.*/
export function isToday(task) {
  return task.due === todayStr()
}

/*Returns true if the task is due within the next N days (exclusive of today).*/
export function isDueWithin(task, days) {
  if (!task.due) return false
  const limit = new Date()
  limit.setDate(limit.getDate() + days)
  return task.due > todayStr() && new Date(task.due) <= limit
}
