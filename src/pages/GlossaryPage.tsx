import { useMemo, useState } from 'react'
import { Search, BookMarked } from 'lucide-react'
import { glossaryTerms } from '../data/glossary'
import { useLanguage } from '../contexts/LanguageContext'
import { ui } from '../data/uiStrings'
import { pick } from '../utils/i18n'

export function GlossaryPage() {
  const { lang } = useLanguage()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return glossaryTerms
    return glossaryTerms.filter((t) => {
      const hay = `${t.term.en} ${t.term.my} ${t.definition.en} ${t.definition.my} ${t.example.en}`.toLowerCase()
      return hay.includes(q)
    })
  }, [query])

  return (
    <div className="container-page py-12 md:py-16">
      <div className="max-w-[760px] mb-10">
        <p className="section-kicker mb-3">{pick(ui.glossary.kicker, lang)}</p>
        <h1 className="text-3xl md:text-[42px] font-extrabold tracking-tight text-fg mb-4 leading-tight">
          {pick(ui.glossary.title, lang)}
        </h1>
        <p className="text-[17px] leading-8 text-muted">{pick(ui.glossary.subtitle, lang)}</p>
      </div>

      <div className="max-w-[760px] mb-8">
        <label className="relative block">
          <span className="sr-only">{pick(ui.glossary.search, lang)}</span>
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={pick(ui.glossary.search, lang)}
            className="w-full h-12 pl-11 pr-4 rounded-xl border border-default bg-surface text-[15px] text-fg placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:border-transparent"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="card-surface p-8 text-center max-w-[760px]">
          <p className="text-muted">{pick(ui.glossary.noResults, lang)}</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((term) => (
            <article key={term.id} id={term.id} className="card-surface p-5 md:p-6 scroll-mt-24">
              <div className="flex items-start gap-3 mb-3">
                <span className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
                  <BookMarked size={17} />
                </span>
                <div>
                  <h2 className="text-[17px] font-bold text-fg leading-snug">{pick(term.term, lang)}</h2>
                  <p className="text-xs text-faint mt-0.5">{lang === 'en' ? term.term.my : term.term.en}</p>
                </div>
              </div>
              <p className="text-[15px] leading-7 text-muted mb-4">{pick(term.definition, lang)}</p>
              <div className="space-y-3 pt-4 border-t border-default">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-faint mb-1">{pick(ui.glossary.whyItMatters, lang)}</p>
                  <p className="text-[14px] leading-7 text-muted">{pick(term.whyItMatters, lang)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-faint mb-1">{pick(ui.glossary.example, lang)}</p>
                  <p className="text-[14px] leading-7 text-muted">{pick(term.example, lang)}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
