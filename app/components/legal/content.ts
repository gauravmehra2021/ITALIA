// Text of the legal pages (Privacy Policy, Terms, Delete account) in Italian and English.
// Italian is the reference version; every other site language shows the English text.
// Company details live in COMPANY only, so a change is made once.

export const COMPANY = {
  name: "SS Europa – Sostegno e Soluzioni per l'Europa",
  association: 'Associazione Mondo e Italia (AMEI)',
  address: 'Via Saverio Bettinelli 8/10, 46100 Mantova (MN), Italia',
  vat: '02785740206',
  email: 'Info@sseuropa.com',
  phone: '+39 0376 148 7097',
  app: 'SS Europa',
}

export const LAST_UPDATED = { it: '6 dicembre 2026', en: '6 December 2026' }

/** A block of a section: a paragraph, or a bullet list (array). */
export type Block = string | string[]
export interface Section { heading: string; body: Block[] }
export interface LegalDoc { title: string; intro: Block[]; sections: Section[] }
export type DocKey = 'privacy' | 'terms' | 'delete'
export type DocLang = 'it' | 'en'

const C = COMPANY
const controllerIt = `${C.name} – ${C.association}, ${C.address}, P.IVA ${C.vat}, email ${C.email}, telefono ${C.phone}.`
const controllerEn = `${C.name} – ${C.association}, ${C.address}, VAT no. ${C.vat}, email ${C.email}, phone ${C.phone}.`

