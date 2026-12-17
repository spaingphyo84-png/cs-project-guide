import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, CheckCircle2, Circle, Target, BookOpen } from 'lucide-react'
import { stages } from '../data/stages'
import { useLanguage } from '../contexts/LanguageContext'
import { useProgress } from '../contexts/ProgressContext'
import { ui } from '../data/uiStrings'
import { pick } from '../utils/i18n'
import { CodeExplainer } from '../components/lesson/CodeExplainer'
import { MentorTip } from '../components/lesson/MentorTip'
import { StageIcon } from '../components/roadmap/StageIcon'

export function LessonPage() {
  const { stageId, stepId } = useParams()
  const { lang } = useLanguage()
  const { isStepDone, toggleStep } = useProgress()

  const stageIndex = stages.findIndex((s) => s.id === stageId)
  const stage = stages[stageIndex]
  const stepIndex = stage?.steps.findIndex((s) => s.id === stepId) ?? -1
  const step = stage?.steps[stepIndex]

  if (!stage || !step) {
    return <Navigate to="/roadmap" replace />
  }

  // Flatten for prev/next
  const flat = stages.flatMap((s) => s.steps.map((st) => ({ stage: s, step: st })))
  const flatIndex = flat.findIndex((x) => x.stage.id === stage.id && x.step.id === step.id)
  const prev = flat[flatIndex - 1]
  const next = flat[flatIndex + 1]
  const done = isStepDone(step.id)

  return (
    <div className="container-page py-10 md:py-14">
      <div className="max-w-[860px] mx-auto">
        <Link to="/roadmap" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent transition-colors mb-6">
          <ArrowLeft size={15} />
          {pick(ui.lesson.backToRoadmap, lang)}
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-faint mb-4">
            <span className="inline-flex items-center gap-1.5">
              <StageIcon icon={stage.icon} size={13} />
              {pick(ui.roadmap.stage, lang)} {stage.order}: {pick(stage.title, lang)}
            </span>
            <span>/</span>
            <span>{pick(ui.roadmap.step, lang)} {stepIndex + 1} {lang === 'en' ? 'of' : '/'} {stage.steps.length}</span>
          </div>

          <p className="section-kicker mb-3">{pick(stage.title, lang)}</p>
          <h1 className="text-3xl md:text-[40px] font-extrabold tracking-tight text-fg leading-tight mb-4">
            {pick(step.title, lang)}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted mb-6">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} />
              {step.estimatedMinutes} {pick(ui.common.minutes, lang)}
            </span>
            <span className="text-faint">•</span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={14} />
              {lang === 'en' ? 'Student Task & Study Tracker' : 'Student Task & Study Tracker'}
            </span>
          </div>

          <div className="card-surface p-5 md:p-6">
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0 mt-0.5">
                <Target size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-fg mb-1">{pick(ui.lesson.goal, lang)}</p>
                <p className="text-[15px] leading-7 text-muted">{pick(step.goal, lang)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {/* Why this matters */}
          <section>
            <h2 className="text-xl font-bold text-fg mb-3">{pick(ui.lesson.whyMatters, lang)}</h2>
            <p className="text-[16px] leading-8 text-muted max-w-[760px]">{pick(step.whyItMatters, lang)}</p>
          </section>

          {/* Thinking first */}
          <section>
            <h2 className="text-xl font-bold text-fg mb-3">{pick(ui.lesson.thinkingFirst, lang)}</h2>
            <p className="text-[16px] leading-8 text-muted max-w-[760px] mb-5">{pick(step.thinking, lang)}</p>
            <CodeExplainer key={step.id} snippets={step.snippets} />
          </section>

          {/* Takeaways */}
          <section className="card-surface p-5 md:p-6">
            <h2 className="text-lg font-bold text-fg mb-4">{pick(ui.lesson.takeaways, lang)}</h2>
            <ul className="space-y-3">
              {step.takeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] leading-7 text-muted">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    <CheckCircle2 size={12} />
                  </span>
                  <span>{pick(t, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          <MentorTip tip={step.mentorTip} />

          {/* Mark done */}
          <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-xl border border-default bg-surface">
            <div>
              <p className="text-[15px] font-semibold text-fg">{done ? pick(ui.lesson.markedDone, lang) : (lang === 'en' ? 'Finished this step?' : 'ဒီခြေလှမ်း ပြီးသွားပြီလား?')}</p>
              <p className="text-sm text-muted mt-1">{lang === 'en' ? 'Track your progress as you go.' : 'သင့်တိုးတက်မှုကို လိုက်မှတ်ထားပါ။'}</p>
            </div>
            <button
              onClick={() => toggleStep(step.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm border transition-colors ${done ? 'bg-accent-soft text-accent border-transparent' : 'bg-surface text-fg border-strong hover:bg-muted'}`}
            >
              {done ? <CheckCircle2 size={17} /> : <Circle size={17} />}
              {done ? pick(ui.lesson.markedDone, lang) : pick(ui.lesson.markDone, lang)}
            </button>
          </section>

          {/* Nav */}
          <nav className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-6 border-t border-default">
            {prev ? (
              <Link
                to={`/roadmap/${prev.stage.id}/${prev.step.id}`}
                className="group flex items-center gap-3 p-4 rounded-xl border border-default bg-surface hover:bg-muted/40 transition-colors min-w-0 sm:max-w-[48%]"
              >
                <ArrowLeft size={17} className="text-muted group-hover:text-accent shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-faint mb-0.5">{pick(ui.lesson.prev, lang)}</p>
                  <p className="text-sm font-medium text-fg truncate">{pick(prev.step.title, lang)}</p>
                </div>
              </Link>
            ) : <div />}
            {next ? (
              <Link
                to={`/roadmap/${next.stage.id}/${next.step.id}`}
                className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-default bg-surface hover:bg-muted/40 transition-colors min-w-0 sm:max-w-[48%] sm:ml-auto"
              >
                <div className="min-w-0">
                  <p className="text-xs text-faint mb-0.5">{pick(ui.lesson.next, lang)}</p>
                  <p className="text-sm font-medium text-fg truncate">{pick(next.step.title, lang)}</p>
                </div>
                <ArrowRight size={17} className="text-muted group-hover:text-accent shrink-0" />
              </Link>
            ) : (
              <Link to="/checklist" className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-default bg-surface hover:bg-muted/40 transition-colors sm:ml-auto">
                <div>
                  <p className="text-xs text-faint mb-0.5">{lang === 'en' ? 'Finish line' : 'ပြီးဆုံးခါနီး'}</p>
                  <p className="text-sm font-medium text-fg">{lang === 'en' ? 'Go to Project Checklist' : 'Project Checklist သို့ သွားမယ်'}</p>
                </div>
                <ArrowRight size={17} className="text-muted group-hover:text-accent shrink-0" />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </div>
  )
}
