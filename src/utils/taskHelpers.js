export function generateId() {
  return 't' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
}

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

export function sortTasks(tasks, by = 'created') {
  return [...tasks].sort((a, b) => {
    switch (by) {
      case 'created':
        return b.created - a.created
      case 'due':
        return (a.due || 'z').localeCompare(b.due || 'z')
      case 'priority':
        return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
      case 'title':
        return a.title.localeCompare(b.title)
      default:
        return 0
    }
  })
}

/*Filter tasks by priority (pass 'all' to skip filtering). */
export function filterByPriority(tasks, priority) {
  if (!priority || priority === 'all') return tasks
  return tasks.filter((t) => t.priority === priority)
}

/*Filter tasks by status (pass 'all' to skip filtering). */
export function filterByStatus(tasks, status) {
  if (!status || status === 'all') return tasks
  return tasks.filter((t) => t.status === status)
}

/*Filter tasks by a search string (matches title and description). */
export function filterBySearch(tasks, query) {
  if (!query) return tasks
  const q = query.toLowerCase()
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      (t.desc || '').toLowerCase().includes(q)
  )
}

/*Filter tasks by category.*/
export function filterByCategory(tasks, category) {
  if (!category) return tasks
  return tasks.filter((t) => t.category === category)
}
