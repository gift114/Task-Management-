import { createContext, useContext, useReducer, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { generateId } from '../utils/taskHelpers'

const TaskContext = createContext(null)

function taskReducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return action.tasks

    case 'CREATE':
      return [action.task, ...state]

    case 'UPDATE':
      return state.map((t) =>
        t.id === action.task.id ? { ...t, ...action.task } : t
      )

    case 'DELETE':
      return state.filter((t) => t.id !== action.id)

    case 'TOGGLE_DONE':
      return state.map((t) =>
        t.id === action.id
          ? { ...t, status: t.status === 'done' ? 'todo' : 'done' }
          : t
      )

    default:
      return state
  }
}


export function TaskProvider({ children }) {
  const { currentUser } = useAuth()
  const [tasks, dispatch] = useReducer(taskReducer, [])

  // Load tasks for the current user from localStorage (or seed sample data).
  useEffect(() => {
    if (!currentUser) return
    const key = `tf-tasks-${currentUser.id}`
    const stored = localStorage.getItem(key)
    if (stored) {
      dispatch({ type: 'LOAD', tasks: JSON.parse(stored) })
    } else {
      dispatch({ type: 'LOAD', tasks: [] })
    }
  }, [currentUser])

  // Persist whenever tasks change.
  useEffect(() => {
    if (!currentUser || tasks.length === 0) return
    localStorage.setItem(`tf-tasks-${currentUser.id}`, JSON.stringify(tasks))
  }, [tasks, currentUser])

  // Actions

  const createTask = (data) => {
    const task = {
      id: generateId(),
      userId: currentUser.id,
      created: Date.now(),
      desc: '',
      due: null,
      ...data,
    }
    dispatch({ type: 'CREATE', task })
    return task
  }

  const updateTask = (task) => dispatch({ type: 'UPDATE', task })

  const deleteTask = (id) => dispatch({ type: 'DELETE', id })

  const toggleDone = (id) => dispatch({ type: 'TOGGLE_DONE', id })

  // Tasks scoped to the current user.
  const myTasks = currentUser
    ? tasks.filter((t) => t.userId === currentUser.id)
    : []

  return (
    <TaskContext.Provider
      value={{ tasks: myTasks, createTask, updateTask, deleteTask, toggleDone }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export function useTaskContext() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTaskContext must be used inside TaskProvider')
  return ctx
}
