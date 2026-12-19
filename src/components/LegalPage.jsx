import { useEffect } from 'react'
import { COMPANY } from '../constants'
import { clearConsent } from '../consent'

// Static legal pages (/terms, /privacy, /cookies), rendered instead of the
// one-pager when the URL matches — see App.jsx. The operator identity comes
// from COMPANY so the legal text and the footer can never drift apart.
// The provisional-data notice below disappears by itself once the real CUI
// and trade-register number are in COMPANY.
const UPDATED = '19 decembrie 2026'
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
        (1) lit. a) GDPR, coroborat cu art. 4 alin. (5) din Legea nr. 506/2004,
        astfel cum a fost modificată prin Legea nr. 219/2026). Fără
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
          <strong>GitHub, Inc.</strong> (SUA) — prin serviciul gratuit GitHub
          Pages asigură găzduirea site-ului și prelucrează datele tehnice de
          la punctul 2 lit. a) pentru livrarea paginilor și securitatea
          infrastructurii.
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
        Datele tehnice colectate de GitHub Pages sunt prelucrate de GitHub,
        Inc. (SUA), care aplică clauzele contractuale standard și este
        certificată conform cadrului UE–SUA privind transferul de date (Data
        Privacy Framework). Detalii:{' '}
        <Ext href="https://privacy.microsoft.com/privacystatement">Declarația de confidențialitate Microsoft</Ext>{' '}
        și{' '}
        <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Declarația de confidențialitate GitHub</Ext>.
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
          Datele tehnice de la GitHub Pages (inclusiv adresa IP): GitHub
          înregistrează adresa IP a fiecărei vizite pentru scopuri de
          securitate și le stochează conform politicii sale de confidențialitate
          și reținerii aplicabile serviciilor GitHub.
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
        Site-ul este livrat prin HTTPS (certificat și conexiune securizată
        asigurate de GitHub Pages). O politică de securitate a conținutului
        (CSP), inclusă ca meta-tag în pagină, limitează sursele de scripturi
        și conținut la acest domeniu și la serviciul de analitică menționat,
        încărcat doar după consimțământ. GitHub Pages nu permite antete HTTP
        personalizate precum HSTS sau frame-ancestors. Pagina nu colectează
        parole, date de card sau alte date sensibile și nu conține formulare.
      </P>

      <H2>8. Linkuri externe</H2>
      <P>
        Site-ul conține linkuri către servicii externe (Google Maps, rețele
        sociale, ANPC, ANSPDCP). Acestea se deschid în pagini separate și sunt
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
                consimțământ (acceptat/refuzat) și păstrează dovada acesteia:
                versiunea bannerului și momentul exprimării alegerii (data și
                ora). Strict necesar: fără ea, bannerul ar apărea la fiecare
                vizită.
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
        (art. 4 alin. (6) din Legea nr. 506/2004). Toate cookie-urile Clarity
        sunt setate numai după consimțământul dumneavoastră expres (art. 6
        alin. (1) lit. a) GDPR și art. 4 alin. (5) din Legea nr. 506/2004,
        astfel cum a fost modificată prin Legea nr. 219/2026) și numai pentru
        analitică — fără publicitate și fără vânzare de date.
      </P>
      <P>
        Bannerul respectă cerințele Legii nr. 219/2026: opțiunea de refuz
        („Decline analytics”) este afișată la același nivel cu acceptarea, are
        aceeași dimensiune și vizibilitate, nu există opțiuni preselectate, iar
        consimțământul poate fi retras oricând la fel de simplu. Dovada
        consimțământului (alegerea, versiunea și momentul exprimării) este
        păstrată local, în browserul dumneavoastră.
      </P>

      <H2>Cum vă retrageți consimțământul</H2>
      <P>
        La fel de simplu cum l-ați acordat (art. 4 alin. (5^5) din Legea nr.
        506/2004, introdus prin Legea nr. 219/2026): butonul „Cookie settings”
        din subsolul paginii șterge alegerea stocată local și vă întreabă din
        nou la următoarea vizită pe pagina principală. Scriptul Clarity nu mai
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

