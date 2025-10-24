import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FiMail } from 'react-icons/fi'
import { FaLinkedinIn, FaBehance, FaMedium } from 'react-icons/fa'
import styles from './Footer.module.css'

type FooterLink = {
  label: string
  url: string
}

const socialIconMap: Record<string, ReactNode> = {
  linkedin: <FaLinkedinIn />,
  behance: <FaBehance />,
  medium: <FaMedium />,
}

const Footer = () => {
  const { t } = useTranslation()
  const links = t('footer.links', { returnObjects: true }) as FooterLink[]
  const socials = t('footer.socials', { returnObjects: true }) as FooterLink[]

  return (
    <footer className={styles.wrapper}>
      <div className={styles.inner}>
        <div className={styles.branding}>
          <p className={styles.tagline}>{t('footer.tagline')}</p>
          <a
            className={styles.contact}
            href="mailto:hello@devnusantara.com"
            aria-label="Email Dev Nusantara"
          >
            <FiMail />
            hello@devnusantara.com
          </a>
        </div>

        <div className={styles.columns}>
          <div>
            <span className={styles.columnTitle}>{t('footer.contact')}</span>
            <ul>
              {links.map((link) => (
                <li key={link.label}>
                  <Link to={link.url}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className={styles.columnTitle}>{t('footer.follow')}</span>
            <ul className={styles.socialList}>
              {socials.map((social) => {
                const key = social.label.toLowerCase()
                return (
                  <li key={social.label}>
                    <a href={social.url} target="_blank" rel="noreferrer">
                      {socialIconMap[key] ?? <FaLinkedinIn />}
                      {social.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>(c) {new Date().getFullYear()} Dev Nusantara.</span>
        <span>{t('footer.rights')}</span>
      </div>
    </footer>
  )
}

export default Footer
