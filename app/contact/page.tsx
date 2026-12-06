'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Select from 'react-select'
import { useLanguage } from '../context/LanguageContext'
import { submitContactForm } from '../lib/contact'
import './contact.css'

type HourRow  = { day: string; time: string; closed: boolean }
type LinkItem = { label: string; href: string }
type ContactItem = { icon: string; label: string; value: string }

const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Andorra','Angola','Argentina','Armenia','Australia','Austria','Azerbaijan',
  'Bahrain','Bangladesh','Belarus','Belgium','Belize','Benin','Bolivia','Bosnia and Herzegovina','Brazil','Bulgaria',
  'Burkina Faso','Burundi','Cambodia','Cameroon','Canada','Chile','China','Colombia','Congo','Croatia',
  'Cuba','Cyprus','Czech Republic','Denmark','Dominican Republic','Ecuador','Egypt','El Salvador','Estonia','Ethiopia',
  'Finland','France','Georgia','Germany','Ghana','Greece','Guatemala','Guinea','Haiti','Honduras',
  'Hungary','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Ivory Coast','Jamaica',
  'Japan','Jordan','Kazakhstan','Kenya','Kosovo','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon',
  'Libya','Lithuania','Luxembourg','Madagascar','Malaysia','Mali','Malta','Mexico','Moldova','Mongolia',
  'Montenegro','Morocco','Mozambique','Myanmar','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria',
  'North Macedonia','Norway','Pakistan','Palestine','Panama','Paraguay','Peru','Philippines','Poland','Portugal',
  'Qatar','Romania','Russia','Rwanda','Saudi Arabia','Senegal','Serbia','Sierra Leone','Slovakia','Slovenia',
  'Somalia','South Africa','South Korea','Spain','Sri Lanka','Sudan','Sweden','Switzerland','Syria','Taiwan',
  'Tajikistan','Tanzania','Thailand','Togo','Tunisia','Turkey','Turkmenistan','Uganda','Ukraine','United Arab Emirates',
  'United Kingdom','United States','Uruguay','Uzbekistan','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe'
].map(c => ({ value: c, label: c }))

/** Country codes for the phone number; Italy is the default. */
const PHONE_CODES = [
  { code: '+39', label: 'Italy' },
  { code: '+91', label: 'India' },
  { code: '+92', label: 'Pakistan' },
  { code: '+880', label: 'Bangladesh' },
  { code: '+977', label: 'Nepal' },
  { code: '+94', label: 'Sri Lanka' },
  { code: '+44', label: 'United Kingdom' },
  { code: '+49', label: 'Germany' },
  { code: '+33', label: 'France' },
  { code: '+34', label: 'Spain' },
  { code: '+351', label: 'Portugal' },
  { code: '+30', label: 'Greece' },
  { code: '+41', label: 'Switzerland' },
  { code: '+43', label: 'Austria' },
  { code: '+32', label: 'Belgium' },
  { code: '+31', label: 'Netherlands' },
  { code: '+971', label: 'UAE' },
  { code: '+966', label: 'Saudi Arabia' },
  { code: '+974', label: 'Qatar' },
  { code: '+965', label: 'Kuwait' },
  { code: '+968', label: 'Oman' },
  { code: '+1', label: 'USA / Canada' },
  { code: '+61', label: 'Australia' },
]

export default function ContactPage() {
  const { t, language } = useLanguage()

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    subject: '',
    services: [] as string[],
    message: '',
    preferredContact: 'email',
  })
  const [phoneCode, setPhoneCode] = useState('+39')
  const [loading, setLoading]     = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError]         = useState<string | null>(null)
  const [consentContact, setConsentContact]       = useState(false)
  const [consentAdvertising, setConsentAdvertising] = useState(false)
  const [consentThirdParty, setConsentThirdParty] = useState(false)

  const rawServiceOptions = t('contact.form.serviceOptions')
  const serviceOptions: string[] = Array.isArray(rawServiceOptions)
    ? (rawServiceOptions as string[])
    : ['Immigration Services','CAF & Patronato','Training & Courses','Business Consultancy','Insurance','Indian Consulate','International Visas','Other Services']

  const rawSubjectOptions = t('contact.form.subjectOptions')
  const subjectOptions: string[] = Array.isArray(rawSubjectOptions)
    ? (rawSubjectOptions as string[])
    : ['Book an Appointment','Request Information','Document Assistance','Application Status','General Inquiry','Other']

  const rawHours = t('contact.sidebar.hours')
  const hours: HourRow[] = Array.isArray(rawHours)
    ? (rawHours as HourRow[])
    : [
        { day: 'Monday – Friday', time: '9:00 – 18:00', closed: false },
        { day: 'Saturday',        time: '9:00 – 13:00', closed: false },
        { day: 'Sunday',          time: 'Closed',        closed: true  },
      ]

  const rawLinks = t('contact.sidebar.links')
  const quickLinks: LinkItem[] = Array.isArray(rawLinks)
    ? (rawLinks as LinkItem[])
    : [
        { label: 'Immigration Services', href: '/immigration' },
        { label: 'CAF & Patronato',      href: '/caf' },
        { label: 'International Visas',  href: '/visas' },
        { label: 'Who We Are',           href: '/WhoWeAre' },
      ]

  const rawContactItems = t('contact.sidebar.contactItems')
  const contactItems: ContactItem[] = Array.isArray(rawContactItems)
    ? (rawContactItems as ContactItem[])
    : [
        { icon: '📱', label: 'Mobile', value: '+39 3520716656' },
        { icon: '📧', label: 'Email',  value: 'Info@sseuropa.com' },
        { icon: '📍', label: 'Office', value: 'Via Saverio Bettinelli No. 8/10\nMantova 46100, Italia' },
      ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.cnt-reveal, .cnt-reveal-left, .cnt-reveal-right')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const toggleService = (s: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(s)
        ? prev.services.filter((x) => x !== s)
        : [...prev.services, s],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const subjectIndex = subjectOptions.indexOf(form.subject)
      const serviceIndices = form.services
        .map((service) => serviceOptions.indexOf(service))
        .filter((idx) => idx >= 0)

      // Country code first, then the number: "+39 333 1234567" opens WhatsApp for the team.
      const phoneDigits = form.phone.trim()
      await submitContactForm({
        ...form,
        phone: phoneDigits ? `${phoneCode} ${phoneDigits}` : '',
        subjectIndex: subjectIndex >= 0 ? subjectIndex : undefined,
        serviceIndices,
        language,
        consentContact,
        consentAdvertising,
        consentThirdParty,
      })
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="cnt-hero">
        <div className="container">
          <div className="cnt-hero-inner">
            <nav className="cnt-hero-breadcrumb">
              <Link href="/">{t('contact.breadcrumbHome') || 'Home'}</Link>
              <span>/</span>
              <span>{t('contact.breadcrumbCurrent') || 'Contact Us'}</span>
            </nav>
            <div className="cnt-hero-badge">{t('contact.hero.badge') || '📬 Get In Touch'}</div>
            <h1 className="cnt-hero-title">{t('contact.hero.title') || 'Contact Us'}</h1>
            <p className="cnt-hero-desc">{t('contact.hero.desc') || ''} </p>
          </div>
        </div>
      </section>

      {/* ── Body ── */}
      <section className="cnt-body">
        <div className="container">
          <div className="cnt-body-inner">

            {/* ── Form ── */}
            <div className="cnt-form-card cnt-reveal-left">
              {submitted ? (
                <div className="cnt-success">
                  <div className="cnt-success-icon">✓</div>
                  <h2 className="cnt-success-title">{t('contact.success.title') || 'Message Sent Successfully!'}</h2>
                  <p className="cnt-success-text">{t('contact.success.text') || ''}</p>
                </div>
              ) : (
                <>
                  <h2 className="cnt-form-title">{t('contact.form.title') || 'Send Us a Message'}</h2>
                  <p className="cnt-form-subtitle">{t('contact.form.subtitle') || ''}</p>

                  <form onSubmit={handleSubmit}>

                    {/* Name row */}
                    <div className="cnt-form-row">
                      <div className="cnt-form-group">
                        <label className="cnt-label">{t('contact.form.firstName') || 'First Name *'}</label>
                        <input
                          className="cnt-input"
                          type="text"
                          placeholder={t('contact.form.firstNamePlaceholder') || 'Your first name'}
                          required
                          value={form.firstName}
                          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        />
                      </div>
                      <div className="cnt-form-group">
                        <label className="cnt-label">{t('contact.form.lastName') || 'Last Name *'}</label>
                        <input
                          className="cnt-input"
                          type="text"
                          placeholder={t('contact.form.lastNamePlaceholder') || 'Your last name'}
                          required
                          value={form.lastName}
                          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Contact row */}
                    <div className="cnt-form-row">
                      <div className="cnt-form-group">
                        <label className="cnt-label">{t('contact.form.email') || 'Email Address *'}</label>
                        <input
                          className="cnt-input"
                          type="email"
                          placeholder={t('contact.form.emailPlaceholder') || 'your@email.com'}
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </div>
                      <div className="cnt-form-group">
                        <label className="cnt-label">{t('contact.form.phone') || 'Phone Number'}</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <select
                            className="cnt-input"
                            aria-label="Country code"
                            style={{ width: 130, flex: 'none' }}
                            value={phoneCode}
                            onChange={(e) => setPhoneCode(e.target.value)}
                          >
                            {PHONE_CODES.map((c) => (
                              <option key={c.code + c.label} value={c.code}>{c.code} {c.label}</option>
                            ))}
                          </select>
                          <input
                            className="cnt-input"
                            type="tel"
                            inputMode="tel"
                            style={{ flex: 1, minWidth: 0 }}
                            placeholder="333 123 4567"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/[^\d\s\-()]/g, '') })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="cnt-form-group">
                      <label className="cnt-label">{t('contact.form.country') || 'Country *'}</label>
                      <Select
                        instanceId="country-select"
                        options={COUNTRIES}
                        value={form.country ? { value: form.country, label: form.country } : null}
                        onChange={(opt) => setForm({ ...form, country: opt?.value || '' })}
                        placeholder={t('contact.form.countryPlaceholder') || 'Select your country...'}
                        isSearchable
                        required
                        styles={{
                          control: (base, state) => ({
                            ...base,
                            borderColor: state.isFocused ? '#0d4a6b' : '#e2e8f0',
                            boxShadow: state.isFocused ? '0 0 0 3px rgba(13,74,107,0.1)' : 'none',
                            borderRadius: '10px',
                            padding: '2px 4px',
                            fontSize: '0.92rem',
                            '&:hover': { borderColor: '#0d4a6b' },
                          }),
                          option: (base, state) => ({
                            ...base,
                            backgroundColor: state.isSelected ? '#0d4a6b' : state.isFocused ? '#f0f7ff' : 'white',
                            color: state.isSelected ? 'white' : '#1e293b',
                          }),
                          placeholder: (base) => ({ ...base, color: '#94a3b8' }),
                        }}
                      />
                    </div>

                    {/* Subject */}
                    <div className="cnt-form-group">
                      <label className="cnt-label">{t('contact.form.subject') || 'Subject *'}</label>
                      <select
                        className="cnt-select"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      >
                        <option value="">{t('contact.form.subjectPlaceholder') || 'Select a subject...'}</option>
                        {subjectOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    {/* Services */}
                    <div className="cnt-form-group">
                      <label className="cnt-label">{t('contact.form.services') || 'Services of Interest'}</label>
                      <div className="cnt-services-grid">
                        {serviceOptions.map((s) => (
                          <label className="cnt-checkbox-label" key={s}>
                            <input
                              type="checkbox"
                              checked={form.services.includes(s)}
                              onChange={() => toggleService(s)}
                            />
                            <span className="cnt-checkbox-box">✓</span>
                            {s}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Preferred contact */}
                    <div className="cnt-form-group">
                      <label className="cnt-label">{t('contact.form.preferredContact') || 'Preferred Contact Method'}</label>
                      <select
                        className="cnt-select"
                        value={form.preferredContact}
                        onChange={(e) => setForm({ ...form, preferredContact: e.target.value })}
                      >
                        <option value="email">{t('contact.form.preferredOptions.email') || 'Email'}</option>
                        <option value="phone">{t('contact.form.preferredOptions.phone') || 'Phone Call'}</option>
                        <option value="whatsapp">{t('contact.form.preferredOptions.whatsapp') || 'WhatsApp'}</option>
                        <option value="inperson">{t('contact.form.preferredOptions.inperson') || 'In-Person Visit'}</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="cnt-form-group">
                      <label className="cnt-label">{t('contact.form.message') || 'Your Message *'}</label>
                      <textarea
                        className="cnt-textarea"
                        placeholder={t('contact.form.messagePlaceholder') || 'Please describe your situation or question in detail...'}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>

                    {/* GDPR Consent */}
                    <div className="cnt-form-group" style={{ marginTop: '8px' }}>
                      <div style={{
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        borderRadius: '10px',
                        padding: '18px 20px',
                        fontSize: '0.8rem',
                        color: '#64748b',
                        lineHeight: '1.7',
                        marginBottom: '16px'
                      }}>
                        <strong style={{ color: '#0d4a6b', display: 'block', marginBottom: '6px' }}>
                          {t('contact.form.gdpr.title') || 'Privacy Information (GDPR)'}
                        </strong>
                        {t('contact.form.gdpr.body') || ''}{' '}
                        <Link href="/privacy-policy" target="_blank" style={{ color: '#004a99', fontWeight: 600, textDecoration: 'underline' }}>
                          {t('contact.form.gdpr.readPolicy') || 'Read the full Privacy Policy'}
                        </Link>
                      </div>

                      <label className="cnt-checkbox-label" style={{ border: 'none', padding: '6px 0', background: 'transparent', marginBottom: '10px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <input type="checkbox" required checked={consentContact} onChange={(e) => setConsentContact(e.target.checked)} />
                        <span className="cnt-checkbox-box" style={{ marginTop: '2px', flexShrink: 0 }}>✓</span>
                        <span style={{ fontSize: '0.85rem', color: '#475569', lineHeight: '1.6' }}>
                          {t('contact.form.gdpr.consent1') || ''}
                        </span>
                      </label>

                      <label className="cnt-checkbox-label" style={{ border: 'none', padding: '6px 0', background: 'transparent', marginBottom: '10px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <input type="checkbox" checked={consentAdvertising} onChange={(e) => setConsentAdvertising(e.target.checked)} />
                        <span className="cnt-checkbox-box" style={{ marginTop: '2px', flexShrink: 0 }}>✓</span>
                        <span style={{ fontSize: '0.85rem', color: '#475569', lineHeight: '1.6' }}>
                          {t('contact.form.gdpr.consent2') || ''}
                        </span>
                      </label>

                      <label className="cnt-checkbox-label" style={{ border: 'none', padding: '6px 0', background: 'transparent', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <input type="checkbox" checked={consentThirdParty} onChange={(e) => setConsentThirdParty(e.target.checked)} />
                        <span className="cnt-checkbox-box" style={{ marginTop: '2px', flexShrink: 0 }}>✓</span>
                        <span style={{ fontSize: '0.85rem', color: '#475569', lineHeight: '1.6' }}>
                          {t('contact.form.gdpr.consent3') || ''}
                        </span>
                      </label>

                      <p style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '12px' }}>
                        {t('contact.form.gdpr.required') || 'Fields marked with * are required.'}
                      </p>
                    </div>

                    {error && (
                      <div style={{ color: '#ef4444', fontSize: '0.88rem', marginBottom: '12px', padding: '10px 14px', background: '#fef2f2', borderRadius: '8px', border: '1px solid #fecaca' }}>
                        {error}
                      </div>
                    )}

                    <button type="submit" className="cnt-submit-btn" disabled={loading}>
                      {loading ? (
                        <>
                          <span className="cnt-submit-spinner" />
                          {t('contact.form.sending') || 'Sending...'}
                        </>
                      ) : (
                        <>{t('contact.form.submit') || 'Send Message →'}</>
                      )}
                    </button>

                  </form>
                </>
              )}
            </div>

            {/* ── Sidebar ── */}
            <aside className="cnt-sidebar cnt-reveal-right cnt-delay-1">

              {/* Contact Info */}
              <div className="cnt-info-card">
                <div className="cnt-info-card-title">{t('contact.sidebar.contactTitle') || 'Contact Information'}</div>
                {contactItems.map((item, i) => (
                  <div className="cnt-contact-item" key={i}>
                    <div className="cnt-contact-icon">{item.icon}</div>
                    <div>
                      <div className="cnt-contact-label">{item.label}</div>
                      <div className="cnt-contact-value" style={{ whiteSpace: 'pre-line' }}>{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="cnt-info-card">
                <div className="cnt-info-card-title">{t('contact.sidebar.hoursTitle') || 'Office Hours'}</div>
                <div className="cnt-hours-list">
                  {hours.map((h, i) => (
                    <div className="cnt-hours-row" key={i}>
                      <span className="cnt-hours-day">{h.day}</span>
                      <span className={h.closed ? 'cnt-hours-closed' : 'cnt-hours-time'}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="cnt-info-card">
                <div className="cnt-info-card-title">{t('contact.sidebar.linksTitle') || 'Quick Links'}</div>
                {quickLinks.map((link, i) => (
                  <Link
                    key={i}
                    href={link.href}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '9px 0',
                      fontSize: '0.88rem',
                      color: '#0d4a6b',
                      fontWeight: 600,
                      textDecoration: 'none',
                      borderBottom: i < quickLinks.length - 1 ? '1px solid #f1f5f9' : 'none',
                      transition: 'gap 0.2s ease',
                    }}
                  >
                    <span style={{ color: '#f37021' }}>→</span>
                    {link.label}
                  </Link>
                ))}
              </div>

            </aside>

          </div>
        </div>
      </section>
    </>
  )
}
