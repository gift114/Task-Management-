import { Menu, Search, Plus, Sun, Moon } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import Button from '../ui/Button'
import { useTheme } from '../../context/ThemeContext'

const PAGE_TITLES = {
  '/':          'Dashboard',
  '/tasks':     'All Tasks',
  '/today':     'Today',
  '/upcoming':  'Upcoming',
  '/completed': 'Completed',
  '/profile':   'My Profile',
}

export default function Topbar({ onMenuToggle, onNewTask, searchQuery, onSearch }) {
  const { isDark, toggleDark } = useTheme()
  const { pathname } = useLocation()

  const title = PAGE_TITLES[pathname] ?? 'TaskFlow'

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-theme h-[60px] flex items-center gap-3 px-4 md:px-6">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuToggle}
        className="md:hidden text-secondary hover:text-primary p-1 rounded-[6px] hover:bg-surface2 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <h1 className="font-serif text-[20px] text-primary flex-1">{title}</h1>

      {/* Search */}
      <div className="flex items-center gap-2 bg-surface2 border border-theme rounded-[8px] px-3 py-1.5 w-36 sm:w-52 focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_12%,transparent)] transition-all">
        <Search size={14} className="text-tertiary flex-shrink-0" />
        <input
          type="text"
          placeholder="Search…"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          className="flex-1 bg-transparent text-[14px] text-primary placeholder:text-tertiary outline-none"
        />
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={toggleDark}
        className="p-2 rounded-[6px] text-secondary hover:text-primary hover:bg-surface2 transition-colors"
        aria-label="Toggle dark mode"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      {/* New task — desktop */}
      <Button variant="primary" size="sm" onClick={onNewTask} className="hidden sm:inline-flex gap-1.5">
        <Plus size={14} /> New Task
      </Button>
    </header>
  )
}
