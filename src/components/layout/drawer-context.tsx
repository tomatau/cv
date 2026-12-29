import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { usePreventOverflow } from '@/components/utils'

type DrawerContextValue = {
  isOpen: boolean
  open: () => void
  close: () => void
}

const noop = () => void 0

const DrawerContext = createContext<DrawerContextValue>({
  isOpen: false,
  open: noop,
  close: noop,
})

export function DrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  usePreventOverflow({ enabled: isOpen })

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <DrawerContext
      value={{
        isOpen,
        open: () => setIsOpen(true),
        close,
      }}
    >
      {children}
    </DrawerContext>
  )
}

export function useDrawer() {
  return useContext(DrawerContext)
}
