import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import Masthead from './components/Masthead'
import Antecedentes from './components/Antecedentes'
import Sistemas from './components/Sistemas'
import Historial from './components/Historial'
import Firma from './components/Firma'
import { CANDIDATE } from './data.js'

function ReadingRule() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-40 h-0.5">
      <div
        className="h-full origin-left bg-ink"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}

function ScrollCue() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const onScroll = () => {
      const { scrollY, innerHeight } = window
      const max = document.documentElement.scrollHeight - innerHeight
      setVisible(max <= 0 || scrollY < max - 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <a
      href="#clause-1"
      aria-label="Scroll down to Clause I"
      className={`fixed bottom-5 left-1/2 z-40 -translate-x-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-dark bg-card text-ink transition-[opacity,border-color,background-color] duration-200 hover:border-ink hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-seal ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <span aria-hidden="true" className="scroll-cue-ring absolute inset-0 rounded-full border border-ink" />
      <ArrowDown size={18} strokeWidth={2.2} aria-hidden="true" className="scroll-cue-arrow" />
    </a>
  )
}

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!('IntersectionObserver' in window) || reduced) {
      els.forEach((el) => el.classList.add('revealed'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <div className="min-h-screen bg-paper text-ink">
      <ReadingRule />
      <ScrollCue />
      <main className="max-w-3xl mx-auto px-4 sm:px-8 pt-8 pb-16">
        <Masthead />
        <Antecedentes />
        <Sistemas />
        <Historial />
        <Firma />
      </main>
      <footer className="border-t-2 border-ink">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-faint tnum">
            File closed · {new Date().getFullYear()} · {CANDIDATE.name}
          </span>
          <span className="font-mono text-[11px] text-faint">
            built with react + tailwind
          </span>
        </div>
      </footer>
    </div>
  )
}
