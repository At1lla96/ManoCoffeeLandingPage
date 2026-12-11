import { useEffect } from 'react'
import { COMPANY } from '../constants'
import { clearConsent } from '../consent'

// Static legal pages (/privacy, /cookies), rendered instead of the one-pager
// when the URL matches — see App.jsx. The operator identity comes from
// COMPANY so the legal text and the footer can never drift apart. Fields that
// still depend on data the client has not supplied are marked with <TBD> and
// must be replaced before public launch; the provisional-data notice below
// disappears by itself once the real CUI is in COMPANY.
const UPDATED = '11 decembrie 2026'
const YEAR = new Date().getFullYear()
const PROVISIONAL = /0{4,}/.test(COMPANY.cui) || /0{4,}/.test(COMPANY.regCom)

function H2({ children }) {
  return (
    <h2 className="mt-10 font-display text-2xl tracking-wide text-forest">{children}</h2>
  )
}

function P({ children }) {
  return <p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-forest/85">{children}</p>
}

function UL({ children }) {
  return (
    <ul className="mt-3 list-disc space-y-1.5 pl-5 font-sans text-[0.95rem] leading-relaxed text-forest/85 marker:text-caramel-ink">
      {children}
    </ul>
  )
}

// Placeholder for client-supplied data that is not available yet.
function TBD({ children }) {
  return <mark className="rounded-sm bg-latte px-1.5 py-0.5 text-forest">{children}</mark>
}

function Ext({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink"
    >
      {children}
    </a>
  )
}

function OperatorBlock() {
  return (
    <address className="mt-3 font-sans text-[0.95rem] not-italic leading-relaxed text-forest/85">
      <span className="block font-semibold text-forest">{COMPANY.name}</span>
      <span className="block">
        CUI {COMPANY.cui} · Reg. Com. {COMPANY.regCom}
      </span>
      <span className="block">
        Sediul social: {COMPANY.street}, {COMPANY.city}, România
      </span>
      <span className="block">
        E-mail:{' '}
        <a
          href={`mailto:${COMPANY.email}`}
          className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink"
        >
          {COMPANY.email}
        </a>{' '}
        · Telefon:{' '}
        <a
          href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}
          className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink"
        >
          {COMPANY.phone}
        </a>
      </span>
    </address>
  )
}

function ProvisionalNotice() {
  if (!PROVISIONAL) return null
  return (
    <p className="mt-6 rounded-xl border border-caramel/50 bg-latte/50 px-4 py-3 font-sans text-sm leading-relaxed text-forest">
      <strong>Notă:</strong> datele de identificare ale operatorului sunt încă
      provizorii și vor fi înlocuite cu datele reale înregistrate ale firmei
      înainte de lansarea publică a site-ului.
    </p>
  )
}

