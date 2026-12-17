import { Heart } from 'lucide-react'
import { useLanguage } from '../../contexts/LanguageContext'
import { ui } from '../../data/uiStrings'
import { pick } from '../../utils/i18n'

export function Footer() {
  const { lang } = useLanguage()
  return (
    <footer className="border-t border-default bg-surface">
      <div className="container-page py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-[15px] font-medium text-fg flex items-center gap-2">
            {pick(ui.footer.note, lang)}
          </p>
          <p className="text-sm text-muted mt-1">{pick(ui.footer.sub, lang)}</p>
          <p className="text-xs text-faint mt-2">{pick(ui.footer.creator, lang)}</p>
        </div>
        <p className="text-sm text-faint flex items-center gap-1.5">
          <span>Made with</span>
          <Heart size={14} className="text-accent" />
          <span>for learners</span>
        </p>
      </div>
    </footer>
  )
}
