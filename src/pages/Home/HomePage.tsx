import clsx from 'clsx'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { FiArrowRight, FiTrendingUp, FiCpu, FiCompass, FiLayers } from 'react-icons/fi'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import styles from './HomePage.module.css'

type Stat = {
  label: string
  value: string
}

type Capability = {
  title: string
  description: string
}

type ProcessStep = {
  title: string
  caption: string
}

type Testimonial = {
  quote: string
  name: string
  role: string
}

type Project = {
  title: string
  category: string
  description: string
  impact: string[]
  accent: string
}

const capabilityIcons = [FiCompass, FiLayers, FiCpu, FiTrendingUp]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const HomePage = () => {
  const { t } = useTranslation()

  const stats = t('hero.stats', { returnObjects: true }) as Stat[]
  const capabilities = t('home.capabilities.items', {
    returnObjects: true,
  }) as Capability[]
  const processSteps = t('home.process.steps', {
    returnObjects: true,
  }) as ProcessStep[]
  const testimonials = t('home.testimonials.items', {
    returnObjects: true,
  }) as Testimonial[]
  const projects = t('portfolio.projects', {
    returnObjects: true,
  }) as Project[]

  return (
    <div className={styles.page}>
      <section className={clsx(styles.hero, 'container')}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.4 }}
          className={styles.heroCopy}
        >
          <span className="pill">{t('hero.eyebrow')}</span>
          <h1>{t('hero.title')}</h1>
          <p className={styles.lead}>{t('hero.subtitle')}</p>
          <div className={styles.heroActions}>
            <Link to="/contact" className={styles.primaryAction}>
              {t('hero.primaryCta')}
              <FiArrowRight />
            </Link>
            <Link to="/portfolio" className={styles.secondaryAction}>
              {t('hero.secondaryCta')}
            </Link>
          </div>
          <p className={styles.trusted}>{t('hero.trustedBy')}</p>
        </motion.div>

        <motion.div
          className={styles.heroStats}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </motion.div>
        <div className={styles.heroGlow} />
      </section>

      <section className={clsx('section', styles.capabilities)}>
        <div className="container">
          <div className="sectionHeader">
            <span>{t('home.capabilities.label')}</span>
            <h2>{t('home.capabilities.title')}</h2>
            <p>{t('home.capabilities.description')}</p>
          </div>
          <div className={styles.capabilityGrid}>
            {capabilities.map((item, index) => {
              const Icon = capabilityIcons[index % capabilityIcons.length]
              return (
                <motion.div
                  key={item.title}
                  className={styles.capabilityCard}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                >
                  <div className={styles.icon}>
                    <Icon />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.process)}>
        <div className="container">
          <div className="sectionHeader">
            <span>{t('home.process.label')}</span>
            <h2>{t('home.process.title')}</h2>
            <p>{t('home.process.description')}</p>
          </div>
          <div className={styles.processGrid}>
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                className={styles.processCard}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <span className={styles.stepNumber}>
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.spotlight)}>
        <div className="container">
          <div className={styles.spotlightHeader}>
            <div className="sectionHeader">
              <span>{t('home.spotlight.label')}</span>
              <h2>{t('home.spotlight.title')}</h2>
              <p>{t('home.spotlight.description')}</p>
            </div>
            <Link to="/portfolio" className={styles.viewMore}>
              {t('hero.secondaryCta')}
              <FiArrowRight />
            </Link>
          </div>
        </div>
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1.1}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 2.5, spaceBetween: 28 },
          }}
          className={styles.projectSlider}
        >
          {projects.slice(0, 4).map((project) => (
            <SwiperSlide key={project.title}>
              <article
                className={styles.projectCard}
                style={{ borderColor: project.accent }}
              >
                <span className={styles.projectCategory}>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>
                  {project.impact.map((impact) => (
                    <li key={impact}>{impact}</li>
                  ))}
                </ul>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className={clsx('section', styles.testimonials)}>
        <div className="container">
          <div className="sectionHeader">
            <span>{t('home.testimonials.label')}</span>
            <h2>{t('home.testimonials.title')}</h2>
          </div>
          <div className={styles.testimonialGrid}>
            {testimonials.map((testimonial) => (
              <motion.blockquote
                key={testimonial.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35 }}
              >
                <p>&ldquo;{testimonial.quote}&rdquo;</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className={clsx('section', styles.finalCta)}>
        <div className="container">
          <div className={styles.finalContent}>
            <span className="pill">{t('home.cta.label')}</span>
            <h2>{t('home.cta.title')}</h2>
            <p>{t('home.cta.subtitle')}</p>
            <div className={styles.finalActions}>
              <Link to="/contact" className={styles.primaryAction}>
                {t('home.cta.primary')}
                <FiArrowRight />
              </Link>
              <a
                href="https://wa.me/6281290001122?text=Halo%20Dev%20Nusantara%2C%20boleh%20diskusi%20lebih%20lanjut%3F"
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryAction}
              >
                {t('home.cta.secondary')}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
