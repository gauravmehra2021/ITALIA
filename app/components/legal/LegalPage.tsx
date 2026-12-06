'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import { LAST_UPDATED, LEGAL, type Block, type DocKey, type DocLang } from './content'
import './legal.css'

const LINKS: { key: DocKey; href: string; label: Record<DocLang, string> }[] = [
  { key: 'privacy', href: '/privacy-policy', label: { it: 'Informativa sulla privacy', en: 'Privacy Policy' } },
  { key: 'terms', href: '/terms', label: { it: 'Termini e condizioni', en: 'Terms and Conditions' } },
  { key: 'delete', href: '/delete-account', label: { it: "Eliminare l'account", en: 'Delete your account' } },
]

const renderBlock = (block: Block, i: number) =>
  Array.isArray(block) ? (
    <ul key={i}>{block.map((item, j) => <li key={j}>{item}</li>)}</ul>
  ) : (
    <p key={i}>{block}</p>
  )

/** Privacy Policy / Terms / Delete account. Italian for Italian visitors, English for every other site language. */
export default function LegalPage({ doc }: { doc: DocKey }) {
  const { language } = useLanguage()
  const siteLang: DocLang = language === 'it' ? 'it' : 'en'
  // The Italiano / English switch on the page wins over the site language once used.
  const [chosen, setLang] = useState<DocLang | null>(null)
  const lang = chosen ?? siteLang

  const content = LEGAL[doc][lang]

  return (
    <article className="legal" lang={lang} dir="ltr">
      <header className="legal-hero">
        <div className="container">
          <nav className="legal-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{content.title}</span>
          </nav>
          <h1 className="legal-title">{content.title}</h1>
          <p className="legal-updated">
            {lang === 'it' ? 'Ultimo aggiornamento: ' : 'Last updated: '}
            {LAST_UPDATED[lang]}
          </p>
          <div className="legal-lang" role="group" aria-label="Language">
            <button type="button" className={lang === 'it' ? 'active' : ''} onClick={() => setLang('it')}>Italiano</button>
            <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>English</button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="legal-body">
          {content.intro.map(renderBlock)}
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map(renderBlock)}
            </section>
          ))}

          <nav className="legal-related" aria-label={lang === 'it' ? 'Documenti legali' : 'Legal documents'}>
            {LINKS.filter((l) => l.key !== doc).map((l) => (
              <Link key={l.key} href={l.href}>{l.label[lang]} →</Link>
            ))}
          </nav>
        </div>
      </div>
    </article>
  )
}