const privacyIt: LegalDoc = {
  title: 'Informativa sulla privacy',
  intro: [
    "Questa informativa spiega come trattiamo i dati personali quando usi il sito sseuropa.com, il portale studenti e l'app SS Europa, ai sensi del Regolamento (UE) 2016/679 (GDPR) e del D.Lgs. 196/2003.",
  ],
  sections: [
    { heading: '1. Titolare del trattamento', body: [controllerIt, 'Per qualsiasi domanda sulla privacy o per esercitare i tuoi diritti scrivi a ' + C.email + '.'] },
    {
      heading: '2. Quali dati raccogliamo',
      body: [
        'Modulo di contatto del sito: nome, cognome, email, telefono, paese, argomento della richiesta, modo preferito per essere contattato, il tuo messaggio e le scelte sui consensi.',
        'Account studente (portale web e app):',
        [
          'nome, cognome, email, numero di telefono, lingua preferita e password (salvata solo in forma cifrata);',
          'gruppi (batch) e corsi a cui sei iscritto, avanzamento delle lezioni, risultati dei test, presenze alle lezioni dal vivo;',
          'notifiche che ti inviamo e le lezioni dal vivo che hai nascosto;',
          'dati tecnici di accesso: dispositivo usato, data di accesso e indirizzo IP, per tenere sicuro il tuo account;',
          'se attivi le notifiche: un codice tecnico del telefono o del browser che serve solo a inviarti le notifiche;',
          "se usi il Tutor IA (quando disponibile): le domande che scrivi e le risposte.",
        ],
        "Pagamenti: i pagamenti dei corsi non avvengono sul sito né nell'app. Li concordiamo direttamente con te; conserviamo solo i dati necessari per ricevute e contabilità.",
        'Non raccogliamo dati di categorie particolari (salute, religione ecc.). Ti chiediamo di non inserirli nei messaggi.',
      ],
    },
    {
      heading: '3. Perché usiamo i dati e base giuridica',
      body: [
        [
          'Rispondere alla tua richiesta, chiamarti o scriverti per spiegarti i nostri servizi: misure precontrattuali richieste da te (art. 6.1.b GDPR).',
          'Creare e gestire il tuo account, darti accesso ai corsi, alle lezioni dal vivo, ai materiali e alle notifiche: esecuzione del contratto (art. 6.1.b).',
          'Ricevute, fatture e contabilità: obbligo di legge (art. 6.1.c).',
          'Sicurezza degli account, prevenzione di abusi e condivisione degli accessi: legittimo interesse (art. 6.1.f).',
          'Inviarti informazioni promozionali su corsi e servizi: solo con il tuo consenso (art. 6.1.a), che puoi revocare in ogni momento.',
          'Comunicare i tuoi dati a partner per loro finalità promozionali: solo con il tuo consenso separato (art. 6.1.a).',
        ],
        'Il consenso al contatto del modulo è necessario per rispondere alla tua richiesta; gli altri consensi sono facoltativi e il rifiuto non ha conseguenze sul servizio.',
      ],
    },
    {
      heading: '4. Chi riceve i dati',
      body: [
        'I dati sono trattati dal nostro personale autorizzato (segreteria, insegnanti, amministrazione) solo per quanto serve al loro lavoro. Usiamo questi fornitori, che trattano i dati per nostro conto:',
        [
          'Hostinger: server che ospitano sito, portale e database, e posta elettronica;',
          'Amazon Web Services (regione di Francoforte, Germania): archiviazione dei file e dei materiali caricati;',
          "Google Firebase Cloud Messaging: invio delle notifiche all'app;",
          'i servizi di notifica del tuo browser (es. Google, Mozilla, Apple), se attivi le notifiche nel portale web;',
          'Vimeo e YouTube (modalità privacy avanzata): riproduzione dei video delle lezioni; quando avvii un video il fornitore riceve dati tecnici come indirizzo IP e tipo di dispositivo;',
          'Google Fonts: caratteri tipografici del portale studenti (il tuo browser li scarica dai server di Google);',
          "Google (Gemini API): solo se il Tutor IA è attivo, per generare le risposte alle domande che scrivi;",
          'le piattaforme delle lezioni dal vivo (es. Zoom o Google Meet) quando apri un link di lezione: in quel caso si applica anche la loro informativa.',
        ],
        'Possiamo comunicare dati alle autorità quando la legge lo richiede, e a consulenti (es. commercialista) per obblighi fiscali.',
        'Non vendiamo i tuoi dati. Non usiamo pubblicità né strumenti di analisi o profilazione.',
      ],
    },
    {
      heading: "5. Trasferimenti fuori dall'UE",
      body: [
        "Alcuni fornitori (Google, Vimeo, i servizi di notifica) possono trattare dati negli Stati Uniti o in altri paesi fuori dallo Spazio economico europeo. In questi casi il trasferimento avviene sulla base di una decisione di adeguatezza (EU-U.S. Data Privacy Framework) o delle clausole contrattuali standard della Commissione europea.",
      ],
    },
    {
      heading: '6. Per quanto tempo conserviamo i dati',
      body: [
        [
          'Richieste dal sito che non diventano iscrizioni: per il tempo necessario a rispondere e ricontattarti, al massimo 24 mesi dall’ultimo contatto.',
          "Account studente: finché l'account è attivo. Se elimini l'account, nome, email, telefono, dispositivi, codici di notifica e domande al Tutor IA vengono cancellati subito; restano solo statistiche di studio anonime.",
          'Ricevute, fatture e dati contabili: 10 anni, come richiesto dalla legge (art. 2220 c.c.).',
          'Registri tecnici e di sicurezza: per il tempo necessario alla sicurezza del servizio.',
          'Dati trattati sulla base del consenso: fino alla revoca.',
        ],
      ],
    },
    {
      heading: '7. Cookie e memoria del browser',
      body: [
        'Il sito non usa cookie di profilazione, pubblicità o statistiche. Il sito salva nel browser solo la lingua scelta. Il portale studenti e l’app salvano nel dispositivo i dati di accesso e le tue preferenze (es. lingua, notifiche), necessari al funzionamento del servizio.',
      ],
    },
    {
      heading: '8. I tuoi diritti',
      body: [
        'Puoi chiedere in qualsiasi momento: accesso ai tuoi dati, rettifica, cancellazione, limitazione del trattamento, portabilità, e puoi opporti al trattamento basato sul legittimo interesse o revocare un consenso (artt. 15–22 GDPR). Scrivi a ' + C.email + ': rispondiamo entro un mese.',
        "Puoi eliminare tu stesso il tuo account studente dall'app o dal portale (Profilo → Elimina il mio account) oppure seguendo le istruzioni nella pagina Elimina account.",
        'Hai anche il diritto di presentare reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
      ],
    },
    {
      heading: '9. Minori',
      body: [
        "I nostri servizi sono rivolti a persone maggiorenni. Un minore può essere iscritto solo da un genitore o tutore, che accetta il contratto per suo conto; sotto i 14 anni il consenso al trattamento dei dati deve essere dato dal genitore o tutore.",
      ],
    },
    {
      heading: '10. Sicurezza',
      body: [
        'Usiamo connessioni cifrate (HTTPS), password salvate in forma cifrata, accessi limitati al personale autorizzato e link temporanei per i materiali protetti. Nessun sistema è sicuro al 100%: in caso di violazione dei dati informeremo il Garante e, quando necessario, le persone interessate.',
      ],
    },
    {
      heading: '11. Modifiche',
      body: ['Possiamo aggiornare questa informativa. La data dell’ultimo aggiornamento è indicata in questa pagina; per modifiche importanti ti avviseremo anche nel portale o nell’app.'],
    },
  ],
}

