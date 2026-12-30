import { useEffect, useRef } from 'react'

export const SEALED_PROOFS = ['Deployed', 'Paper', 'Award']

export function Sello({ text }) {
  if (!text) return null
  if (!SEALED_PROOFS.includes(text)) {
    return (
      <span className="inline-block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
        {text}
      </span>
    )
  }
  return (
    <span
      data-seal
      className="seal inline-block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-seal-ink border-2 border-seal rounded-[3px] px-2.5 py-1 bg-seal-tint"
    >
      {text}
    </span>
  )
}

const NUMERALS = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' }

export function Clausula({ n, name, job, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in-view')
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in-view')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      id={`clause-${n}`}
      aria-label={`Clause ${NUMERALS[n]}: ${name}`}
      className="mt-20 first:mt-0 scroll-mt-8"
    >
      <div className="mb-8 reveal" data-reveal>
        <span aria-hidden="true" className="clause-rule" />
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight pt-4">
          {NUMERALS[n]}. {name}
        </h2>
        <p className="text-muted mt-2">{job}.</p>
      </div>
      {children}
    </section>
  )
}
