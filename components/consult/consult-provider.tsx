'use client'

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { ConsultDialog } from './consult-dialog'

type ConsultContextValue = {
  open: (procedure?: string) => void
}

const ConsultContext = createContext<ConsultContextValue | null>(null)

export function ConsultProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [initialProcedure, setInitialProcedure] = useState<string | undefined>()
  const [session, setSession] = useState(0)

  const open = useCallback((procedure?: string) => {
    setInitialProcedure(procedure)
    setSession((value) => value + 1)
    requestAnimationFrame(() => dialogRef.current?.showModal())
  }, [])

  const value = useMemo(() => ({ open }), [open])

  return (
    <ConsultContext.Provider value={value}>
      {children}
      <ConsultDialog
        key={session}
        ref={dialogRef}
        initialProcedure={initialProcedure}
        onClose={() => dialogRef.current?.close()}
      />
    </ConsultContext.Provider>
  )
}

export function useConsult() {
  const context = useContext(ConsultContext)
  if (!context) throw new Error('useConsult deve ser usado dentro de ConsultProvider')
  return context
}