const privacyEn: LegalDoc = {
  title: 'Privacy Policy',
  intro: [
    'This policy explains how we handle personal data when you use the sseuropa.com website, the student portal and the SS Europa app, under the EU General Data Protection Regulation 2016/679 (GDPR) and Italian Legislative Decree 196/2003.',
  ],
  sections: [
    { heading: '1. Who is responsible for your data', body: [controllerEn, 'For any privacy question, or to use your rights, write to ' + C.email + '.'] },
    {
      heading: '2. What data we collect',
      body: [
        'Website contact form: first and last name, email, phone, country, topic of your request, how you prefer to be contacted, your message and your consent choices.',
        'Student account (web portal and app):',
        [
          'first and last name, email, phone number, preferred language and password (stored only in encrypted form);',
          'the groups (batches) and courses you are in, lesson progress, test results, attendance at live classes;',
          'the notifications we send you and the live classes you have hidden;',
          'technical sign-in data: the device you use, sign-in time and IP address, to keep your account safe;',
          'if you turn on notifications: a technical code of your phone or browser, used only to send you notifications;',
          'if you use the AI Tutor (when available): the questions you type and the answers.',
        ],
        'Payments: course fees are not paid on the website or in the app. We agree them with you directly and keep only what we need for receipts and accounting.',
        'We do not collect special-category data (health, religion, etc.). Please do not include it in your messages.',
      ],
    },
    {
      heading: '3. Why we use your data, and the legal basis',
      body: [
        [
          'Answering your request, calling or messaging you to explain our services: steps you asked for before a contract (GDPR art. 6.1.b).',
          'Creating and running your account, giving you access to courses, live classes, materials and notifications: performance of the contract (art. 6.1.b).',
          'Receipts, invoices and accounting: legal obligation (art. 6.1.c).',
          'Keeping accounts safe and preventing misuse and shared logins: legitimate interest (art. 6.1.f).',
          'Sending you promotional information about courses and services: only with your consent (art. 6.1.a), which you can withdraw at any time.',
          'Sharing your data with partners for their own promotions: only with your separate consent (art. 6.1.a).',
        ],
        'The contact consent in the form is needed to answer your request; the other consents are optional and saying no does not affect our service.',
      ],
    },
    {
      heading: '4. Who receives your data',
      body: [
        'Your data is handled by our authorised staff (office, teachers, administration), only as far as their work needs it. We use these providers, who process data on our behalf:',
        [
          'Hostinger: servers for the website, portal and database, and email;',
          'Amazon Web Services (Frankfurt, Germany region): storage of uploaded files and materials;',
          'Google Firebase Cloud Messaging: sending notifications to the app;',
          'your browser’s push service (e.g. Google, Mozilla, Apple), if you turn on notifications in the web portal;',
          'Vimeo and YouTube (privacy-enhanced mode): playing lesson videos; when you start a video the provider receives technical data such as your IP address and device type;',
          'Google Fonts: fonts of the student portal (your browser downloads them from Google’s servers);',
          'Google (Gemini API): only if the AI Tutor is turned on, to write answers to the questions you type;',
          'live-class platforms (e.g. Zoom or Google Meet) when you open a class link: their own privacy policy also applies there.',
        ],
        'We may share data with authorities when the law requires it, and with advisers (e.g. our accountant) for tax obligations.',
        'We do not sell your data. We do not use advertising, analytics or profiling tools.',
      ],
    },
    {
      heading: '5. Transfers outside the EU',
      body: [
        'Some providers (Google, Vimeo, push services) may process data in the United States or other countries outside the European Economic Area. Such transfers rely on an adequacy decision (EU-U.S. Data Privacy Framework) or on the European Commission’s standard contractual clauses.',
      ],
    },
    {
      heading: '6. How long we keep data',
      body: [
        [
          'Website requests that do not lead to enrolment: as long as needed to answer and follow up, at most 24 months from the last contact.',
          'Student account: while the account is active. If you delete your account, your name, email, phone, devices, notification codes and AI Tutor questions are erased at once; only anonymous study statistics remain.',
          'Receipts, invoices and accounting records: 10 years, as Italian law requires (art. 2220 Civil Code).',
          'Technical and security logs: as long as needed to keep the service secure.',
          'Data used on the basis of consent: until you withdraw it.',
        ],
      ],
    },
    {
      heading: '7. Cookies and browser storage',
      body: [
        'The website uses no profiling, advertising or statistics cookies. It only saves your chosen language in your browser. The student portal and the app save your sign-in and your settings (e.g. language, notifications) on your device, which the service needs to work.',
      ],
    },
    {
      heading: '8. Your rights',
      body: [
        'At any time you can ask for access to your data, correction, erasure, restriction, portability, and you can object to processing based on legitimate interest or withdraw a consent (GDPR arts. 15–22). Write to ' + C.email + ': we reply within one month.',
        'You can delete your student account yourself in the app or portal (Profile → Delete my account) or by following the steps on the Delete account page.',
        'You also have the right to complain to the Italian data protection authority, the Garante per la protezione dei dati personali (www.garanteprivacy.it).',
      ],
    },
    {
      heading: '9. Children',
      body: [
        'Our services are meant for adults. A minor can only be enrolled by a parent or guardian, who accepts the contract for them; under 14, consent to data processing must be given by the parent or guardian.',
      ],
    },
    {
      heading: '10. Security',
      body: [
        'We use encrypted connections (HTTPS), passwords stored in encrypted form, access limited to authorised staff and short-lived links for protected materials. No system is 100% secure: if a data breach happens we will inform the Garante and, where needed, the people affected.',
      ],
    },
    {
      heading: '11. Changes',
      body: ['We may update this policy. The date of the last update is shown on this page; for important changes we will also tell you in the portal or the app.'],
    },
  ],
}

