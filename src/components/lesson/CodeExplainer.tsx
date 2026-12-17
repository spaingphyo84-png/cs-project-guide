import { useState } from 'react'
import { Lightbulb, PlayCircle, BookmarkCheck, Code2, FileText } from 'lucide-react'
import type { CodeSnippet } from '../../types/content'
import { useLanguage } from '../../contexts/LanguageContext'
import { ui } from '../../data/uiStrings'
import { pick } from '../../utils/i18n'

export function CodeExplainer({ snippets }: { snippets: CodeSnippet[] }) {
  const { lang } = useLanguage()
  const [activeId, setActiveId] = useState(snippets[0]?.id ?? '')
  const active = snippets.find((s) => s.id === activeId) ?? snippets[0]

  if (!active) return null

  return (
    <div className="card-surface overflow-hidden">
      <div className="px-5 py-4 md:px-6 border-b border-default flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-muted/40" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-muted) 55%, transparent)' }}>
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
            <Code2 size={16} />
          </span>
          <div>
            <p className="text-sm font-semibold text-fg">{pick(ui.lesson.codeExplainer, lang)}</p>
            <p className="text-xs text-muted">{lang === 'en' ? 'Read the code and the reason behind it.' : 'Code နဲ့ သူ့နောက်က အကြောင်းရင်းကို ဖတ်ကြည့်ပါ။'}</p>
          </div>
        </div>
        {snippets.length > 1 && (
          <div className="flex items-center gap-1 p-1 rounded-lg bg-surface border border-default self-start">
            {snippets.map((s) => {
              const isActive = s.id === active.id
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${isActive ? 'bg-accent-soft text-accent' : 'text-muted hover:text-fg'}`}
                >
                  {pick(s.label, lang)}
                </button>
              )
            })}
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="p-5 md:p-6 border-b lg:border-b-0 lg:border-r border-default min-w-0">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-faint">
              <FileText size={13} />
              <span>{active.language === 'pseudo' ? (lang === 'en' ? 'Pseudo-code' : 'Pseudo-code') : active.language === 'tsx' ? 'TSX' : 'TS'}</span>
            </div>
            <span className="text-[11px] text-faint font-medium px-2 py-1 rounded-md bg-muted border border-default">
              {pick(active.label, lang)}
            </span>
          </div>
          <pre className="code-block min-h-[180px]"><code>{active.code}</code></pre>
        </div>

        <div className="p-5 md:p-6 space-y-5 min-w-0">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-accent"><Lightbulb size={16} /></span>
              <h4 className="text-sm font-semibold text-fg">{pick(ui.lesson.whyWeWrite, lang)}</h4>
            </div>
            <p className="text-[15px] leading-7 text-muted">{pick(active.why, lang)}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-accent"><PlayCircle size={16} /></span>
              <h4 className="text-sm font-semibold text-fg">{pick(ui.lesson.whatHappens, lang)}</h4>
            </div>
            <p className="text-[15px] leading-7 text-muted">{pick(active.whatHappens, lang)}</p>
          </div>

          <div className="pt-4 border-t border-default">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="text-accent"><BookmarkCheck size={16} /></span>
              <h4 className="text-sm font-semibold text-fg">{pick(ui.lesson.remember, lang)}</h4>
            </div>
            <ul className="space-y-2">
              {active.remember.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[14px] leading-7 text-muted">
                  <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{pick(item, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
