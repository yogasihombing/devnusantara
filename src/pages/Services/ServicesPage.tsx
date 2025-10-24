import clsx from 'clsx'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import styles from './ServicesPage.module.css'

type Offering = {
  title: string
  description: string
  bullets: string[]
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const ServicesPage = () => {
  const { t } = useTranslation()
  const offerings = t('services.offerings', {
    returnObjects: true,
  }) as Offering[]

  return (
    <div className={styles.page}>
      <section className={clsx('section', styles.hero)}>
        <div className="container">
          <motion.div
            className={styles.heroContent}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.45 }}
          >
            <span className="pill">{t('hero.eyebrow')}</span>
            <h1>{t('services.heroTitle')}</h1>
            <p>{t('services.heroSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className={clsx('section', styles.offeringSection)}>
        <div className="container">
          <div className={styles.offeringGrid}>
            {offerings.map((offering, index) => (
              <motion.article
                key={offering.title}
                className={styles.offeringCard}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <h2>{offering.title}</h2>
                <p>{offering.description}</p>
                <ul>
                  {offering.bullets.map((bullet) => (
                    <li key={bullet}>
                      <FiCheckCircle />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.ctaSection)}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div>
              <span className="pill">{t('services.ctaTitle')}</span>
              <h2>{t('services.ctaSubtitle')}</h2>
            </div>
            <Link to="/contact" className={styles.ctaButton}>
              {t('services.ctaButton')}
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
