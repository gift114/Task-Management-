import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { LayoutGrid, List } from 'lucide-react'
import { useTasks } from '../hooks/useTasks'
import StatCard from '../components/ui/StatCard'
import BoardColumn from '../components/tasks/BoardColumn'
import { ListTaskRow } from '../components/tasks/TaskCard'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { filterByPriority, sortTasks } from '../utils/taskHelpers'

const PRIORITY_FILTERS = [
  { value: 'all',    label: 'All' },
  { value: 'high',   label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low',    label: 'Low' },
]

const SORT_OPTIONS = [
  { value: 'created',  label: 'Date Created' },
  { value: 'due',      label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title',    label: 'Title' },
]

export default function DashboardPage() {
  const { openEditTask, handleToggleDone, openNewTask } = useOutletContext()
  const {
    tasks, stats,
    searchQuery, categoryFilter,
    sortBy, setSortBy,
  } = useTasks()

  const [viewMode,      setViewMode]      = useState('board') // 'board' | 'list'
  const [priorityFilter, setPriority]     = useState('all')

  // Apply additional local filters on top of global ones
  let displayed = tasks
  if (searchQuery) displayed = displayed.filter(t =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (t.desc || '').toLowerCase().includes(searchQuery.toLowerCase())
  )
  if (categoryFilter) displayed = displayed.filter(t => t.category === categoryFilter)
  displayed = filterByPriority(displayed, priorityFilter)
  displayed = sortTasks(displayed, sortBy)

  return (
    <div className="animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Tasks"  value={stats.total}      sub={`${stats.todo} to do`} />
        <StatCard label="In Progress"  value={stats.inProgress} sub="Active tasks"          accent="var(--accent)" />
        <StatCard label="Completed"    value={stats.done}       sub={`${stats.pct}% done`}  accent="var(--success)" />
        <StatCard
          label="Overdue"
          value={stats.overdue}
          sub={stats.overdue > 0 ? 'Needs attention' : 'All on track'}
          accent={stats.overdue > 0 ? 'var(--danger)' : undefined}
        />
      </div>

      {/* Filters + view toggle */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {PRIORITY_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setPriority(f.value)}
            className={[
              'px-3.5 py-1 rounded-full text-[13px] font-medium border transition-all duration-100',
              priorityFilter === f.value
                ? 'bg-accent text-white border-accent'
                : 'bg-surface text-secondary border-theme2 hover:bg-surface2 hover:text-primary',
            ].join(' ')}
          >
            {f.label}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2">
          {/* View toggle */}
          <div className="flex gap-1">
            {[
              { mode: 'board', Icon: LayoutGrid },
              { mode: 'list',  Icon: List },
            ].map(({ mode, Icon }) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={[
                  'w-8 h-8 flex items-center justify-center rounded-[6px] border transition-all duration-100',
                  viewMode === mode
                    ? 'bg-accent text-white border-accent'
                    : 'bg-surface text-tertiary border-theme2 hover:bg-surface2 hover:text-primary',
                ].join(' ')}
                aria-label={`${mode} view`}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 bg-surface border border-theme2 rounded-[8px] text-[13px] text-secondary outline-none cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Board view */}
      {viewMode === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['todo', 'inprogress', 'done'].map((status) => (
            <BoardColumn
              key={status}
              status={status}
              tasks={displayed.filter((t) => t.status === status)}
              onOpen={openEditTask}
              onToggle={handleToggleDone}
            />
          ))}
        </div>
      )}

      {/* List view */}
      {viewMode === 'list' && (
        <div className="flex flex-col gap-2">
          {displayed.length === 0 ? (
            <EmptyState
              message="No tasks found"
              sub="Try adjusting your filters or add a new task."
              action={<Button variant="primary" size="sm" onClick={openNewTask}>+ New Task</Button>}
            />
          ) : (
            displayed.map((task) => (
              <ListTaskRow
                key={task.id}
                task={task}
                onOpen={openEditTask}
                onToggle={handleToggleDone}
              />
            ))
          )}
        </div>
      )}
    </div>
  )
}
