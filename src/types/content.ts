export type Lang = 'en' | 'my'

export type LocalizedString = {
  en: string
  my: string
}

export type CodeLanguage = 'pseudo' | 'tsx' | 'ts'

export interface CodeSnippet {
  id: string
  language: CodeLanguage
  label: LocalizedString
  code: string
  why: LocalizedString
  whatHappens: LocalizedString
  remember: LocalizedString[]
}

export interface LessonStep {
  id: string
  title: LocalizedString
  goal: LocalizedString
  whyItMatters: LocalizedString
  estimatedMinutes: number
  thinking: LocalizedString
  snippets: CodeSnippet[]
  takeaways: LocalizedString[]
  mentorTip: LocalizedString
}

export interface Stage {
  id: string
  order: number
  title: LocalizedString
  description: LocalizedString
  icon: 'Lightbulb' | 'Map' | 'Code2' | 'Bug' | 'Rocket'
  steps: LessonStep[]
}

export interface ChecklistItem {
  id: string
  stageId: string
  text: LocalizedString
}

export interface GlossaryTerm {
  id: string
  term: LocalizedString
  definition: LocalizedString
  whyItMatters: LocalizedString
  example: LocalizedString
}