const termsIt: LegalDoc = {
  title: 'Termini e condizioni',
  intro: [
    `Questi termini regolano l'uso del sito sseuropa.com, del portale studenti e dell'app ${C.app}, gestiti da ${C.name} – ${C.association}, ${C.address}, P.IVA ${C.vat} ("SS Europa", "noi"). Usando i nostri servizi accetti questi termini e la nostra Informativa sulla privacy.`,
  ],
  sections: [
    {
      heading: '1. I nostri servizi',
      body: [
        "Il sito presenta i nostri servizi (immigrazione, CAF, patronato, assicurazioni, formazione e altri). Le informazioni sul sito sono generali e non costituiscono consulenza legale o fiscale: ogni pratica viene valutata e concordata con te caso per caso.",
        "Il portale studenti e l'app servono a seguire i nostri corsi di lingua italiana: lezioni, video, materiali, test, lezioni dal vivo e notifiche.",
      ],
    },
    {
      heading: '2. Iscrizione e accesso ai corsi',
      body: [
        [
          'Ci contatti dal sito, per telefono o con un messaggio; ti chiamiamo o ti scriviamo per spiegarti corsi, orari e costi.',
          'Dopo il pagamento concordato creiamo il tuo account o attiviamo quello che hai già e ti inseriamo in uno o più gruppi (batch).',
          'I corsi che puoi aprire dipendono dai tuoi gruppi. La durata dell’accesso è quella concordata al momento dell’iscrizione.',
        ],
        "Nel sito e nell'app non si effettuano pagamenti.",
      ],
    },
    {
      heading: '3. Il tuo account',
      body: [
        [
          'Fornisci dati veri e aggiornati.',
          "L'account è personale: non condividere la password né l'accesso con altre persone. Possiamo limitare il numero di dispositivi collegati.",
          'Avvisaci subito se pensi che qualcuno usi il tuo account.',
          "Puoi eliminare il tuo account in qualsiasi momento dal profilo dell'app o del portale.",
        ],
      ],
    },
    {
      heading: '4. Prezzi, pagamenti e rimborsi',
      body: [
        "Il prezzo, il metodo di pagamento e ciò che è incluso vengono concordati con te prima dell'iscrizione. Ti rilasciamo la ricevuta o la fattura.",
        "Diritto di recesso: se sei un consumatore e il contratto è stato concluso a distanza (telefono, messaggi o online), puoi recedere entro 14 giorni dalla conclusione del contratto, senza dare motivazioni, scrivendo a " + C.email + ". Se hai chiesto di iniziare il corso entro questi 14 giorni, paghi solo la parte del servizio già fornita (artt. 52–59 del Codice del Consumo, D.Lgs. 206/2005). Il rimborso avviene entro 14 giorni con lo stesso metodo di pagamento, salvo diverso accordo.",
        "Dopo questo periodo si applicano le condizioni concordate al momento dell’iscrizione. L’eliminazione dell’account non dà diritto, da sola, a un rimborso.",
      ],
    },
    {
      heading: '5. Lezioni dal vivo',
      body: [
        "Gli orari sono indicati in ora italiana. Le lezioni si svolgono su piattaforme esterne tramite il link indicato nel portale. Comportati con rispetto verso insegnanti e compagni; non registrare né diffondere le lezioni senza il nostro permesso. Se una lezione viene annullata o spostata ti avvisiamo nel portale o nell’app.",
      ],
    },
    {
      heading: '6. Uso corretto',
      body: [
        'Non è consentito:',
        [
          'copiare, scaricare, registrare, condividere o vendere lezioni, video, PDF o altri materiali;',
          'condividere il tuo accesso o usare l’account di un’altra persona;',
          'tentare di aggirare le protezioni dei materiali o di accedere a dati altrui;',
          'pubblicare o inviare contenuti offensivi, illegali o pubblicitari.',
        ],
        'In caso di violazione possiamo sospendere o chiudere l’account.',
      ],
    },
    {
      heading: '7. Proprietà intellettuale',
      body: [
        "Testi, lezioni, video, esercizi, PDF, il marchio e il logo SS Europa appartengono a SS Europa o ai rispettivi titolari e sono protetti dalla legge. Ti concediamo un uso personale e non commerciale, solo per studiare, per la durata del tuo accesso. Alcune illustrazioni provengono da Microsoft Fluent Emoji (licenza MIT).",
      ],
    },
    {
      heading: '8. Tutor IA',
      body: [
        "Se disponibile, il Tutor IA genera risposte automatiche che possono contenere errori. Usalo come aiuto allo studio, non come sostituto dell'insegnante o di una consulenza professionale. Non inserire dati personali nelle domande.",
      ],
    },
    {
      heading: '9. Disponibilità del servizio',
      body: [
        "Cerchiamo di mantenere il portale e l'app sempre disponibili, ma possono esserci interruzioni per manutenzione o problemi tecnici. Possiamo aggiornare contenuti, corsi e funzioni per migliorare il servizio.",
      ],
    },
    {
      heading: '10. Responsabilità',
      body: [
        'Siamo responsabili nei limiti previsti dalla legge. Nulla in questi termini limita i tuoi diritti di consumatore né la nostra responsabilità per dolo o colpa grave. Non siamo responsabili per servizi di terzi (es. piattaforme di videochiamata) né per l’esito di pratiche che dipendono da autorità pubbliche.',
      ],
    },
    {
      heading: '11. Modifiche ai termini',
      body: ['Possiamo aggiornare questi termini. La data dell’ultimo aggiornamento è indicata in questa pagina; per modifiche importanti ti avviseremo prima che si applichino.'],
    },
    {
      heading: '12. Legge applicabile e foro',
      body: [
        "Questi termini sono regolati dalla legge italiana. Se sei un consumatore, per le controversie è competente il giudice del luogo in cui risiedi o hai domicilio in Italia, e mantieni la protezione delle norme inderogabili del tuo paese di residenza. Prima di agire in giudizio, ti invitiamo a scriverci per cercare una soluzione insieme.",
      ],
    },
    { heading: '13. Contatti', body: [controllerIt] },
  ],
}