function TermsBody() {
  return (
    <>
      <P>
        Acești Termeni și condiții („Termenii”) reglementează accesul și
        utilizarea site-ului Mano Coffee, administrat de {COMPANY.name}
        („noi”, „operatorul”). Site-ul este o pagină de prezentare a cafenelei
        și prăjitoriei noastre din Timișoara: nu permite plasarea de comenzi,
        plăți online sau crearea de conturi. Prin accesarea și navigarea pe
        acest site acceptați în mod implicit Termenii descriși mai jos. Dacă nu
        sunteți de acord cu aceștia, vă rugăm să încetați utilizarea site-ului.
      </P>

      <H2>1. Operatorul site-ului</H2>
      <P>
        Administratorul și operatorul acestui site este:
      </P>
      <OperatorBlock />

      <H2>2. Obiectul site-ului</H2>
      <P>
        Site-ul oferă informații despre cafeneaua și prăjitoria Mano Coffee:
        meniul și prețurile orientative, povestea noastră, informații despre
        prăjitorie, programul de funcționare, adresa și legături către
        servicii externe (hartă, rețele sociale). Site-ul nu este un magazin
        online și nu constituie o ofertă de vânzare la distanță.
      </P>
      <P>
        Prețurile afișate sunt exprimate în lei și includ TVA, au caracter
        informativ și se pot modifica fără notificare prealabilă. Meniul,
        sortimentele și disponibilitatea produselor se pot schimba de la o zi
        la alta; prețurile și disponibilitatea aplicabile sunt cele comunicate
        la bar în momentul achiziției. Informațiile privind alergenii din
        produsele și băuturile noastre sunt disponibile la cerere, la bar.
      </P>

      <H2>3. Confidențialitate și cookie-uri</H2>
      <P>
        Prelucrarea datelor personale este descrisă în{' '}
        <a href="privacy" className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink">Politica de confidențialitate</a>, iar tehnologiile de stocare folosite de site sunt listate în{' '}
        <a href="cookies" className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink">Politica de cookie-uri</a>.
        Utilizarea site-ului presupune că ați luat cunoștință de aceste politici.
        Instrumentele de analitică (Microsoft Clarity) sunt încărcate exclusiv
        după consimțământul dumneavoastră expres, exprimat prin bannerul
        afișat la prima vizită; refuzul are aceeași vizibilitate ca acceptarea,
        iar alegerea poate fi retrasă oricând din subsolul paginii („Cookie
        settings”).
      </P>

      <H2>4. Reguli generale și modificarea Termenilor</H2>
      <P>
        Administratorul depune toate eforturile rezonabile pentru atingerea
        scopului site-ului și pentru funcționarea acestuia în bune condiții,
        din punct de vedere tehnic și de altă natură. Putem modifica, edita,
        șterge, suspenda sau întrerupe temporar ori permanent site-ul și/sau
        informațiile, materialele și serviciile disponibile prin acesta.
      </P>
      <P>
        Termenii pot fi modificați în orice moment, fără notificare prealabilă.
        Versiunea în vigoare este întotdeauna publicată pe această pagină, cu
        data ultimei actualizări, astfel încât utilizatorii să o poată consulta
        oricând. Continuarea utilizării site-ului după publicarea unei versiuni
        noi reprezintă acceptarea Termenilor actualizați.
      </P>

      <H2>5. Obligațiile utilizatorilor</H2>
      <P>Prin utilizarea site-ului vă angajați:</P>
      <UL>
        <li>
          să nu publicați, transmiteți sau distribuiți informații care pot fi
          dăunătoare, obscene, defăimătoare, ilegale sau care încalcă drepturile
          altor persoane;
        </li>
        <li>
          să nu utilizați acest site într-un mod care poate duce la încălcarea
          drepturilor altor site-uri, operatori sau persoane;
        </li>
        <li>
          să nu obțineți sau să încercați să obțineți acces neautorizat la
          site, la serverele ori rețelele care îl susțin, indiferent de metodă;
        </li>
        <li>
          să nu utilizați site-ul în scop publicitar sau pentru orice cerere ori
          ofertă cu caracter comercial fără acordul nostru scris.
        </li>
      </UL>
      <P>
        Utilizatorul este singura persoană responsabilă de eventualele distrugeri
        cauzate sistemelor de calcul sau rețelelor de pe care accesează site-ul
        ori de orice alte pierderi de date care ar putea rezulta din descărcarea
        de informații și servicii din conținutul site-ului. Ne rezervăm dreptul
        de a suspenda sau anula accesul și utilizarea site-ului dacă acești
        Termeni sunt încălcați.
      </P>

      <H2>6. Disponibilitate și limitarea răspunderii</H2>
      <P>
        Site-ul nu va fi întotdeauna disponibil și poate conține erori. Acesta
        este furnizat pe principiul „așa cum este” și „așa cum este
        disponibil”, iar în măsura permisă de lege, fără garanții, condiții sau
        asigurări de orice fel. Nu avem obligația de a actualiza informațiile
        de pe site, cu excepția cazului în care legislația în vigoare prevede
        altfel.
      </P>
      <P>
        În limitele permise de lege, nu răspundem pentru niciun fel de pagube
        directe, indirecte, accidentale sau speciale, inclusiv, dar fără a ne
        limita la, pierderi de profit, bunăvoință, posibilitate de folosire,
        date ori alte pierderi intangibile rezultând din:
      </P>
      <UL>
        <li>utilizarea sau imposibilitatea utilizării informațiilor de pe site;</li>
        <li>
          accesul neautorizat la sau deteriorarea transmisiilor ori datelor
          utilizatorului;
        </li>
        <li>
          declarațiile sau acțiunile oricărei terțe părți referitoare la
          serviciile site-ului;
        </li>
        <li>orice altă problemă legată de serviciile site-ului.</li>
      </UL>
      <P>
        Dacă considerați că orice material pus la dispoziție pe site, postat de
        terți sau de utilizatori, încalcă drepturile de autor sau orice alte
        drepturi, vă rugăm să ne semnalați situația la adresa de e-mail{' '}
        <a
          href={`mailto:${COMPANY.email}`}
          className="text-caramel-ink underline decoration-caramel-ink/40 underline-offset-2 hover:decoration-caramel-ink"
        >
          {COMPANY.email}
        </a>
        . Nicio clauză din acești Termeni nu limitează răspunderile care nu pot
        fi limitate prin lege și nici drepturile imperative ale consumatorilor.
      </P>

      <H2>7. Conținut și proprietate intelectuală</H2>
      <P>
        Conținutul site-ului — texte, imagini, secvențele vizuale, grafica,
        fonturile, aspectul și codul — aparține operatorului sau licențiatorilor
        săi și este protejat prin drepturi de autor și alte drepturi de
        proprietate intelectuală.
      </P>
      <P>
        Puteți prelua, citi sau imprima informații de pe acest site cu condiția
        să reproduceți fiecare adnotare privind drepturile de autor sau alte
        adnotări privind drepturile de proprietate conținute în informațiile
        respective. Nu aveți dreptul de a distribui, modifica, transmite,
        refolosi, republica sau folosi conținutul site-ului în scopuri publice
        ori comerciale — inclusiv textul, imaginile, sunetul sau video — fără
        permisiunea noastră scrisă. Orice conținut de pe site are drepturi de
        autor rezervate, fără a fi necesară o notificare specială în acest sens.
      </P>

      <H2>8. Linkuri externe</H2>
      <P>
        Site-ul include legături către servicii externe (Google Maps, rețele
        sociale, ANPC, ANSPDCP). Acestea se deschid în pagini separate și sunt
        guvernate de termenii și politicile proprii ale operatorilor respectivi.
        Nu controlăm și nu răspundem pentru conținutul, disponibilitatea sau
        practicile acestor terți.
      </P>

      <H2>9. Protecția consumatorilor și soluționarea litigiilor</H2>
      <P>
        Încercăm să soluționăm orice nemulțumire pe cale amiabilă, direct cu
        dumneavoastră. În conformitate cu Ordonanța Guvernului nr. 38/2015
        privind soluționarea alternativă a litigiilor dintre consumatori și
        comercianți și cu Ordinul ANPC nr. 449/2022, astfel cum a fost
        modificat prin Ordinul ANPC nr. 270/2026, consumatorii pot apela la
        procedura de soluționare alternativă a litigiilor (SAL) prin platforma
        electronică a ANPC, disponibilă la{' '}
        <Ext href="https://reclamatiisal.anpc.ro/">reclamatiisal.anpc.ro</Ext>.
        Procedura este gratuită pentru consumator și se desfășoară în termen de
        cel mult 90 de zile de la primirea dosarului complet. Informații
        suplimentare despre ANPC și drepturile consumatorilor găsiți la{' '}
        <Ext href="https://anpc.ro/">www.anpc.ro</Ext>.
      </P>
      <P>
        Platforma europeană de soluționare online a litigiilor (SOL/ODR) a fost
        desființată la 20 iulie 2025 prin Regulamentul (UE) 2024/3228; în
        prezent nu mai există o platformă ODR la nivelul Uniunii Europene.
        Consumatorii pot depune reclamații la ANPC și se pot adresa direct
        instanțelor competente.
      </P>
      <P>
        Site-ul nu permite încheierea de contracte la distanță. Dreptul de
        retragere de 14 zile prevăzut de Ordonanța de urgență a Guvernului nr.
        34/2014 pentru contractele la distanță nu se aplică utilizării acestui
        site; achizițiile din cafenea se fac direct la bar.
      </P>

      <H2>10. Legislația aplicabilă</H2>
      <P>
        Drepturile și obligațiile părților, impuse de acești Termeni, precum
        și toate efectele juridice care decurg din aceștia sunt interpretate și
        guvernate de legea română în vigoare. Dispozițiile legale privind
        protecția consumatorilor, inclusiv Legea nr. 363/2007, Ordonanța de
        urgență a Guvernului nr. 34/2014 și Legea nr. 193/2000, rămân aplicabile
        în măsura în care sunt incidente. Eventualele litigii se soluționează de
        instanțele competente din România, fără a restrânge dreptul
        consumatorului de a se adresa instanței competente potrivit legii.
      </P>

      <H2>11. Modificări</H2>
      <P>
        Orice modificare a acestor Termeni va fi publicată pe această pagină,
        împreună cu data ultimei actualizări. Ultima actualizare: {UPDATED}.
      </P>
    </>
  )
}

