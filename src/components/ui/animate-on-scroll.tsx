import React, { useEffect, useRef, useState } from 'react'

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  threshold?: number
  once?: boolean
}

export default function AnimateOnScroll({ children, className = '', threshold = 0.15, once = true, ...rest }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setVisible(true)
      return
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            if (once && obs) obs.disconnect()
          } else if (!once) {
            setVisible(false)
          }
        })
      },
      { threshold }
    )

    obs.observe(el)

    return () => obs.disconnect()
  }, [threshold, once])

  return (
    <div
      ref={ref}
      className={`${className} transform transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      {...rest}
    >
      {children}
    </div>
  )
}
