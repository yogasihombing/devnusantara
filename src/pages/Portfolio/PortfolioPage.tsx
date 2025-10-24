import clsx from 'clsx'
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import { FiArrowUpRight } from 'react-icons/fi'
import 'swiper/css'
import 'swiper/css/pagination'
import styles from './PortfolioPage.module.css'

type Project = {
  title: string
  category: string
  description: string
  impact: string[]
  accent: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const PortfolioPage = () => {
  const { t } = useTranslation()
  const filters = t('portfolio.filters', { returnObjects: true }) as string[]
  const projects = t('portfolio.projects', { returnObjects: true }) as Project[]
  const [activeFilter, setActiveFilter] = useState(filters[0])

  const filteredProjects = useMemo(() => {
    if (!activeFilter || activeFilter === filters[0]) {
      return projects
    }

    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter, filters, projects])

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
            <h1>{t('portfolio.heroTitle')}</h1>
            <p>{t('portfolio.heroSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className={clsx('section', styles.sliderSection)}>
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={32}
          slidesPerView={1.05}
          breakpoints={{
            768: { slidesPerView: 1.3, spaceBetween: 32 },
            1024: { slidesPerView: 1.6, spaceBetween: 36 },
          }}
          className={styles.heroSlider}
        >
          {projects.map((project) => (
            <SwiperSlide key={project.title}>
              <article
                className={styles.sliderCard}
                style={{ borderColor: project.accent }}
              >
                <div className={styles.sliderHeader}>
                  <span>{project.category}</span>
                  <FiArrowUpRight />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>
                  {project.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className={clsx('section', styles.gridSection)}>
        <div className="container">
          <div className={styles.filterBar}>
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={clsx(
                  styles.filterChip,
                  filter === activeFilter && styles.filterChipActive,
                )}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className={styles.projectGrid}>
            {filteredProjects.map((project, index) => (
              <motion.article
                key={`${project.title}-${index}`}
                className={styles.projectCard}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <div
                  className={styles.projectAccent}
                  style={{ background: project.accent }}
                />
                <span className={styles.projectCategory}>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>
                  {project.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PortfolioPage
