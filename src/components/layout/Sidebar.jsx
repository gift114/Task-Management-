import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, ListChecks, CalendarDays, Calendar, CheckSquare,
  Briefcase, Home, Dumbbell, BookOpen, Pin, User, LogOut,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { CATEGORY_ICONS } from '../../data/constants'

const SIDEBAR_W = 260

const navItems = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard',  countKey: null },
  { to: '/tasks',     icon: ListChecks,      label: 'All Tasks',  countKey: 'all' },
  { to: '/today',     icon: CalendarDays,    label: 'Today',      countKey: 'today' },
  { to: '/upcoming',  icon: Calendar,        label: 'Upcoming',   countKey: 'upcoming' },
  { to: '/completed', icon: CheckSquare,     label: 'Completed',  countKey: 'completed' },
]

const categories = [
  { name: 'Work',     icon: Briefcase },
  { name: 'Personal', icon: Home },
  { name: 'Health',   icon: Dumbbell },
  { name: 'Learning', icon: BookOpen },
  { name: 'Other',    icon: Pin },
]

function NavItem({ to, icon: Icon, label, count, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-[14px] transition-all duration-100 mb-px cursor-pointer',
          isActive
            ? 'bg-accent-light text-accent-label font-medium'
            : 'text-secondary hover:bg-surface2 hover:text-primary',
        ].join(' ')
      }
    >
      <Icon size={16} className="flex-shrink-0" />
      <span className="flex-1">{label}</span>
      {count != null && (
        <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full bg-surface2 text-tertiary min-w-[22px] text-center">
          {count}
        </span>
      )}
    </NavLink>
  )
}

export default function Sidebar({ counts, isOpen, onClose, onCategorySelect, selectedCategory }) {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const initials = currentUser?.name
    ?.split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside
      style={{ width: SIDEBAR_W }}
      className={[
        'fixed top-0 left-0 bottom-0 z-[100]',
        'bg-surface border-r border-theme flex flex-col',
        'transition-transform duration-250',
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      ].join(' ')}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-theme">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-[6px] bg-accent flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 18 18" fill="white">
              <path d="M2 5h14v2H2zM2 9h10v2H2zM2 13h7v2H2z" />
            </svg>
          </div>
          <span className="font-serif text-[18px] text-primary">TaskManagement</span>
        </div>
        <button
          onClick={onClose}
          className="md:hidden text-tertiary hover:text-primary p-1"
        >
          ✕
        </button>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-tertiary px-2 mb-1">
          Menu
        </p>

        {navItems.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            count={item.countKey ? counts?.[item.countKey] : undefined}
            end={item.to === '/'}
          />
        ))}

        <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-tertiary px-2 mb-1 mt-4">
          Categories
        </p>

        {categories.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => onCategorySelect(selectedCategory === name ? null : name)}
            className={[
              'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-[14px] transition-all duration-100 mb-px',
              selectedCategory === name
                ? 'bg-accent-light text-accent-label font-medium'
                : 'text-secondary hover:bg-surface2 hover:text-primary',
            ].join(' ')}
          >
            <Icon size={16} className="flex-shrink-0" />
            <span>{name}</span>
          </button>
        ))}
      </div>

      {/* User footer */}
      <div className="border-t border-theme p-3">
        <div className="flex items-center gap-2.5 px-2.5 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-[13px] font-semibold flex-shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-primary truncate">
              {currentUser?.name}
            </p>
            <p className="text-[11px] text-tertiary truncate">{currentUser?.email}</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          <NavLink
            to="/profile"
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-[13px] font-medium
                       bg-surface border border-theme2 rounded-[8px] text-secondary hover:bg-surface2 transition-colors"
          >
            <User size={13} /> Profile
          </NavLink>
          <button
            onClick={handleLogout}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-[13px] font-medium
                       bg-surface border border-theme2 rounded-[8px] text-[var(--danger)] hover:bg-[var(--danger-light)] transition-colors"
          >
            <LogOut size={13} /> Sign Out
          </button>
        </div>
      </div>
    </aside>
  )
}
