import clsx from 'clsx'
import { useTranslation } from 'react-i18next'
import styles from './LanguageToggle.module.css'

type LanguageToggleProps = {
  className?: string
}

const languages = [
  { code: 'id', label: 'ID' },
  { code: 'en', label: 'EN' },
] as const

const LanguageToggle = ({ className }: LanguageToggleProps) => {
  const { i18n } = useTranslation()
  const activeLang = (i18n.resolvedLanguage ?? i18n.language) as string

  return (
    <div className={clsx(styles.wrapper, className)}>
      {languages.map((language) => {
        const isActive = activeLang.startsWith(language.code)

        return (
          <button
            key={language.code}
            type="button"
            aria-pressed={isActive}
            onClick={() => i18n.changeLanguage(language.code)}
            className={clsx(styles.button, isActive && styles.active)}
          >
            {language.label}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageToggle
