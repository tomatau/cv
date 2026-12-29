import { createContext, ReactNode, useContext, useState } from 'react'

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
  return (
    <DrawerContext
      value={{
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
      }}
    >
      {children}
    </DrawerContext>
  )
}

export function useDrawer() {
  return useContext(DrawerContext)
}
