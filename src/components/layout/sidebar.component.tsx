import { X } from 'lucide-react'
import { ReactNode } from 'react'

export function Sidebar({
  children,
  isOpen,
  onClose,
}: {
  children: ReactNode
  isOpen: boolean
  onClose: () => void
}) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button
        className='sidebar-close web-only'
        onClick={onClose}
        aria-label='Close menu'
      >
        <X size={20} />
      </button>
      {children}
    </aside>
  )
}
