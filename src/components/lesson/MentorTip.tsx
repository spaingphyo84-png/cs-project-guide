import { Sparkles } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { ui } from '../../data/uiStrings'
import { pick } from '../../utils/i18n'
import type { LocalizedString } from '../../types/content'

export function MentorTip({ tip }: { tip: LocalizedString }) {
  const { lang } = useLanguage()
  return (
    <div className="rounded-xl border p-5 md:p-6" style={{ backgroundColor: 'color-mix(in srgb, var(--accent-soft) 55%, var(--bg-soft))', borderColor: 'color-mix(in srgb, var(--accent) 20%, var(--border))' }}>
      <div className="flex items-start gap-3">
        <span className="mt-0.5 w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shrink-0">
          <Sparkles size={16} />
        </span>
        <div>
          <p className="text-sm font-semibold text-fg mb-1">{pick(ui.lesson.mentorTip, lang)}</p>
          <p className="text-[15px] leading-7 text-muted">{pick(tip, lang)}</p>
        </div>
      </div>
    </div>
  )
}
