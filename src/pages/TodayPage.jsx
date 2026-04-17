import { useOutletContext } from 'react-router-dom'
import { useTasks } from '../hooks/useTasks'
import { ListTaskRow } from '../components/tasks/TaskCard'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'

export default function TodayPage() {
  const { openEditTask, handleToggleDone, openNewTask } = useOutletContext()
  const { todayTasks } = useTasks()

  return (
    <div className="animate-fade-in">
      <p className="text-[13px] text-tertiary mb-4">
        Tasks due today or overdue — {todayTasks.length} item{todayTasks.length !== 1 ? 's' : ''}
      </p>
      <div className="flex flex-col gap-2">
        {todayTasks.length === 0 ? (
          <EmptyState
            icon="🎉"
            message="You're all caught up!"
            sub="No tasks due today. Enjoy your day."
            action={<Button variant="primary" size="sm" onClick={openNewTask}>+ New Task</Button>}
          />
        ) : (
          todayTasks.map((task) => (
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
