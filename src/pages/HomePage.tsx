import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Sparkles, Sprout, Search, Hammer, Heart, Puzzle, Compass } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { ui } from '../data/uiStrings'
import { stages } from '../data/stages'
import { mindsetItems } from '../data/mindset'
import { pick } from '../utils/i18n'
import { StageIcon } from '../components/roadmap/StageIcon'

const mindsetIcons = { Sprout, Search, Hammer, Heart, Puzzle, Compass }

export function HomePage() {
  const { lang } = useLanguage()

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-default">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: 'radial-gradient(ellipse 70% 60% at 70% 30%, color-mix(in srgb, var(--accent) 10%, transparent), transparent 70%)' }} />
        <div className="container-page py-16 md:py-24 relative">
          <div className="max-w-[780px]">
            <span className="pill mb-5">
              <Sparkles size={14} />
              {pick(ui.hero.kicker, lang)}
            </span>
            <h1 className="text-[34px] leading-[1.15] md:text-[52px] md:leading-[1.12] font-extrabold tracking-[-0.02em] text-fg mt-5 mb-6">
              {pick(ui.hero.title, lang)}
            </h1>
            <p className="text-[17px] md:text-[19px] leading-8 text-muted max-w-[680px] mb-9">
              {pick(ui.hero.subtitle, lang)}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/roadmap" className="btn-primary">
                {pick(ui.hero.cta, lang)}
                <ArrowRight size={17} />
              </Link>
              <Link to="/checklist" className="btn-secondary">
                {pick(ui.hero.ctaSecondary, lang)}
              </Link>
            </div>
            <p className="mt-6 text-sm text-faint flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {pick(ui.hero.note, lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Mini project */}
      <section className="container-page py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">
          <div>
            <p className="section-kicker mb-3">{pick(ui.home.miniProjectKicker, lang)}</p>
            <h2 className="text-2xl md:text-[34px] font-bold tracking-tight text-fg mb-4 leading-tight">
              {pick(ui.home.miniProjectTitle, lang)}
            </h2>
            <p className="text-[16px] leading-8 text-muted mb-6">
              {pick(ui.home.miniProjectDesc, lang)}
            </p>
            <ul className="space-y-3">
              {[
                { en: 'Add study tasks you need to do', my: 'လုပ်ရမယ့် လေ့လာရေး task တွေ ထည့်နိုင်ခြင်း' },
                { en: 'Mark tasks as done when you finish', my: 'ပြီးသွားရင် task တွေကို ပြီးဆုံးအဖြစ် မှတ်နိုင်ခြင်း' },
                { en: 'See your progress at a glance', my: 'တိုးတက်မှုကို တစ်ချက်ကြည့်နဲ့ မြင်နိုင်ခြင်း' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] text-muted">
                  <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" />
                  <span>{pick(item, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-surface p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint mb-4">{lang === 'en' ? 'What it feels like' : 'ဘယ်လိုခံစားရမလဲ'}</p>
            <div className="space-y-3">
              {[
                { title: { en: 'Read chapter 3 notes', my: 'အခန်း ၃ မှတ်စု ဖတ်ရန်' }, done: true },
                { title: { en: 'Practice React state', my: 'React state လေ့ကျင့်ရန်' }, done: false },
                { title: { en: 'Submit assignment draft', my: 'Assignment မူကြမ်း တင်ရန်' }, done: false },
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-default bg-muted/30" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-muted) 50%, transparent)' }}>
                  <span className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${t.done ? 'bg-accent border-transparent text-white' : 'border-strong bg-surface'}`}>
                    {t.done && <CheckCircle2 size={13} />}
                  </span>
                  <span className={`text-[15px] ${t.done ? 'text-faint line-through' : 'text-fg'}`}>{pick(t.title, lang)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-default flex items-center justify-between">
              <span className="text-sm text-muted">{lang === 'en' ? 'Progress' : 'တိုးတက်မှု'}</span>
              <span className="text-sm font-semibold text-accent">1 / 3 {lang === 'en' ? 'done' : 'ပြီး'}</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-accent rounded-full" style={{ width: '33%' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap preview */}
      <section className="border-y border-default bg-surface">
        <div className="container-page py-16 md:py-20">
          <div className="max-w-[640px] mb-10">
            <p className="section-kicker mb-3">{pick(ui.home.howItWorks, lang)}</p>
            <h2 className="text-2xl md:text-[34px] font-bold tracking-tight text-fg mb-3 leading-tight">
              {lang === 'en' ? '5 stages. Small steps. Real understanding.' : 'အဆင့် ၅ ခု။ ခြေလှမ်းသေးများ။ တကယ့်နားလည်မှု။'}
            </h2>
            <p className="text-[16px] leading-8 text-muted">{pick(ui.home.howItWorksDesc, lang)}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {stages.map((stage) => (
              <Link
                key={stage.id}
                to={`/roadmap`}
                className="group card-surface p-5 hover:shadow-[var(--shadow-lg)] hover:-translate-y-[2px] transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
                    <StageIcon icon={stage.icon} size={20} />
                  </span>
                  <span className="text-xs font-semibold text-faint font-mono">0{stage.order}</span>
                </div>
                <h3 className="text-[15px] font-semibold text-fg mb-2 leading-snug group-hover:text-accent transition-colors">
                  {pick(stage.title, lang)}
                </h3>
                <p className="text-[13px] leading-6 text-muted">
                  {pick(stage.description, lang)}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/roadmap" className="inline-flex items-center gap-2 text-[15px] font-semibold text-accent hover:underline underline-offset-4">
              {pick(ui.home.startLearning, lang)}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mindset */}
      <section className="container-page py-16 md:py-20">
        <div className="max-w-[640px] mb-10">
          <p className="section-kicker mb-3">{pick(ui.home.mindsetKicker, lang)}</p>
          <h2 className="text-2xl md:text-[34px] font-bold tracking-tight text-fg mb-3 leading-tight">
            {pick(ui.home.mindsetTitle, lang)}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mindsetItems.map((item) => {
            const Icon = mindsetIcons[item.icon]
            return (
              <div key={item.id} className="p-5 md:p-6 rounded-2xl border border-default bg-surface">
                <span className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center mb-4">
                  <Icon size={20} />
                </span>
                <h3 className="text-[16px] font-semibold text-fg mb-2">{pick(item.title, lang)}</h3>
                <p className="text-[14px] leading-7 text-muted">{pick(item.description, lang)}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Outcomes */}
      <section className="border-t border-default bg-muted/30" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-muted) 40%, transparent)' }}>
        <div className="container-page py-16 md:py-20">
          <div className="max-w-[760px] mx-auto text-center">
            <p className="section-kicker mb-3">{lang === 'en' ? 'By the end' : 'အဆုံးတွင်'}</p>
            <h2 className="text-2xl md:text-[34px] font-bold tracking-tight text-fg mb-8 leading-tight">
              {pick(ui.home.outcomesTitle, lang)}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {ui.home.outcomes.map((outcome, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-default">
                  <span className="w-6 h-6 rounded-full bg-accent-soft text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={14} />
                  </span>
                  <p className="text-[15px] leading-7 text-muted">{pick(outcome, lang)}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link to="/roadmap" className="btn-primary">
                {pick(ui.hero.cta, lang)}
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
