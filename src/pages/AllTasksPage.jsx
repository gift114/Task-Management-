import { useOutletContext } from 'react-router-dom'
import { useTasks } from '../hooks/useTasks'
import { ListTaskRow } from '../components/tasks/TaskCard'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { sortTasks, filterByStatus, filterBySearch, filterByCategory } from '../utils/taskHelpers'

const STATUS_FILTERS = [
  { value: 'all',        label: 'All' },
  { value: 'todo',       label: 'To Do' },
  { value: 'inprogress', label: 'In Progress' },
  { value: 'done',       label: 'Done' },
]

const SORT_OPTIONS = [
  { value: 'created',  label: 'Date Created' },
  { value: 'due',      label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title',    label: 'Title' },
]

export default function AllTasksPage() {
  const { openEditTask, handleToggleDone, openNewTask } = useOutletContext()
  const {
    tasks,
    statusFilter, setStatus,
    sortBy, setSortBy,
    searchQuery,
    categoryFilter,
  } = useTasks()

  let displayed = tasks
  displayed = filterBySearch(displayed, searchQuery)
  displayed = filterByCategory(displayed, categoryFilter)
  displayed = filterByStatus(displayed, statusFilter)
  displayed = sortTasks(displayed, sortBy)

  return (
    <div className="animate-fade-in">
      {/* Filters row */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setStatus(f.value)}
            className={[
              'px-3.5 py-1 rounded-full text-[13px] font-medium border transition-all duration-100',
              statusFilter === f.value
                ? 'bg-accent text-white border-accent'
                : 'bg-surface text-secondary border-theme2 hover:bg-surface2 hover:text-primary',
            ].join(' ')}
          >
            {f.label}
          </button>
        ))}

        <div className="ml-auto">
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

      {/* Task list */}
      <div className="flex flex-col gap-2">
        {displayed.length === 0 ? (
          <EmptyState
            message="No tasks found"
            sub="Try adjusting your filters or create a new task."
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
    </div>
  )
}
