'use client'

import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { useConsult } from './consult-provider'
import { buttonStyles } from '@/lib/button-styles'
import { cn } from '@/lib/utils'

type ConsultButtonProps = {
  procedure?: string
  children?: ReactNode
  variant?: 'solid' | 'outline' | 'link'
  className?: string
}

export function ConsultButton({ procedure, children = 'Agendar consulta', variant = 'solid', className }: ConsultButtonProps) {
  const { open } = useConsult()
  return (
    <button type="button" onClick={() => open(procedure)} className={cn(buttonStyles[variant], className)}>
      {children}
      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" aria-hidden="true" />
    </button>
  )
}
