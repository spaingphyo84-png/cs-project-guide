import type { Lang, LocalizedString } from '../types/content'

export function pick(value: LocalizedString, lang: Lang): string {
  return value[lang]
}

export function formatMinutes(minutes: number, lang: Lang): string {
  if (lang === 'my') return `${minutes} မိနစ်`
  return `${minutes} min read`
}
