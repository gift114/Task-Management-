import { createContext, useContext, useState } from 'react'
import { DEMO_USERS } from '../data/constants'

const AuthContext = createContext(null)

// In-memory user store — swap with API calls when adding a backend.
const userStore = [...DEMO_USERS]

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = sessionStorage.getItem('tf-user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const persistUser = (user) => {
    setCurrentUser(user)
    if (user) {
      sessionStorage.setItem('tf-user', JSON.stringify(user))
    } else {
      sessionStorage.removeItem('tf-user')
    }
  }

  /**
   * Sign in with email + password.
   * Returns { user } on success or throws an Error with a message.
   */
  const login = (email, password) => {
    const user = userStore.find(
      (u) => u.email === email && u.password === password
    )
    if (!user) throw new Error('Invalid email or password.')
    const { password: _, ...safeUser } = user
    persistUser(safeUser)
    return { user: safeUser }
  }

  /**
   * Create a new account.
   * Returns { user } on success or throws an Error with a message.
   */
  const signup = (name, email, password) => {
    if (userStore.find((u) => u.email === email)) {
      throw new Error('An account with that email already exists.')
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.')
    }
    const newUser = {
      id: 'u' + Date.now(),
      name,
      email,
      password,
      role: 'Team Member',
    }
    userStore.push(newUser)
    const { password: _, ...safeUser } = newUser
    persistUser(safeUser)
    return { user: safeUser }
  }

  /**
   * Update the display name of the current user.
   */
  const updateProfile = (name) => {
    const updated = { ...currentUser, name }
    const storeUser = userStore.find((u) => u.id === currentUser.id)
    if (storeUser) storeUser.name = name
    persistUser(updated)
  }

  const logout = () => persistUser(null)

  return (
    <AuthContext.Provider
      value={{ currentUser, login, signup, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
