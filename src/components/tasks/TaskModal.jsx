import { useState, useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { CATEGORIES, STATUS, PRIORITY } from '../../data/constants'

const DEFAULT_FORM = {
  title:    '',
  desc:     '',
  status:   STATUS.TODO,
  priority: PRIORITY.MEDIUM,
  category: 'Work',
  due:      '',
}

function validate(form) {
  const errors = {}
  if (!form.title.trim()) errors.title = 'Title is required.'
  return errors
}

/**
 * Create / edit task modal.
 *
 * Props:
 *   isOpen   — boolean
 *   onClose  — () => void
 *   onSave   — (formData) => void
 *   onDelete — (id) => void
 *   task     — task object to edit, or null for create
 */
export default function TaskModal({ isOpen, onClose, onSave, onDelete, task }) {
  const isEditing = !!task
  const [form, setForm]     = useState(DEFAULT_FORM)
  const [errors, setErrors] = useState({})

  // Populate form when editing an existing task.
  useEffect(() => {
    if (task) {
      setForm({
        title:    task.title ?? '',
        desc:     task.desc ?? '',
        status:   task.status ?? STATUS.TODO,
        priority: task.priority ?? PRIORITY.MEDIUM,
        category: task.category ?? 'Work',
        due:      task.due ?? '',
      })
    } else {
      setForm(DEFAULT_FORM)
    }
    setErrors({})
  }, [task, isOpen])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSave = () => {
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    onSave({ ...form, due: form.due || null })
  }

  const handleDelete = () => {
    if (window.confirm('Delete this task? This cannot be undone.')) {
      onDelete(task.id)
    }
  }

  const footer = (
    <>
      {isEditing && (
        <Button variant="danger" size="sm" onClick={handleDelete} className="mr-auto">
          <Trash2 size={13} /> Delete
        </Button>
      )}
      <Button variant="default" size="sm" onClick={onClose}>
        Cancel
      </Button>
      <Button variant="primary" size="sm" onClick={handleSave}>
        {isEditing ? 'Save Changes' : 'Create Task'}
      </Button>
    </>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'New Task'}
      footer={footer}
    >
      <div className="flex flex-col gap-4">
        {/* Title */}
        <Input
          label="Task Title *"
          placeholder="What needs to be done?"
          value={form.title}
          onChange={set('title')}
          error={errors.title}
          autoFocus
        />

        {/* Description */}
        <Input
          as="textarea"
          label="Description"
          placeholder="Add more detail…"
          value={form.desc}
          onChange={set('desc')}
        />

        {/* Status + Priority */}
        <div className="grid grid-cols-2 gap-3">
          <Input as="select" label="Status" value={form.status} onChange={set('status')}>
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </Input>

          <Input as="select" label="Priority" value={form.priority} onChange={set('priority')}>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </Input>
        </div>

        {/* Category + Due date */}
        <div className="grid grid-cols-2 gap-3">
          <Input as="select" label="Category" value={form.category} onChange={set('category')}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Input>

          <Input
            type="date"
            label="Due Date"
            value={form.due}
            onChange={set('due')}
          />
        </div>
      </div>
    </Modal>
  )
}
