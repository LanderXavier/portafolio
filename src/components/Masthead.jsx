import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { CANDIDATE } from '../data.js'

export default function Masthead() {
  return (
    <header id="top">
      <div className="relative pt-[29px] masthead-in">
        <p className="folder-tab absolute top-0 left-0 z-10 font-display text-sm font-extrabold tracking-[0.2em] text-ink">
          Candidate file
        </p>

        <div className="bg-card border border-line-dark px-5 sm:px-8 pt-5 pb-7 sm:pb-8">
          <dl className="flex flex-wrap gap-x-6 gap-y-1 border-b border-line pb-4 font-mono text-[11px] text-muted tnum">
            <div className="flex gap-2">
              <dt className="text-faint">Folio</dt>
              <dd>Nº 2026-001</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-faint">Issued</dt>
              <dd>December 2026</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-faint">Place</dt>
              <dd>Quito, Ecuador</dd>
            </div>
          </dl>

          <div className="pt-8 flex flex-col sm:flex-row gap-6 sm:gap-8">
            <figure className="shrink-0">
              <img
                src={CANDIDATE.photo}
                alt={CANDIDATE.name}
                className="w-28 h-36 sm:w-36 sm:h-44 object-cover border border-line-dark"
              />
              <figcaption className="font-mono text-[10px] text-faint mt-1.5">
                ID photo · the subject
              </figcaption>
            </figure>

            <div className="min-w-0">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.0] mt-2">
                {CANDIDATE.name}
              </h1>
              <p className="text-lg text-muted mt-3">
                {CANDIDATE.title} · {CANDIDATE.location}
              </p>
              <p className="mt-4 max-w-xl leading-relaxed">{CANDIDATE.statement}</p>

              <ul className="mt-5 max-w-xl border-t border-line">
                {CANDIDATE.signals.map((s) => (
                  <li key={s} className="py-2 border-b border-line text-[15px] font-medium">
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CANDIDATE.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-seal px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-seal-ink active:scale-[0.97]"
                >
                  <Mail size={15} /> Email Lander
                </a>
                {CANDIDATE.cv ? (
                  <a
                    href={`${import.meta.env.BASE_URL}${CANDIDATE.cv}`}
                    download
                    className="inline-flex items-center gap-2 rounded-md border border-line-dark bg-card px-4 py-2.5 text-sm font-semibold text-ink transition-[border-color,transform] duration-150 hover:border-ink active:scale-[0.97]"
                  >
                    <Download size={15} /> Download CV
                  </a>
                ) : null}
                <a
                  href={CANDIDATE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline underline-offset-4 decoration-1"
                >
                  <GithubIcon size={15} /> GitHub <ArrowUpRight size={13} className="link-arrow" />
                </a>
                <a
                  href={CANDIDATE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline underline-offset-4 decoration-1"
                >
                  <LinkedinIcon size={15} /> LinkedIn <ArrowUpRight size={13} className="link-arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