const termsEn: LegalDoc = {
  title: 'Terms and Conditions',
  intro: [
    `These terms govern the use of the sseuropa.com website, the student portal and the ${C.app} app, run by ${C.name} – ${C.association}, ${C.address}, VAT no. ${C.vat} ("SS Europa", "we"). By using our services you accept these terms and our Privacy Policy.`,
  ],
  sections: [
    {
      heading: '1. Our services',
      body: [
        'The website presents our services (immigration, CAF, patronato, insurance, training and others). Information on the website is general and is not legal or tax advice: every case is assessed and agreed with you individually.',
        'The student portal and the app are for following our Italian language courses: lessons, videos, materials, tests, live classes and notifications.',
      ],
    },
    {
      heading: '2. Enrolment and course access',
      body: [
        [
          'You contact us through the website, by phone or by message; we call or write to you to explain courses, timings and fees.',
          'After the agreed payment we create your account (or open the one you already have) and add you to one or more groups (batches).',
          'The courses you can open depend on your groups. Access lasts for the period agreed at enrolment.',
        ],
        'No payments are made on the website or in the app.',
      ],
    },
    {
      heading: '3. Your account',
      body: [
        [
          'Give true and up-to-date details.',
          'Your account is personal: do not share your password or access with anyone. We may limit the number of signed-in devices.',
          'Tell us straight away if you think someone else is using your account.',
          'You can delete your account at any time from your profile in the app or the portal.',
        ],
      ],
    },
    {
      heading: '4. Prices, payment and refunds',
      body: [
        'The price, payment method and what is included are agreed with you before enrolment. We give you a receipt or invoice.',
        'Right of withdrawal: if you are a consumer and the contract was made at a distance (phone, messages or online), you may withdraw within 14 days of the contract without giving a reason by writing to ' + C.email + '. If you asked us to start the course within those 14 days, you pay only for the part of the service already provided (arts. 52–59 of the Italian Consumer Code, Legislative Decree 206/2005). Refunds are made within 14 days using the same payment method, unless agreed otherwise.',
        'After that period the conditions agreed at enrolment apply. Deleting your account does not by itself entitle you to a refund.',
      ],
    },
    {
      heading: '5. Live classes',
      body: [
        'Times are shown in Italy time. Classes take place on external platforms through the link shown in the portal. Be respectful to teachers and classmates; do not record or share classes without our permission. If a class is cancelled or moved we tell you in the portal or the app.',
      ],
    },
    {
      heading: '6. Fair use',
      body: [
        'You may not:',
        [
          'copy, download, record, share or sell lessons, videos, PDFs or other materials;',
          'share your access or use another person’s account;',
          'try to get around the protection of materials or to access other people’s data;',
          'post or send offensive, illegal or advertising content.',
        ],
        'If these rules are broken we may suspend or close the account.',
      ],
    },
    {
      heading: '7. Intellectual property',
      body: [
        'Texts, lessons, videos, exercises, PDFs and the SS Europa name and logo belong to SS Europa or their respective owners and are protected by law. We give you a personal, non-commercial right to use them for study only, for as long as your access lasts. Some illustrations come from Microsoft Fluent Emoji (MIT licence).',
      ],
    },
    {
      heading: '8. AI Tutor',
      body: [
        'When available, the AI Tutor writes automatic answers that may contain mistakes. Use it as a study aid, not as a replacement for your teacher or for professional advice. Do not put personal data in your questions.',
      ],
    },
    {
      heading: '9. Availability',
      body: [
        'We try to keep the portal and the app available at all times, but there may be interruptions for maintenance or technical problems. We may update content, courses and features to improve the service.',
      ],
    },
    {
      heading: '10. Liability',
      body: [
        'We are liable within the limits set by law. Nothing in these terms limits your rights as a consumer or our liability for wilful misconduct or gross negligence. We are not responsible for third-party services (e.g. video-call platforms) or for the outcome of procedures that depend on public authorities.',
      ],
    },
    {
      heading: '11. Changes to these terms',
      body: ['We may update these terms. The date of the last update is shown on this page; for important changes we will tell you before they apply.'],
    },
    {
      heading: '12. Governing law and courts',
      body: [
        'These terms are governed by Italian law. If you are a consumer, disputes go to the court of the place where you live or are domiciled in Italy, and you keep the protection of the mandatory rules of your country of residence. Before going to court, please write to us so we can try to find a solution together.',
      ],
    },
    { heading: '13. Contact', body: [controllerEn] },
  ],
}

