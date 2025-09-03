import React, { useEffect, useRef, useState } from 'react'

interface Props {
  children: React.ReactNode
  className?: string
  stagger?: number
  threshold?: number
}

export default function AnimateWords({ children, className = '', stagger = 120, threshold = 0.12 }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null)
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
            obs.disconnect()
          }
        })
      },
      { threshold }
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  type Token = { key: string; node: React.ReactNode; isSpace?: boolean }
  const tokens: Token[] = []
  React.Children.forEach(children, (child) => {
    if (typeof child === 'string') {
      const words = child.split(/(\s+)/).filter(Boolean)
      words.forEach((w, i) => {
        const isSpace = /^\s+$/.test(w)
        tokens.push({ key: `${w}-${tokens.length}-${i}`, node: w, isSpace })
      })
    } else if (typeof child === 'number') {
      tokens.push({ key: `num-${child}-${tokens.length}`, node: String(child) })
    } else if (React.isValidElement(child)) {
      tokens.push({ key: `el-${tokens.length}`, node: child })
    } else if (child == null) {
      // skip
    } else {
      tokens.push({ key: `tok-${tokens.length}`, node: String(child) })
    }
  })

  return (
    <span ref={ref} className={className} aria-hidden={false}>
      {tokens.map((t, i) => {
        if (t.isSpace) return <React.Fragment key={t.key}>{t.node}</React.Fragment>
        return (
          <span
            key={t.key}
            className={`inline-block transform transition-all duration-700 ease-out ${
              visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'
            }`}
            style={{ transitionDelay: `${i * stagger}ms` }}
          >
            {t.node}
          </span>
        )
      })}
    </span>
  )
}
