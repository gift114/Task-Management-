import { BoardTaskCard } from './TaskCard'

const COL_STYLES = {
  todo:       { dot: 'bg-[var(--text3)]',    label: 'To Do' },
  inprogress: { dot: 'bg-[var(--accent)]',   label: 'In Progress' },
  done:       { dot: 'bg-[var(--success)]',  label: 'Done' },
}

export default function BoardColumn({ status, tasks, onOpen, onToggle }) {
  const { dot, label } = COL_STYLES[status] ?? COL_STYLES.todo

  return (
    <div className="bg-surface2 border border-theme rounded-lg flex flex-col min-h-[200px]">
      {/* Column header */}
      <div className="flex items-center gap-2 px-4 py-3.5 border-b border-theme">
        <div className={`w-2.5 h-2.5 rounded-full ${dot}`} />
        <h3 className="text-[14px] font-semibold text-primary flex-1">{label}</h3>
        <span className="text-[12px] font-semibold text-tertiary bg-surface border border-theme px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      {/* Cards */}
      <div className="p-2.5 flex flex-col gap-2 flex-1">
        {tasks.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-[13px] text-tertiary py-6">
            No tasks
          </div>
        ) : (
          tasks.map((task) => (
            <BoardTaskCard
              key={task.id}
              task={task}
              onOpen={onOpen}
              onToggle={onToggle}
            />
          ))
        )}
      </div>
    </div>
  )
}
