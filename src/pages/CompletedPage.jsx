import { useOutletContext } from 'react-router-dom'
import { useTasks } from '../hooks/useTasks'
import { ListTaskRow } from '../components/tasks/TaskCard'
import EmptyState from '../components/ui/EmptyState'

export default function CompletedPage() {
  const { openEditTask, handleToggleDone } = useOutletContext()
  const { completedTasks } = useTasks()

  return (
    <div className="animate-fade-in">
      <p className="text-[13px] text-tertiary mb-4">
        {completedTasks.length} completed task{completedTasks.length !== 1 ? 's' : ''}
      </p>
      <div className="flex flex-col gap-2">
        {completedTasks.length === 0 ? (
          <EmptyState
            icon="✅"
            message="No completed tasks yet"
            sub="Finish a task and it will appear here."
          />
        ) : (
          completedTasks.map((task) => (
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