const deleteIt: LegalDoc = {
  title: "Eliminare l'account",
  intro: [
    `Come eliminare il tuo account studente ${C.app} (app ${C.app} e portale studenti), gestito da ${C.name}.`,
  ],
  sections: [
    {
      heading: "1. Dall'app o dal portale (immediato)",
      body: [
        [
          "Accedi all'app SS Europa o al portale studenti.",
          'Apri Profilo.',
          'Tocca "Elimina il mio account".',
          'Inserisci la tua password e conferma.',
        ],
        "L'account viene eliminato subito e sei disconnesso da tutti i dispositivi.",
      ],
    },
    {
      heading: '2. Via email',
      body: [
        `Se non riesci ad accedere, scrivi a ${C.email} dall’indirizzo email del tuo account con oggetto "Elimina il mio account". Per proteggere il tuo account potremmo chiederti una conferma. Eliminiamo l’account entro 30 giorni (di solito molto prima) e ti confermiamo per email.`,
      ],
    },
    {
      heading: '3. Cosa viene eliminato',
      body: [
        [
          'nome, cognome, email, numero di telefono e password;',
          'dispositivi e accessi registrati (incluso l’indirizzo IP);',
          'codici per le notifiche del telefono e del browser;',
          'domande e risposte del Tutor IA;',
          'iscrizione ai gruppi e accesso ai corsi.',
        ],
      ],
    },
    {
      heading: '4. Cosa conserviamo',
      body: [
        [
          'statistiche di studio anonime (avanzamento e presenze), non più collegate al tuo nome;',
          'ricevute, fatture e dati contabili, per 10 anni come richiesto dalla legge;',
          'la richiesta di iscrizione e la documentazione del contratto, per il tempo necessario a obblighi di legge o a difendere i nostri diritti.',
        ],
        "Dopo l'eliminazione l'account non può essere recuperato. Se vuoi studiare di nuovo con noi puoi creare un nuovo account con la stessa email. L’eliminazione dell'account non annulla da sola un’iscrizione già pagata: per un rimborso vedi i Termini e condizioni.",
      ],
    },
  ],
}