function PrivacyBody() {
  return (
    <>
      <P>
        Această pagină explică, în conformitate cu Regulamentul (UE) 2016/679
        (GDPR) și cu Legea nr. 506/2004, ce date personale prelucrăm atunci
        când vizitați acest site, în ce scopuri, în baza căror temeiuri legale
        și care sunt drepturile dumneavoastră. Site-ul nu are conturi de
        utilizator, nu procesează plăți și nu afișează publicitate.
      </P>

      <H2>1. Operatorul de date</H2>
      <P>Operatorul responsabil cu prelucrarea datelor este:</P>
      <OperatorBlock />
      <P>
        Nu am desemnat un responsabil cu protecția datelor (DPO), având în
        vedere natura și volumul redus al prelucrărilor. Pentru orice
        solicitare legată de date personale ne puteți contacta la adresa de
        e-mail de mai sus.
      </P>

      <H2>2. Ce date prelucrăm și de ce</H2>
      <P>
        <strong>
          a) Date tehnice necesare funcționării și securității site-ului.
        </strong>{' '}
        Browserul transmite automat furnizorului de hosting adresa IP,
        informații despre browser/dispozitiv (user agent), pagina accesată și
        momentul accesării. Le folosim exclusiv pentru livrarea site-ului,
        prevenirea abuzurilor și securitatea infrastructurii. Temeiul legal:
        interesul legitim (art. 6 alin. (1) lit. f) GDPR). Nu folosim aceste
        date pentru profilare sau marketing.
      </P>
      <P>
        <strong>b) Microsoft Clarity — numai cu consimțământul dumneavoastră.</strong>{' '}
        Dacă apăsați „Allow analytics” în banner, site-ul încarcă Microsoft
        Clarity, care înregistrează interacțiunile cu pagina (clicuri,
        derulare, mișcările mouse-ului, paginile vizitate, tipul de dispozitiv
        și browser, pagina de referință) și le asociază unui identificator
        pseudonim stocat într-un cookie. Scopul este exclusiv statistic și de
        îmbunătățire a experienței: hărți de căldură (heatmaps) și redări
        anonime ale sesiunilor. Temeiul legal: consimțământul (art. 6 alin.
        (1) lit. a) GDPR, coroborat cu art. 4^1 din Legea nr. 506/2004). Fără
        consimțământ, niciun script, cookie sau beacon de la terți nu este
        încărcat — am verificat acest lucru pe build-ul de producție. Nu
        vindem date și nu facem publicitate comportamentală.
      </P>
      <P>
        <strong>c) Comunicări inițiate de dumneavoastră.</strong> Dacă ne
        scrieți pe e-mail sau ne sunați, prelucrăm datele furnizate de
        dumneavoastră (nume, adresă de e-mail, număr de telefon, conținutul
        mesajului) numai pentru a răspunde solicitării. Temeiul legal: art. 6
        alin. (1) lit. b) și lit. f) GDPR, după caz.
      </P>
      <P>
        <strong>d) Alegerea privind cookie-urile.</strong> Alegerea făcută în
        banner („Allow analytics” / „Keep it off”) este păstrată local, în
        browserul dumneavoastră (localStorage, cheia tehnică{' '}
        <code>mano-consent</code>), strict pentru a nu vă mai întreba la
        fiecare vizită. Nu este transmisă nicăieri.
      </P>

      <H2>3. Destinatarii datelor</H2>
      <UL>
        <li>
          <strong>Microsoft Clarity</strong> (Microsoft Ireland Operations
          Limited, în relația cu clienții din SEE) — numai pentru datele
          colectate conform punctului 2 lit. b), după consimțământ.
        </li>
        <li>
          <strong>Furnizorul de hosting</strong> —{' '}
          <TBD>[de completat: numele furnizorului]</TBD> prelucrează datele
          tehnice de la punctul 2 lit. a) pentru găzduirea site-ului.
        </li>
        <li>
          Autorități publice, numai dacă o obligație legală ne impune
          divulgarea.
        </li>
      </UL>
      <P>
        Nu vindem și nu închiriem date personale către terți, în niciun scop.
      </P>

      <H2>4. Transferuri internaționale</H2>
      <P>
        Datele Clarity sunt stocate în infrastructura Microsoft Azure.
        Clienții din Spațiul Economic European contractează cu Microsoft
        Ireland Operations Limited, transferul către Microsoft Corporation
        (SUA) realizându-se în baza clauzelor contractuale standard (SCC) și
        a cadrului UE–SUA privind transferul de date (Data Privacy Framework).
        Detalii: <Ext href="https://privacy.microsoft.com/privacystatement">Declarația de confidențialitate Microsoft</Ext>.
      </P>

      <H2>5. Durata stocării</H2>
      <UL>
        <li>
          Înregistrările de sesiuni Clarity: reținute de Microsoft timp de{' '}
          <strong>30 de zile</strong> de la înregistrare; înregistrările
          marcate ca favorite și eșantioanele aleatoare, precum și datele
          hărților de căldură, până la <strong>9 luni</strong> (conform
          documentației Microsoft).
        </li>
        <li>
          Datele tehnice de la furnizorul de hosting:{' '}
          <TBD>[de completat: perioada de retenție a furnizorului]</TBD>.
        </li>
        <li>
          Corespondența cu dumneavoastră: atât cât este necesar pentru
          rezolvarea solicitării și, dacă este cazul, pentru obligațiile
          legale ulterioare.
        </li>
      </UL>

      <H2>6. Drepturile dumneavoastră</H2>
      <P>Aveți dreptul la: acces la datele personale, rectificare, ștergerea
      datelor („dreptul de a fi uitat”), restricționarea prelucrării,
      portabilitatea datelor, opoziție față de prelucrare și retragerea
      consimțământului în orice moment. Retragerea nu afectează legalitatea
      prelucrării efectuate anterior retragerii.</P>
      <P>
        Consimțământul pentru Clarity îl puteți retrage oricând la fel de
        simplu cum l-ați acordat: butonul „Cookie settings” din subsolul
        paginii sau ștergerea cookie-urilor din browser (detalii în{' '}
        <a href="cookies" className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink">Politica de cookie-uri</a>).
        Dacă browserul transmite semnalul Global Privacy Control (GPC) sau
        Do Not Track, interpretăm aceasta ca refuz permanent: niciun banner nu
        este afișat și niciun script nu este încărcat.
      </P>
      <P>
        Pentru exercitarea drepturilor, scrieți-ne la adresa de e-mail a
        operatorului. Răspundem în termen de 30 de zile, cu posibilitatea
        prelungirii informate în condițiile GDPR. Rețineți că ștergerea
        punctuală a unei sesiuni din Clarity nu este posibilă tehnic de la
        distanță: Microsoft permite ștergerea datelor unui utilizator numai
        prin ștergerea întregului proiect; în practică, înregistrările
        expiră automat în termenele de la punctul 5.
      </P>
      <P>
        Aveți dreptul de a depune o plângere la Autoritatea Națională de
        Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP),
        Bulevardul Gheorghe Magheru nr. 28-30, sector 1, București —{' '}
        <Ext href="https://www.anspdcp.ro">www.anspdcp.ro</Ext>.
      </P>

      <H2>7. Securitate</H2>
      <P>
        Site-ul este livrat prin HTTPS, cu antete de securitate (HSTS, CSP)
        care limitează sursele de scripturi și conținut la acest domeniu și
        la serviciul de analitică menționat. Pagina nu colectează parole,
        date de card sau alte date sensibile și nu conține formulare.
      </P>

      <H2>8. Linkuri externe</H2>
      <P>
        Site-ul conține linkuri către servicii externe (Google Maps, rețele
        sociale, ANPC). Acestea se deschid în pagini separate și sunt
        guvernate de politicile proprii ale operatorilor respectivi; acest
        site nu încorporează conținut de la terți (hărți, fonturi sau scripturi
        încărcate de la alte domenii), cu excepția Clarity, după consimțământ.
      </P>

      <H2>9. Modificări ale acestei politici</H2>
      <P>
        Dacă modificăm această politică, vom publica noua versiune pe această
        pagină, cu data actualizării. Ultima actualizare: {UPDATED}.
      </P>
    </>
  )
}

