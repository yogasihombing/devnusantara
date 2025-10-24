import { en } from './en'
import { id } from './id'

export const resources = {
  en: { translation: en },
  id: { translation: id },
} as const

export type SupportedLanguage = keyof typeof resources
