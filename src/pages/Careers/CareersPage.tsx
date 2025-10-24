import clsx from 'clsx'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiArrowRight, FiMapPin, FiClock, FiZap } from 'react-icons/fi'
import styles from './CareersPage.module.css'

type CultureItem = {
  title: string
  description: string
}

type Opening = {
  title: string
  location: string
  type: string
  description: string
  tags: string[]
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const CareersPage = () => {
  const { t } = useTranslation()
  const culture = t('careers.culture', { returnObjects: true }) as CultureItem[]
  const openings = t('careers.openings', {
    returnObjects: true,
  }) as Opening[]
  const cta = t('careers.cta', { returnObjects: true }) as {
    title: string
    subtitle: string
    buttonLabel: string
  }

  return (
    <div className={styles.page}>
      <section className={clsx('section', styles.hero)}>
        <div className="container">
          <motion.div
            className={styles.heroCopy}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.4 }}
          >
            <span className="pill">{t('hero.eyebrow')}</span>
            <h1>{t('careers.heroTitle')}</h1>
            <p>{t('careers.heroSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className={clsx('section', styles.cultureSection)}>
        <div className="container">
          <div className="sectionHeader">
            <span>{t('careers.cultureLabel')}</span>
            <h2>{t('careers.cultureTitle')}</h2>
          </div>
          <div className={styles.cultureGrid}>
            {culture.map((item) => (
              <motion.article
                key={item.title}
                className={styles.cultureCard}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35 }}
              >
                <FiZap />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.openingsSection)}>
        <div className="container">
          <div className="sectionHeader">
            <span>{t('careers.openingsTitle')}</span>
            <h2>{t('careers.openingsTitle')}</h2>
          </div>
          <div className={styles.openingList}>
            {openings.map((opening) => (
              <motion.article
                key={opening.title}
                className={styles.openingCard}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35 }}
              >
                <div className={styles.openingHeader}>
                  <h3>{opening.title}</h3>
                  <div className={styles.openingMeta}>
                    <span>
                      <FiMapPin />
                      {opening.location}
                    </span>
                    <span>
                      <FiClock />
                      {opening.type}
                    </span>
                  </div>
                </div>
                <p>{opening.description}</p>
                <div className={styles.tagList}>
                  {opening.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className={styles.applyButton}
                  href="mailto:talent@devnusantara.com"
                >
                  {t('careers.applyCta')}
                  <FiArrowRight />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.ctaSection)}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div>
              <h2>{cta.title}</h2>
              <p>{cta.subtitle}</p>
            </div>
            <a
              href="mailto:talent@devnusantara.com"
              className={styles.ctaButton}
            >
              {cta.buttonLabel}
              <FiArrowRight />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CareersPage
