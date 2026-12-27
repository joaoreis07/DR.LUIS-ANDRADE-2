'use client'

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  as?: ElementType
  children?: ReactNode
  className?: string
  variant?: 'fade' | 'image' | 'line' | 'line-v' | 'none'
  delay?: number
  threshold?: number
  style?: CSSProperties
}

const variantClass = {
  fade: 'reveal',
  image: 'reveal-image',
  line: 'light-line',
  'line-v': 'light-line-v',
  none: '',
}

export function Reveal({
  as: Tag = 'div',
  children,
  className,
  variant = 'fade',
  delay = 0,
  threshold = 0.15,
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState<boolean | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    setVisible(false)
    const mobile = window.matchMedia('(max-width: 767px)').matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: mobile ? 0.04 : threshold, rootMargin: mobile ? '0px 0px 0px 0px' : '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <Tag
      ref={ref}
      data-visible={visible ?? undefined}
      className={cn(variantClass[variant], className)}
      style={{ '--delay': `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
