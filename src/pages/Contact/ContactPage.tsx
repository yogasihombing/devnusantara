import clsx from 'clsx'
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiArrowRight, FiMail, FiPhoneCall } from 'react-icons/fi'
import styles from './ContactPage.module.css'

type Office = {
  city: string
  detail: string
}

type FormState = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

const initialState = (defaultService: string): FormState => ({
  name: '',
  email: '',
  company: '',
  service: defaultService,
  message: '',
})

const ContactPage = () => {
  const { t } = useTranslation()
  const services = t('contact.services', { returnObjects: true }) as string[]
  const offices = t('contact.offices', { returnObjects: true }) as Office[]
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [formData, setFormData] = useState<FormState>(() =>
    initialState(services[0] ?? ''),
  )
  const [errors, setErrors] = useState<Record<keyof FormState, string>>({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })

  const whatsappLink = useMemo(
    () =>
      'https://wa.me/6281290001122?text=Halo%20Dev%20Nusantara%2C%20saya%20ingin%20membahas%20proyek%20baru.',
    [],
  )

  const validate = (): boolean => {
    const nextErrors: Record<keyof FormState, string> = {
      name: '',
      email: '',
      company: '',
      service: '',
      message: '',
    }

    if (!formData.name.trim()) {
      nextErrors.name = t('contact.required', { field: t('contact.fields.name') })
    }

    if (!formData.email.trim()) {
      nextErrors.email = t('contact.required', { field: t('contact.fields.email') })
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = t('contact.invalidEmail')
    }

    if (!formData.company.trim()) {
      nextErrors.company = t('contact.required', {
        field: t('contact.fields.company'),
      })
    }

    if (!formData.message.trim()) {
      nextErrors.message = t('contact.required', {
        field: t('contact.fields.message'),
      })
    }

    setErrors(nextErrors)
    return Object.values(nextErrors).every((value) => value === '')
  }

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) {
      return
    }

    setStatus('submitting')
    setTimeout(() => {
      setStatus('success')
      setFormData(initialState(services[0] ?? ''))
    }, 1200)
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
            transition={{ duration: 0.45 }}
          >
            <span className="pill">{t('hero.eyebrow')}</span>
            <h1>{t('contact.heroTitle')}</h1>
            <p>{t('contact.heroSubtitle')}</p>
            <div className={styles.heroActions}>
              <a href="mailto:hello@devnusantara.com" className={styles.heroLink}>
                <FiMail />
                hello@devnusantara.com
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className={styles.heroLink}
              >
                <FiPhoneCall />
                {t('contact.whatsapp')}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={clsx('section', styles.contactSection)}>
        <div className="container">
          <div className={styles.layout}>
            <motion.form
              className={styles.form}
              onSubmit={handleSubmit}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35 }}
            >
              <h2>{t('contact.formTitle')}</h2>

              <label>
                <span>{t('contact.fields.name')}</span>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  placeholder="Rina Saputra"
                  required
                />
                {errors.name && <small>{errors.name}</small>}
              </label>

              <label>
                <span>{t('contact.fields.email')}</span>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  placeholder="rina@perusahaan.com"
                  required
                />
                {errors.email && <small>{errors.email}</small>}
              </label>

              <label>
                <span>{t('contact.fields.company')}</span>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(event) => handleChange('company', event.target.value)}
                  placeholder="Perusahaan Anda"
                  required
                />
                {errors.company && <small>{errors.company}</small>}
              </label>

              <label>
                <span>{t('contact.fields.service')}</span>
                <select
                  value={formData.service}
                  onChange={(event) => handleChange('service', event.target.value)}
                >
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>{t('contact.fields.message')}</span>
                <textarea
                  value={formData.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  placeholder="Ceritakan konteks, target, atau timeline proyek..."
                  rows={6}
                  required
                />
                {errors.message && <small>{errors.message}</small>}
              </label>

              <button
                type="submit"
                className={styles.submitButton}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : t('contact.submit')}
                <FiArrowRight />
              </button>

              {status === 'success' && (
                <p className={styles.success}>{t('contact.success')}</p>
              )}
            </motion.form>

            <motion.aside
              className={styles.sidebar}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: 0.1 }}
            >
              <h3>{t('contact.officesTitle')}</h3>
              <ul>
                {offices.map((office) => (
                  <li key={office.city}>
                    <strong>{office.city}</strong>
                    <span>{office.detail}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className={styles.sidebarCta}
              >
                {t('contact.whatsapp')}
                <FiArrowRight />
              </a>
            </motion.aside>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
