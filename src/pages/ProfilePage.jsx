import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

export default function ProfilePage() {
  const { addToast } = useOutletContext()
  const { currentUser, updateProfile } = useAuth()

  const [name, setName]     = useState(currentUser?.name ?? '')
  const [saved, setSaved]   = useState(false)

  const initials = currentUser?.name
    ?.split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) ?? '?'

  const handleSave = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    updateProfile(name.trim())
    addToast('Profile updated ✓')
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="animate-fade-in max-w-md">
      <div className="bg-surface border border-theme rounded-lg p-6">
        {/* Avatar */}
        <div className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center text-[22px] font-semibold mb-5">
          {initials}
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <Input
            label="Full Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />

          <Input
            label="Email"
            type="email"
            value={currentUser?.email ?? ''}
            readOnly
            className="opacity-60 cursor-not-allowed"
          />

          <Input
            label="Role"
            type="text"
            value={currentUser?.role ?? 'Team Member'}
            readOnly
            className="opacity-60 cursor-not-allowed"
          />

          <Button variant="primary" type="submit">
            {saved ? 'Saved ✓' : 'Save Changes'}
          </Button>
        </form>
      </div>
    </div>
  )
}
