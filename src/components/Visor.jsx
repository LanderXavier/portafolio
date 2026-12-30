import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function Visor({ images, index, title, onIndex, onClose }) {
  const total = images.length
  const startX = useRef(null)
  const closeRef = useRef(null)

  const go = useCallback(
    (delta) => onIndex((index + delta + total) % total),
    [index, total, onIndex],
  )

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    return () => {
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [go, onClose])

  const onTouchStart = (e) => {
    startX.current = e.changedTouches[0].clientX
  }

  const onTouchEnd = (e) => {
    if (startX.current === null) return
    const delta = e.changedTouches[0].clientX - startX.current
    startX.current = null
    if (Math.abs(delta) > 45 && total > 1) go(delta < 0 ? 1 : -1)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} · exhibit viewer`}
      onClick={onClose}
      className="visor-in fixed inset-0 z-50 bg-black/92 flex flex-col"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 text-white/80">
        <p className="font-mono text-[11px] tnum truncate">
          {title} · Exhibit {index + 1} / {total}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-md transition-colors duration-150 hover:bg-white/10 active:bg-white/20 focus-visible:outline-white"
        >
          <X size={20} />
        </button>
      </div>

      <div
        className="flex-1 min-h-0 flex items-center justify-center gap-2 px-2 pb-2"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {total > 1 ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              go(-1)
            }}
            aria-label="Previous exhibit"
            className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 active:bg-white/30 focus-visible:outline-white"
          >
            <ChevronLeft size={22} />
          </button>
        ) : null}

        <img
          key={images[index]}
          src={images[index]}
          alt={`${title} evidence ${index + 1} of ${total}`}
          onClick={(e) => e.stopPropagation()}
          className="visor-img-in max-h-full max-w-full object-contain select-none"
          draggable="false"
        />

        {total > 1 ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              go(1)
            }}
            aria-label="Next exhibit"
            className="w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 active:bg-white/30 focus-visible:outline-white"
          >
            <ChevronRight size={22} />
          </button>
        ) : null}
      </div>

      {total > 1 ? (
        <div className="flex items-center justify-center flex-wrap px-4 pb-5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onIndex(i)
              }}
              aria-label={`Show exhibit ${i + 1}`}
              aria-pressed={i === index}
              className="min-w-11 min-h-11 inline-flex items-center justify-center focus-visible:outline-white"
            >
              <span
                aria-hidden="true"
                className={`block h-2.5 rounded-full transition-[width,background-color] duration-200 ease-file ${
                  i === index ? 'w-7 bg-white' : 'w-2.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
