import { useOutletContext } from 'react-router-dom'
import { useTasks } from '../hooks/useTasks'
import { ListTaskRow } from '../components/tasks/TaskCard'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'

export default function UpcomingPage() {
  const { openEditTask, handleToggleDone, openNewTask } = useOutletContext()
  const { upcomingTasks } = useTasks()

  return (
    <div className="animate-fade-in">
      <p className="text-[13px] text-tertiary mb-4">
        Tasks due in the next 7 days — {upcomingTasks.length} item{upcomingTasks.length !== 1 ? 's' : ''}
      </p>
      <div className="flex flex-col gap-2">
        {upcomingTasks.length === 0 ? (
          <EmptyState
            icon="🗓"
            message="Nothing coming up"
            sub="No tasks due in the next 7 days."
            action={<Button variant="primary" size="sm" onClick={openNewTask}>+ New Task</Button>}
          />
        ) : (
          upcomingTasks.map((task) => (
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