function CookiesBody() {
  return (
    <>
      <P>
        Această pagină descrie toate tehnologiile de stocare folosite de acest
        site: cookie-uri și stocarea locală a browserului (localStorage).
        Niciun cookie de la terți nu este setat înainte de consimțământul
        dumneavoastră expres — scriptul Microsoft Clarity este încărcat numai
        după ce apăsați „Allow analytics” în banner.
      </P>

      <H2>Ce stocăm</H2>
      <div
        tabIndex={0}
        role="region"
        aria-label="Tabel cu cookie-uri și tehnologii de stocare"
        className="mt-4 overflow-x-auto rounded-xl border border-forest/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-ink"
      >
        <table className="w-full min-w-[34rem] border-collapse font-sans text-sm">
          <thead>
            <tr className="bg-forest text-left text-oat">
              <th className="px-4 py-3 font-semibold">Nume / tehnologie</th>
              <th className="px-4 py-3 font-semibold">Scop</th>
              <th className="px-4 py-3 font-semibold">Tip</th>
              <th className="px-4 py-3 font-semibold">Durată</th>
            </tr>
          </thead>
          <tbody className="text-forest/85">
            <tr className="border-t border-forest/10">
              <td className="px-4 py-3">
                <code>mano-consent</code>
              </td>
              <td className="px-4 py-3">
                Își amintește alegerea dumneavoastră din bannerul de
                consimțământ (acceptat/refuzat). Strict necesar: fără ea,
                bannerul ar apărea la fiecare vizită.
              </td>
              <td className="px-4 py-3">localStorage (nu este cookie)</td>
              <td className="px-4 py-3">
                Până la schimbarea alegerii sau ștergerea din browser
              </td>
            </tr>
            <tr className="border-t border-forest/10">
              <td className="px-4 py-3">
                <code>_clck</code>
              </td>
              <td className="px-4 py-3">
                Persistă identificatorul pseudonim de utilizator Clarity și
                preferințele, pentru a atribui vizitele aceluiași vizitator.
              </td>
              <td className="px-4 py-3">Cookie first-party (Microsoft Clarity)</td>
              <td className="px-4 py-3">1 an</td>
            </tr>
            <tr className="border-t border-forest/10">
              <td className="px-4 py-3">
                <code>_clsk</code>
              </td>
              <td className="px-4 py-3">
                Leagă mai multe vizualizări de pagini într-o singură sesiune
                înregistrată de Clarity.
              </td>
              <td className="px-4 py-3">Cookie first-party (Microsoft Clarity)</td>
              <td className="px-4 py-3">Sesiune (max. 1 zi)</td>
            </tr>
            <tr className="border-t border-forest/10">
              <td className="px-4 py-3">
                <code>CLID</code>, <code>MUID</code>, <code>ANONCHK</code>,{' '}
                <code>MR</code>, <code>SM</code>
              </td>
              <td className="px-4 py-3">
                Cookie-uri operaționale Microsoft pentru identificarea
                browserului și sincronizarea între domenii Microsoft. Clarity
                nu le folosește pentru publicitate pe acest site.
              </td>
              <td className="px-4 py-3">Cookie-uri terțe (Microsoft)</td>
              <td className="px-4 py-3">
                Variabilă, conform politicii Microsoft
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <P>
        Lista oficială și scopurile fiecărui cookie: <Ext href="https://learn.microsoft.com/en-us/clarity/clarity-cookies">Microsoft Clarity — Clarity Cookies</Ext>.
      </P>

      <H2>Temeiul legal</H2>
      <P>
        Stocarea <code>mano-consent</code> este strict necesară pentru
        respectarea alegerii dumneavoastră și este scutită de consimțământ
        (art. 4^1 alin. (2) din Legea nr. 506/2004). Toate cookie-urile
        Clarity sunt setate numai după consimțământul dumneavoastră expres
        (art. 6 alin. (1) lit. a) GDPR) și numai pentru analitică — fără
        publicitate și fără vânzare de date.
      </P>

      <H2>Cum vă retrageți consimțământul</H2>
      <P>
        La fel de simplu cum l-ați acordat: butonul „Cookie settings” din
        subsolul paginii șterge alegerea stocată local și vă întreabă din nou
        la următoarea vizită pe pagina principală. Scriptul Clarity nu mai
        este încărcat de la retragere și primește semnalul{' '}
        <code>consent = false</code>. Pe această pagină îl puteți reseta
        imediat:
      </P>
      <P>
        <button
          type="button"
          onClick={clearConsent}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-6 font-sans text-sm font-semibold text-oat transition-colors hover:bg-caramel-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-ink"
        >
          Resetează alegerea privind cookie-urile
        </button>
      </P>
      <P>
        Cookie-urile deja setate le puteți șterge oricând din setările
        browserului (de exemplu: Chrome → Setări → Confidențialitate și
        securitate → Cookie-uri și alte date ale site-urilor; Firefox →
        Setări → Confidențialitate și securitate → Cookie-uri și date de
        site). Ștergerea lor nu afectează funcționarea site-ului — Clarity va
        porni din nou numai dacă acceptați din nou în banner.
      </P>

      <H2>Semnalele Global Privacy Control și Do Not Track</H2>
      <P>
        Dacă browserul transmite GPC sau Do Not Track, îl tratăm ca pe un
        refuz permanent: bannerul nu este afișat, iar Clarity nu este încărcat
        și nu setează niciun cookie. Îl puteți anula oricând acordând
        consimțământul explicit prin butonul „Cookie settings” din subsol.
      </P>

      <H2>Modificări</H2>
      <P>
        Dacă introducem tehnologii noi de stocare, vom actualiza această
        pagină înainte de activarea lor. Ultima actualizare: {UPDATED}.
        Vezi și <a href="privacy" className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink">Politica de confidențialitate</a>.
      </P>
    </>
  )
}

