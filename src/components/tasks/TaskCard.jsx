import Badge from '../ui/Badge'
import { formatDate, isOverdue } from '../../utils/dateHelpers'
import { STATUS_LABELS } from '../../data/constants'

export function BoardTaskCard({ task, onOpen, onToggle }) {
  const overdue = isOverdue(task)

  return (
    <div
      onClick={() => onOpen(task)}
      className="bg-surface border border-theme rounded-[10px] p-3.5 cursor-pointer
                 shadow-theme hover:shadow-theme-lg hover:-translate-y-px hover:border-theme2
                 transition-all duration-150 animate-fade-in"
    >
      {/* Check + title */}
      <div className="flex items-start gap-2 mb-2">
        <button
          onClick={(e) => { e.stopPropagation(); onToggle(task.id) }}
          aria-label={task.status === 'done' ? 'Reopen task' : 'Complete task'}
          className={[
            'w-[18px] h-[18px] mt-0.5 rounded-full border-2 flex-shrink-0',
            'flex items-center justify-center transition-all duration-150',
            task.status === 'done'
              ? 'bg-[var(--success)] border-[var(--success)] text-white'
              : 'border-theme2 hover:border-[var(--accent)]',
          ].join(' ')}
        >
          {task.status === 'done' && (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>

        <p
          className={[
            'text-[14px] font-medium leading-snug flex-1',
            task.status === 'done' ? 'line-through text-tertiary' : 'text-primary',
          ].join(' ')}
        >
          {task.title}
        </p>
      </div>

      {/* Meta row */}
      <div className="flex items-center flex-wrap gap-1.5 mt-2">
        <Badge variant={`priority-${task.priority}`}>{task.priority}</Badge>
        <Badge variant="category">{task.category}</Badge>
        {task.due && (
          <span
            className={[
              'ml-auto text-[11px] flex items-center gap-1',
              overdue ? 'text-[var(--danger)]' : 'text-tertiary',
            ].join(' ')}
          >
            📅 {formatDate(task.due)}
          </span>
        )}
      </div>
    </div>
  )
}

/* Horizontal list row.*/
export function ListTaskRow({ task, onOpen, onToggle }) {
  const overdue = isOverdue(task)

  return (
    <div
      onClick={() => onOpen(task)}
      className="flex items-center gap-3 bg-surface border border-theme rounded-[10px] px-4 py-3
                 cursor-pointer hover:border-theme2 hover:shadow-theme transition-all duration-100 animate-fade-in"
    >
      {/* Check */}
      <button
        onClick={(e) => { e.stopPropagation(); onToggle(task.id) }}
        aria-label={task.status === 'done' ? 'Reopen task' : 'Complete task'}
        className={[
          'w-[18px] h-[18px] rounded-full border-2 flex-shrink-0',
          'flex items-center justify-center transition-all duration-150',
          task.status === 'done'
            ? 'bg-[var(--success)] border-[var(--success)] text-white'
            : 'border-theme2 hover:border-[var(--accent)]',
        ].join(' ')}
      >
        {task.status === 'done' && (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      {/* Title */}
      <p
        className={[
          'flex-1 text-[14px] font-medium min-w-0 truncate',
          task.status === 'done' ? 'line-through text-tertiary' : 'text-primary',
        ].join(' ')}
      >
        {task.title}
      </p>

      {/* Right-side meta */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <Badge variant={`priority-${task.priority}`}>{task.priority}</Badge>
        <Badge variant={`status-${task.status}`}>{STATUS_LABELS[task.status]}</Badge>
        {task.due && (
          <span
            className={[
              'text-[11px] hidden sm:flex items-center gap-1',
              overdue ? 'text-[var(--danger)]' : 'text-tertiary',
            ].join(' ')}
          >
            📅 {formatDate(task.due)}
          </span>
        )}
      </div>
    </div>
  )
}
