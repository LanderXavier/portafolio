import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Minus, Plus } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { PROJECTS } from '../data.js'
import { Clausula, Sello, SEALED_PROOFS } from './shared.jsx'
import Visor from './Visor.jsx'

function Acta({ project, index }) {
  const [open, setOpen] = useState(false)
  const [img, setImg] = useState(0)
  const [zoom, setZoom] = useState(false)
  const rootRef = useRef(null)
  const images = project.images?.length ? project.images : []
  const panelId = `acta-${project.id}`
  const folio = `ACTA-${String(index + 1).padStart(2, '0')}`

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const seals = root.querySelectorAll('[data-seal]')
    if (!('IntersectionObserver' in window)) {
      seals.forEach((s) => s.classList.add('sealed'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('sealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.4 },
    )
    seals.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [open])

  return (
    <article
      ref={rootRef}
      data-reveal
      style={{ '--reveal-delay': `${Math.min(index, 3) * 50}ms` }}
      className="reveal relative pt-[29px]"
    >
      <div className="bg-card border border-line-dark">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? 'Hide' : 'Show'} record: ${project.title}`}
          className="group relative block w-full text-left px-5 sm:px-6 py-5 flex items-start gap-4 transition-colors duration-150 hover:bg-paper active:bg-line/40"
        >
          <span aria-hidden="true" className="folder-tab absolute -top-[29px] left-0 z-10 tnum">
            {folio}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight">
                {project.title}
              </span>
              <Sello text={project.proof} />
            </span>
            <span className="block text-muted text-[15px] mt-1">{project.oneLiner}</span>
            <span className="block font-mono text-[11px] text-faint mt-2">{project.stack}</span>
          </span>
          <span
            aria-hidden="true"
            className={`mt-1 w-10 h-10 shrink-0 inline-flex items-center justify-center border transition-[background-color,border-color,color,transform] duration-200 active:scale-90 ${
              open
                ? 'bg-seal text-white border-seal'
                : 'border-line-dark text-muted group-hover:border-ink group-hover:text-ink'
            }`}
          >
            {open ? <Minus size={16} /> : <Plus size={16} />}
          </span>
        </button>

        <div
          id={panelId}
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-300 ease-file ${
            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`px-5 sm:px-6 pb-6 pt-5 border-t border-line transition-opacity duration-300 ease-file ${
                open ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {images.length ? (
                <figure>
                  <button
                    type="button"
                    onClick={() => setZoom(true)}
                    aria-label={`Open ${project.title} exhibits in full screen`}
                    className="block w-full cursor-zoom-in"
                  >
                    <img
                      key={images[img]}
                      src={images[img]}
                      alt={`${project.title} evidence ${img + 1} of ${images.length}`}
                      className="exhibit-img w-full max-h-[30rem] object-contain bg-paper border border-line"
                      loading="lazy"
                    />
                  </button>
                  <figcaption className="mt-2 font-mono text-[10px] text-faint tnum">
                    Exhibit {img + 1} / {images.length} · tap to enlarge · project captures, author's own work
                  </figcaption>
                  {images.length > 1 ? (
                    <div className="-ml-[17px] flex items-center flex-wrap">
                      {images.map((src, i) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setImg(i)}
                          aria-label={`Show exhibit ${i + 1} of ${project.title}`}
                          aria-pressed={i === img}
                          className="group/dot min-w-11 min-h-11 inline-flex items-center justify-center"
                        >
                          <span
                            aria-hidden="true"
                            className={`block h-2.5 rounded-full transition-[width,background-color] duration-200 ease-file ${
                              i === img
                                ? 'w-7 bg-seal'
                                : 'w-2.5 bg-line-dark group-hover/dot:bg-faint'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </figure>
              ) : null}

              {project.impact ? (
                <p className="mt-5 first:mt-0 max-w-2xl border-l-2 border-seal pl-4 text-[15px] font-medium leading-relaxed text-ink">
                  {project.impact}
                </p>
              ) : null}

              <p className="mt-5 leading-relaxed text-ink/90 max-w-2xl">{project.desc}</p>

              <ul className="mt-4 max-w-2xl border-t border-line">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-2.5 py-2 border-b border-line text-[15px] text-ink/90"
                  >
                    <Check size={15} aria-hidden="true" className="mt-1 text-seal shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {project.links?.length ? (
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {project.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-seal-ink hover:underline underline-offset-4 decoration-1"
                    >
                      {l.url.includes('github.com') ? <GithubIcon size={15} /> : null}
                      {l.label} <ArrowUpRight size={13} className="link-arrow" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {zoom && images.length ? (
        <Visor
          images={images}
          index={img}
          title={project.title}
          onIndex={setImg}
          onClose={() => setZoom(false)}
        />
      ) : null}
    </article>
  )
}

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
const say = (n) => WORDS[n] ?? String(n)

export default function Sistemas() {
  const core = PROJECTS.filter((p) => p.tier !== 'supporting')
  const supporting = PROJECTS.filter((p) => p.tier === 'supporting')
  const sealed = PROJECTS.filter((p) => SEALED_PROOFS.includes(p.proof)).length
  const job = `${say(PROJECTS.length)} records on file: ${say(sealed)} sealed, ${say(
    PROJECTS.length - sealed,
  )} filed`

  return (
    <Clausula n={2} name="Systems delivered" job={job}>
      <div className="space-y-5">
        {core.map((p, i) => (
          <Acta key={p.id} project={p} index={i} />
        ))}
      </div>

      {supporting.length ? (
        <>
          <h3 className="font-display text-xl font-bold tracking-tight mt-12 mb-2 reveal" data-reveal>
            Supporting record
          </h3>
          <p className="text-muted text-[15px] mb-6 reveal" data-reveal>
            Academic and outreach work, filed for completeness.
          </p>
          <div className="space-y-5">
            {supporting.map((p, i) => (
              <Acta key={p.id} project={p} index={core.length + i} />
            ))}
          </div>
        </>
      ) : null}
    </Clausula>
  )
}
