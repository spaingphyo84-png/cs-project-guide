import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { BookOpen, Menu, X, Moon, Sun, Languages } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { ui } from '../../data/uiStrings'
import { pick } from '../../utils/i18n'

const navItems = [
  { to: '/', key: 'home' as const },
  { to: '/roadmap', key: 'roadmap' as const },
  { to: '/checklist', key: 'checklist' as const },
  { to: '/glossary', key: 'glossary' as const },
]

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-default" style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)', backdropFilter: 'blur(10px)' }}>
      <div className="container-page h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 font-semibold text-[15px] tracking-tight text-fg shrink-0" onClick={() => setOpen(false)}>
          <span className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center">
            <BookOpen size={18} />
          </span>
          <span className="hidden sm:inline">{pick(ui.brand, lang)}</span>
          <span className="sm:hidden">CPG</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {pick(ui.nav[item.key], lang)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-default text-[13px] font-semibold text-muted hover:text-fg hover:bg-muted transition-colors"
            aria-label="Toggle language"
            title={lang === 'en' ? 'Switch to Myanmar' : 'Switch to English'}
          >
            <Languages size={15} />
            <span>{lang === 'en' ? 'MY' : 'EN'}</span>
          </button>
          <button
            onClick={toggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-default text-muted hover:text-fg hover:bg-muted transition-colors"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-default text-muted hover:text-fg hover:bg-muted transition-colors"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-default bg-surface">
          <nav className="container-page py-3 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''} !py-3`}
              >
                {pick(ui.nav[item.key], lang)}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
