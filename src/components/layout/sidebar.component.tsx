import { X } from 'lucide-react'
import { ReactNode } from 'react'
import { useDrawer } from './drawer-context'

export function Sidebar({ children }: { children: ReactNode }) {
  const { isOpen, close } = useDrawer()
  return (
    <aside id='sidebar' className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button
        className='sidebar-close icon-button web-only'
        onClick={close}
        aria-label='Close menu'
      >
        <X size={20} />
      </button>
      {children}
    </aside>
  )
}
