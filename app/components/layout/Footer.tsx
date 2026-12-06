'use client'

import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import './Footer.css'

const offices = [
  {
    name: 'SS Europa — Mantova',
    address: 'Via Saverio Bettinelli No. 8/10\nMantova 46100, Italia',
    phone: '+39 3520716656',
  },
]

// The legal pages exist in Italian and English; other languages link with the English names.
const legalLinks = [
  { href: '/privacy-policy', it: 'Privacy Policy', en: 'Privacy Policy' },
  { href: '/terms', it: 'Termini e condizioni', en: 'Terms & Conditions' },
  { href: '/delete-account', it: "Elimina l'account", en: 'Delete account' },
]

const Footer = () => {
  const { t, language } = useLanguage()

  const quickLinks = (() => {
    const raw = t('footer.quickLinks')
    return Array.isArray(raw) ? raw : []
  })()

  const certs = (() => {
    const raw = t('footer.certs')
    return Array.isArray(raw) ? raw : ['CAF Certified', 'Patronato Authorized', 'ISO Compliant', 'INPS Partner']
  })()

  return (
    <footer className="footer">

      {/* ── Top Bar ── */}
      <div className="footer-topbar">
        <div className="container">
          <div className="footer-topbar-inner">
            <p className="footer-topbar-text">
              {t('footer.topBarText') || 'Your trusted partner for immigration, tax, and administrative services — SS EUROPA is here for you.'}
            </p>
            <div className="footer-topbar-socials">
              <a href="#" className="footer-social-link facebook" aria-label="Facebook">f</a>
              <a href="#" className="footer-social-link twitter"  aria-label="Twitter">t</a>
              <a href="#" className="footer-social-link instagram" aria-label="Instagram">in</a>
              <a href="#" className="footer-social-link youtube"  aria-label="YouTube">▶</a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Body ── */}
      <div className="footer-body">
        <div className="container">
          <div className="footer-grid">

            {/* Col 1 — About */}
            <div className="footer-col footer-col-about">
              <Link href="/" className="footer-about-logo">
                <img src="/images/ss-europa-logo.png" alt="SS Europa – Sostegno e Soluzioni per l'Europa" />
              </Link>
          <p className="footer-about-desc">
  {t('footer.aboutDesc') || "SS EUROPA {Sostegno e Soluzioni per l'Europa} is your professional partner for immigration, tax, welfare, and administrative services in Italy."}
</p>
              <p className="footer-about-legal">
                {t('footer.aboutText2') || 'SS Europa offre assistenza professionale, trasparente e personalizzata per cittadini, lavoratori, studenti, famiglie e imprese in ogni fase del loro percorso in Italia.'}
              </p>
            </div>

            {/* Col 2 — Offices & Contact */}
            <div className="footer-col footer-col-contact">
              <h4 className="footer-col-title">{t('footer.officesTitle') || 'Our Offices'}</h4>

              {offices.map((office, i) => (
                <div className="footer-office-card" key={i}>
                  <div className="footer-office-name">{office.name}</div>
                  <div className="footer-office-address">
                    {office.address.split('\n').map((line, j) => (
                      <span key={j}>{line}<br /></span>
                    ))}
                  </div>
                  <div className="footer-office-phone">
                    <a href={`tel:${office.phone.replace(/\s/g, '')}`}>{office.phone}</a>
                  </div>
                </div>
              ))}

              <div className="footer-contact-list" style={{ marginTop: '20px' }}>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">✉</div>
                  <div className="footer-contact-body">
                    <div className="footer-contact-label">{t('footer.emailLabel') || 'Email'}</div>
                    <div className="footer-contact-value">
                      <a href="mailto:Info@sseuropa.com">Info@sseuropa.com</a>
                    </div>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <div className="footer-contact-icon">📞</div>
                  <div className="footer-contact-body">
                    <div className="footer-contact-label">{t('footer.telephoneLabel') || 'Telephone'}</div>
                    <div className="footer-contact-value">
                      <a href="tel:+390376148097">+39 0376 148 7097</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Col 3 — Quick Links */}
            <div className="footer-col footer-col-links">
              <h4 className="footer-col-title">{t('footer.quickLinksTitle') || 'Quick Links'}</h4>
              <ul className="footer-links-list">
                {quickLinks.map((link: { label: string; href: string }) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 — Certifications */}
            <div className="footer-col footer-col-certs">
              <h4 className="footer-col-title">{t('footer.certificationsTitle') || 'Certifications'}</h4>
              <div className="footer-cert-list">
                {certs.map((cert: string) => (
                  <div key={cert} className="footer-cert-item">{cert}</div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <hr className="footer-divider" />

      {/* ── Bottom Bar ── */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <div>
              <p className="footer-bottom-legal">
                {t('footer.bottomLine1')}
              </p>
              <nav className="footer-legal-links" aria-label="Legal">
                {legalLinks.map((l) => (
                  <Link key={l.href} href={l.href}>{language === 'it' ? l.it : l.en}</Link>
                ))}
              </nav>
            </div>
            <div className="footer-bottom-right">
              Website by { '' }
              <a
                href="https://wa.me/917580099131"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#f37021', fontWeight: 600, textDecoration: 'none' }}
              >
                Ammu.
              </a>
            </div>
          </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer
