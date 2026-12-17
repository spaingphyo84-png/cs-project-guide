import { useMemo } from 'react'
import { RotateCcw, CheckCircle2, ListChecks } from 'lucide-react'
import { stages } from '../data/stages'
import { checklistItems } from '../data/checklist'
import { useLanguage } from '../contexts/LanguageContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { ui } from '../data/uiStrings'
import { pick } from '../utils/i18n'
import { ProgressBar } from '../components/ui/ProgressBar'
import { StageIcon } from '../components/roadmap/StageIcon'

type ChecklistState = Record<string, boolean>

export function ChecklistPage() {
  const { lang } = useLanguage()
  const [state, setState] = useLocalStorage<ChecklistState>('cpg_checklist', {})

  const doneCount = useMemo(() => checklistItems.filter((i) => state[i.id]).length, [state])
  const percent = Math.round((doneCount / checklistItems.length) * 100)

  const toggle = (id: string) => setState((prev) => ({ ...prev, [id]: !prev[id] }))

  const reset = () => {
    if (window.confirm(pick(ui.checklist.resetConfirm, lang))) {
      setState({})
    }
  }

  return (
    <div className="container-page py-12 md:py-16">
      <div className="max-w-[760px] mb-10">
        <p className="section-kicker mb-3">{pick(ui.checklist.kicker, lang)}</p>
        <h1 className="text-3xl md:text-[42px] font-extrabold tracking-tight text-fg mb-4 leading-tight">
          {pick(ui.checklist.title, lang)}
        </h1>
        <p className="text-[17px] leading-8 text-muted">{pick(ui.checklist.subtitle, lang)}</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <div className="space-y-5">
          {stages.map((stage) => {
            const items = checklistItems.filter((i) => i.stageId === stage.id)
            const stageDone = items.filter((i) => state[i.id]).length
            return (
              <section key={stage.id} className="card-surface overflow-hidden">
                <div className="px-5 md:px-6 py-4 border-b border-default flex items-center justify-between gap-4" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-muted) 35%, transparent)' }}>
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
                      <StageIcon icon={stage.icon} size={18} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-faint">{pick(ui.roadmap.stage, lang)} {stage.order}</p>
                      <h2 className="text-[16px] font-semibold text-fg">{pick(stage.title, lang)}</h2>
                    </div>
                  </div>
                  <span className={`text-sm font-semibold ${stageDone === items.length && items.length > 0 ? 'text-accent' : 'text-muted'}`}>
                    {stageDone}/{items.length}
                  </span>
                </div>
                <ul className="divide-y divide-[var(--border)]">
                  {items.map((item) => {
                    const checked = !!state[item.id]
                    return (
                      <li key={item.id}>
                        <label className="flex items-start gap-3 px-5 md:px-6 py-4 cursor-pointer hover:bg-muted/30 transition-colors">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggle(item.id)}
                            className="sr-only"
                          />
                          <span className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${checked ? 'bg-accent border-transparent text-white' : 'border-strong bg-surface text-transparent'}`} aria-hidden="true">
                            <CheckCircle2 size={13} />
                          </span>
                          <span className={`text-[15px] leading-7 ${checked ? 'text-faint line-through decoration-[color:var(--border-strong)]' : 'text-muted'}`}>
                            {pick(item.text, lang)}
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>

        <aside className="card-surface p-5 md:p-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
              <ListChecks size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold text-fg">{pick(ui.checklist.overall, lang)}</p>
              <p className="text-xs text-muted">{doneCount} / {checklistItems.length} {pick(ui.checklist.done, lang)}</p>
            </div>
          </div>
          <ProgressBar value={percent} />
          <p className="mt-5 text-[14px] leading-7 text-muted">
            {pick(ui.checklist.encouragement, lang)}
          </p>
          {percent === 100 && (
            <p className="mt-4 text-[14px] leading-7 text-accent font-medium">
              {lang === 'en' ? 'Amazing work. You finished the whole checklist.' : 'အရမ်းကောင်းပါတယ်။ Checklist တစ်ခုလုံး ပြီးသွားပါပြီ။'}
            </p>
          )}
          <button
            onClick={reset}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-fg transition-colors"
          >
            <RotateCcw size={14} />
            {pick(ui.checklist.reset, lang)}
          </button>
        </aside>
      </div>
    </div>
  )
}