const deleteEn: LegalDoc = {
  title: 'Delete your account',
  intro: [`How to delete your ${C.app} student account (the ${C.app} app and the student portal), run by ${C.name}.`],
  sections: [
    {
      heading: '1. In the app or the portal (immediate)',
      body: [
        [
          'Sign in to the SS Europa app or the student portal.',
          'Open Profile.',
          'Tap "Delete my account".',
          'Enter your password and confirm.',
        ],
        'Your account is deleted at once and you are signed out on every device.',
      ],
    },
    {
      heading: '2. By email',
      body: [
        `If you cannot sign in, write to ${C.email} from your account’s email address with the subject "Delete my account". To protect your account we may ask you to confirm. We delete the account within 30 days (usually much sooner) and confirm by email.`,
      ],
    },
    {
      heading: '3. What is deleted',
      body: [
        [
          'first and last name, email, phone number and password;',
          'registered devices and sign-ins (including IP address);',
          'notification codes for your phone and browser;',
          'AI Tutor questions and answers;',
          'your group (batch) membership and course access.',
        ],
      ],
    },
    {
      heading: '4. What we keep',
      body: [
        [
          'anonymous study statistics (progress and attendance), no longer linked to your name;',
          'receipts, invoices and accounting records, for 10 years as the law requires;',
          'your enrolment request and contract records, as long as needed for legal obligations or to defend our rights.',
        ],
        'A deleted account cannot be restored. If you want to study with us again you can create a new account with the same email. Deleting your account does not by itself cancel a paid enrolment: for refunds see the Terms and Conditions.',
      ],
    },
  ],
}

export const LEGAL: Record<DocKey, Record<DocLang, LegalDoc>> = {
  privacy: { it: privacyIt, en: privacyEn },
  terms: { it: termsIt, en: termsEn },
  delete: { it: deleteIt, en: deleteEn },
}
