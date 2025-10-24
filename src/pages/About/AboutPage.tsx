import clsx from 'clsx'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import styles from './AboutPage.module.css'

type ValueItem = {
  title: string
  description: string
}

type TimelineItem = {
  year: string
  title: string
  description: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const AboutPage = () => {
  const { t } = useTranslation()
  const values = t('about.values', { returnObjects: true }) as ValueItem[]
  const timeline = t('about.timeline', {
    returnObjects: true,
  }) as TimelineItem[]

  return (
    <div className={styles.page}>
      <section className={clsx('section', styles.hero)}>
        <div className="container">
          <motion.div
            className={styles.heroContent}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.4 }}
          >
            <span className="pill">{t('hero.eyebrow')}</span>
            <h1>{t('about.heroTitle')}</h1>
            <p>{t('about.heroSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className={clsx('section', styles.missionSection)}>
        <div className="container">
          <div className={styles.missionCard}>
            <span className="pill">{t('about.missionLabel')}</span>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              {t('about.mission')}
            </motion.p>
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.valuesSection)}>
        <div className="container">
          <div className="sectionHeader">
            <span>{t('about.valuesLabel')}</span>
            <h2>{t('about.valuesTitle')}</h2>
          </div>
          <div className={styles.valueGrid}>
            {values.map((value) => (
              <motion.div
                key={value.title}
                className={styles.valueCard}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35 }}
              >
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.timelineSection)}>
        <div className="container">
          <div className="sectionHeader">
            <span>{t('about.timelineLabel')}</span>
            <h2>{t('about.timelineTitle')}</h2>
          </div>
          <div className={styles.timeline}>
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                className={styles.timelineItem}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div className={styles.timelineMeta}>
                  <span className={styles.timelineYear}>{item.year}</span>
                  <span className={styles.timelineTitle}>{item.title}</span>
                </div>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