export default function LegalPage({ type }) {
  const privacy = type === 'privacy'
  const terms = type === 'terms'
  const title = terms
    ? 'Termeni și condiții — mano coffee'
    : privacy
      ? 'Politica de confidențialitate — mano coffee'
      : 'Politica de cookie-uri — mano coffee'
  const heading = terms
    ? 'Termeni și condiții'
    : privacy
      ? 'Politica de confidențialitate'
      : 'Politica de cookie-uri'

  useEffect(() => {
    const prevTitle = document.title
    const prevLang = document.documentElement.lang
    document.title = title
    document.documentElement.lang = 'ro'
    window.scrollTo(0, 0)
    return () => {
      document.title = prevTitle
      document.documentElement.lang = prevLang
    }
  }, [title])

  const docs = [
    { key: 'terms', href: 'terms', label: 'Termeni' },
    { key: 'privacy', href: 'privacy', label: 'Confidențialitate' },
    { key: 'cookies', href: 'cookies', label: 'Cookie-uri' },
  ]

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
          <nav aria-label="Documente legale" className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-sm">
            {docs.map((doc) => (
              <a
                key={doc.key}
                href={doc.href}
                aria-current={type === doc.key ? 'page' : undefined}
                className={
                  type === doc.key
                    ? 'font-semibold text-forest'
                    : 'text-caramel-ink underline decoration-caramel-ink/40 underline-offset-4 hover:decoration-caramel-ink'
                }
              >
                {doc.label}
              </a>
            ))}
          </nav>
        </header>

        <main>
          <h1 className="mt-10 font-display text-4xl leading-tight tracking-wide text-forest">
            {heading}
          </h1>
          <p className="mt-3 font-sans text-sm text-forest/80">
            Ultima actualizare: {UPDATED} · {COMPANY.name}
          </p>
          <ProvisionalNotice />
          {terms ? <TermsBody /> : privacy ? <PrivacyBody /> : <CookiesBody />}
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
