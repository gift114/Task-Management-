import { useMemo, useState } from 'react'
import { useTaskContext } from '../context/TaskContext'
import {
  sortTasks,
  filterByPriority,
  filterByStatus,
  filterBySearch,
  filterByCategory,
} from '../utils/taskHelpers'
import { isOverdue, isToday, isDueWithin, todayStr } from '../utils/dateHelpers'

/**
 * Main hook for consuming and filtering tasks.
 * Returns both raw tasks and pre-computed filtered views.
 */
export function useTasks() {
  const ctx = useTaskContext()
  const { tasks } = ctx

  // ── Shared UI state ──────────────────────────────────────────────────────
  const [sortBy, setSortBy]           = useState('created')
  const [priorityFilter, setPriority] = useState('all')
  const [statusFilter, setStatus]     = useState('all')
  const [searchQuery, setSearch]      = useState('')
  const [categoryFilter, setCategory] = useState(null)

  // ── Derived filtered + sorted lists ─────────────────────────────────────

  const filtered = useMemo(() => {
    let ts = tasks
    ts = filterBySearch(ts, searchQuery)
    ts = filterByCategory(ts, categoryFilter)
    ts = filterByPriority(ts, priorityFilter)
    ts = filterByStatus(ts, statusFilter)
    return sortTasks(ts, sortBy)
  }, [tasks, searchQuery, categoryFilter, priorityFilter, statusFilter, sortBy])

  const todayTasks = useMemo(
    () =>
      sortTasks(
        tasks.filter(
          (t) => (isToday(t) || isOverdue(t)) && t.status !== 'done'
        ),
        sortBy
      ),
    [tasks, sortBy]
  )

  const upcomingTasks = useMemo(
    () =>
      sortTasks(
        tasks.filter((t) => isDueWithin(t, 7) && t.status !== 'done'),
        sortBy
      ),
    [tasks, sortBy]
  )

  const completedTasks = useMemo(
    () => sortTasks(tasks.filter((t) => t.status === 'done'), sortBy),
    [tasks, sortBy]
  )

  // ── Stats ────────────────────────────────────────────────────────────────

  const stats = useMemo(() => {
    const total     = tasks.length
    const done      = tasks.filter((t) => t.status === 'done').length
    const inProgress= tasks.filter((t) => t.status === 'inprogress').length
    const todo      = tasks.filter((t) => t.status === 'todo').length
    const overdue   = tasks.filter((t) => isOverdue(t)).length
    const pct       = total ? Math.round((done / total) * 100) : 0
    return { total, done, inProgress, todo, overdue, pct }
  }, [tasks])

  // ── Nav counts ───────────────────────────────────────────────────────────

  const counts = useMemo(() => ({
    all:       tasks.filter((t) => t.status !== 'done').length,
    today:     todayTasks.length,
    upcoming:  upcomingTasks.length,
    completed: completedTasks.length,
  }), [tasks, todayTasks, upcomingTasks, completedTasks])

  return {
    ...ctx,
    // Filtered views
    filtered,
    todayTasks,
    upcomingTasks,
    completedTasks,
    stats,
    counts,
    // Filter state
    sortBy,      setSortBy,
    priorityFilter, setPriority,
    statusFilter,   setStatus,
    searchQuery,    setSearch,
    categoryFilter, setCategory,
  }
}