export default function LegalPage({ type }) {
  const privacy = type === 'privacy'

  useEffect(() => {
    const prevTitle = document.title
    const prevLang = document.documentElement.lang
    document.title = privacy ? 'Politica de confidențialitate — mano coffee' : 'Politica de cookie-uri — mano coffee'
    document.documentElement.lang = 'ro'
    window.scrollTo(0, 0)
    return () => {
      document.title = prevTitle
      document.documentElement.lang = prevLang
    }
  }, [privacy])

  return (
    <div className="min-h-screen bg-oat px-6 py-10 text-forest md:px-16 md:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-6">
          <a
            href="./"
            className="inline-flex min-h-11 items-center font-sans text-sm font-medium text-caramel-ink underline decoration-caramel-ink/40 underline-offset-4 hover:decoration-caramel-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-ink"
          >
            ← Înapoi la site
          </a>
          <nav aria-label="Documente legale" className="flex gap-5 font-sans text-sm">
            <a
              href="privacy"
              aria-current={privacy ? 'page' : undefined}
              className={
                privacy
                  ? 'font-semibold text-forest'
                  : 'text-caramel-ink underline decoration-caramel-ink/40 underline-offset-4 hover:decoration-caramel-ink'
              }
            >
              Confidențialitate
            </a>
            <a
              href="cookies"
              aria-current={!privacy ? 'page' : undefined}
              className={
                !privacy
                  ? 'font-semibold text-forest'
                  : 'text-caramel-ink underline decoration-caramel-ink/40 underline-offset-4 hover:decoration-caramel-ink'
              }
            >
              Cookie-uri
            </a>
          </nav>
        </header>

        <main>
          <h1 className="mt-10 font-display text-4xl leading-tight tracking-wide text-forest md:text-5xl">
            {privacy ? 'Politica de confidențialitate' : 'Politica de cookie-uri'}
          </h1>
          <p className="mt-3 font-sans text-sm text-forest/80">
            Ultima actualizare: {UPDATED} · {COMPANY.name}
          </p>
          <ProvisionalNotice />
          {privacy ? <PrivacyBody /> : <CookiesBody />}
        </main>

        <footer className="mt-16 flex flex-col gap-4 border-t border-forest/15 pt-6 font-sans text-xs leading-relaxed text-forest/80 md:flex-row md:items-center md:justify-between">
          <p>
            © {YEAR} {COMPANY.name} — CUI {COMPANY.cui} · Reg. Com. {COMPANY.regCom}
          </p>
          <button
            type="button"
            onClick={clearConsent}
            className="inline-flex min-h-11 items-center underline decoration-forest/30 underline-offset-2 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel-ink"
          >
            Cookie settings
          </button>
        </footer>
      </div>
    </div>
  )
}
