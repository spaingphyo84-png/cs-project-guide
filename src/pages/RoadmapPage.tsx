import { Link } from 'react-router-dom'
import { ArrowRight, Clock, CheckCircle2 } from 'lucide-react'
import { stages } from '../data/stages'
import { useLanguage } from '../contexts/LanguageContext'
import { useProgress } from '../contexts/ProgressContext'
import { ui } from '../data/uiStrings'
import { pick } from '../utils/i18n'
import { StageIcon } from '../components/roadmap/StageIcon'
import { ProgressBar } from '../components/ui/ProgressBar'

export function RoadmapPage() {
  const { lang } = useLanguage()
  const { isStepDone, completedCount, totalSteps, progressPercent } = useProgress()

  return (
    <div className="container-page py-12 md:py-16">
      <div className="max-w-[760px] mb-10">
        <p className="section-kicker mb-3">{pick(ui.roadmap.kicker, lang)}</p>
        <h1 className="text-3xl md:text-[42px] font-extrabold tracking-tight text-fg mb-4 leading-tight">
          {pick(ui.roadmap.title, lang)}
        </h1>
        <p className="text-[17px] leading-8 text-muted">{pick(ui.roadmap.subtitle, lang)}</p>
      </div>

      <div className="card-surface p-5 md:p-6 mb-10 max-w-[760px]">
        <div className="flex items-center justify-between gap-4 mb-3">
          <p className="text-sm font-semibold text-fg">{pick(ui.roadmap.progress, lang)}</p>
          <p className="text-sm text-muted">
            <span className="font-semibold text-accent">{completedCount}</span> / {totalSteps} {lang === 'en' ? 'steps completed' : 'ခြေလှမ်း ပြီးဆုံး'}
          </p>
        </div>
        <ProgressBar value={progressPercent} />
      </div>

      <div className="space-y-6">
        {stages.map((stage) => {
          const doneInStage = stage.steps.filter((s) => isStepDone(s.id)).length
          return (
            <section key={stage.id} className="card-surface overflow-hidden">
              <div className="p-5 md:p-7 border-b border-default" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-muted) 35%, transparent)' }}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                      <StageIcon icon={stage.icon} size={22} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint mb-1">
                        {pick(ui.roadmap.stage, lang)} {stage.order}
                      </p>
                      <h2 className="text-xl md:text-2xl font-bold text-fg tracking-tight mb-2">{pick(stage.title, lang)}</h2>
                      <p className="text-[15px] leading-7 text-muted max-w-[620px]">{pick(stage.description, lang)}</p>
                    </div>
                  </div>
                  <div className="md:text-right shrink-0 pl-16 md:pl-0">
                    <span className="inline-flex items-center gap-2 text-sm text-muted">
                      <span className={`font-semibold ${doneInStage === stage.steps.length ? 'text-accent' : 'text-fg'}`}>{doneInStage}/{stage.steps.length}</span>
                      <span>{pick(ui.roadmap.steps, lang)}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[var(--border)]">
                {stage.steps.map((step, index) => {
                  const done = isStepDone(step.id)
                  return (
                    <Link
                      key={step.id}
                      to={`/roadmap/${stage.id}/${step.id}`}
                      className="group flex items-start md:items-center gap-4 p-5 md:px-7 md:py-5 hover:bg-muted/40 transition-colors"
                      style={{}}
                    >
                      <div className="shrink-0 mt-0.5 md:mt-0">
                        {done ? (
                          <span className="w-7 h-7 rounded-full bg-accent-soft text-accent flex items-center justify-center">
                            <CheckCircle2 size={16} />
                          </span>
                        ) : (
                          <span className="w-7 h-7 rounded-full border border-strong text-faint flex items-center justify-center text-xs font-semibold font-mono">
                            {index + 1}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                          <h3 className="text-[15px] md:text-[16px] font-semibold text-fg group-hover:text-accent transition-colors">
                            {pick(step.title, lang)}
                          </h3>
                          {done && <span className="text-[11px] font-semibold text-accent bg-accent-soft px-2 py-0.5 rounded-full">{pick(ui.roadmap.completed, lang)}</span>}
                        </div>
                        <p className="text-[14px] leading-6 text-muted line-clamp-2">{pick(step.goal, lang)}</p>
                      </div>
                      <div className="hidden sm:flex items-center gap-4 shrink-0 ml-2">
                        <span className="inline-flex items-center gap-1.5 text-xs text-faint">
                          <Clock size={13} />
                          {step.estimatedMinutes} {pick(ui.common.minutes, lang)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-muted group-hover:text-accent transition-colors">
                          <span className="hidden md:inline">{pick(ui.roadmap.openStep, lang)}</span>
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
