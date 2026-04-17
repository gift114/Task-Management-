import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import ToastContainer from '../ui/Toast'
import { useToast } from '../../hooks/useToast'
import { useTasks } from '../../hooks/useTasks'
import TaskModal from '../tasks/TaskModal'

export default function AppLayout() {
  const { toasts, addToast, removeToast } = useToast()
  const taskCtx = useTasks()

  const [modalOpen, setModalOpen]     = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const openNewTask = () => {
    setEditingTask(null)
    setModalOpen(true)
  }

  const openEditTask = (task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTask(null)
  }

  const handleSaveTask = (data) => {
    if (editingTask) {
      taskCtx.updateTask({ ...editingTask, ...data })
      addToast('Task updated ✓')
    } else {
      taskCtx.createTask(data)
      addToast('Task created ✓')
    }
    closeModal()
  }

  const handleDeleteTask = (id) => {
    taskCtx.deleteTask(id)
    addToast('Task deleted')
    closeModal()
  }

  const handleToggleDone = (id) => {
    taskCtx.toggleDone(id)
    const t = taskCtx.tasks.find((t) => t.id === id)
    addToast(t?.status === 'done' ? 'Task reopened' : '✅ Task completed!')
  }

  const outletContext = {
    openNewTask,
    openEditTask,
    handleToggleDone,
    addToast,
    ...taskCtx,
  }

  return (
    <div className="flex min-h-screen bg-app">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[90] md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        counts={taskCtx.counts}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onCategorySelect={(cat) => {
          taskCtx.setCategory(cat)
          setSidebarOpen(false)
        }}
        selectedCategory={taskCtx.categoryFilter}
      />

      <div className="flex-1 flex flex-col md:ml-[260px]">
        <Topbar
          onMenuToggle={() => setSidebarOpen(true)}
          onNewTask={openNewTask}
          searchQuery={taskCtx.searchQuery}
          onSearch={taskCtx.setSearch}
        />

        <main className="flex-1 p-4 md:p-6">
          <Outlet context={outletContext} />
        </main>
      </div>

      {/* FAB — mobile only */}
      <button
        onClick={openNewTask}
        className="md:hidden fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full bg-accent text-white
                   flex items-center justify-center text-2xl shadow-theme-lg
                   hover:scale-105 active:scale-95 transition-transform"
        aria-label="New Task"
      >
        +
      </button>

      <TaskModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
        task={editingTask}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
