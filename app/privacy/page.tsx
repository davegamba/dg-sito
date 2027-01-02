import { langOnline } from "@/lib/gruppi";
import { metaPagina } from "@/lib/metadata";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = metaPagina({
  percorso: "/privacy",
  titolo: "Privacy Policy — Dave Gamba",
  descrizione: "Informativa sulla privacy ai sensi dell'art. 13 Reg. UE n. 679/2016.",
});

const sections = [
  {
    title: "1. Titolare del trattamento",
    content: (
      <>
        <p><strong className="text-[#F0F0F0]">Dave Gamba</strong> (P.IVA 09230900962)<br />
        Via della Moscova 50 – 20100 Milano (MI), Italia</p>
        <p>Email: <a href="mailto:info@davegamba.com" className="text-[#00BEDB] hover:underline">info@davegamba.com</a><br />
        Sito: <a href="https://davegamba.com" className="text-[#00BEDB] hover:underline">davegamba.com</a></p>
      </>
    ),
  },
  {
    title: "2. Dati raccolti",
    content: (
      <>
        <p>Quando utilizzi i nostri servizi raccogliamo i seguenti dati personali:</p>
        <ul className="mt-3 space-y-2">
          {[
            "Nome e indirizzo email — forniti volontariamente tramite i moduli di iscrizione, acquisto o richiesta di coaching",
            "Dati di navigazione — indirizzo IP, tipo di browser, pagine visitate, durata della sessione. Quelli raccolti tramite Google Analytics e Meta Pixel vengono trattati solo se accetti i cookie dal banner",
            "Risposte al Quiz Fisico — obiettivo, abitudini e tempo a disposizione, che ci servono per mostrarti il tuo profilo e collegarlo alla tua email",
            "Dati del coaching — se avvii un percorso di coaching 1-1: data di nascita, telefono o WhatsApp, peso e misure, foto, obiettivi e, se decidi di scriverli, informazioni sulla tua salute (infortuni, patologie, farmaci, intolleranze). Vedi la sezione 5",
            "Lista d'attesa in spagnolo o portoghese — se la lasci nel box degli articoli in quelle lingue: email, lingua, pagina e testo del consenso",
            "Dati di acquisto — gestiti direttamente da Stripe; non conserviamo dati di pagamento sui nostri server",
            "Log di sistema — file tecnici registrati durante la navigazione per finalità di manutenzione e sicurezza",
            "Dati da interazioni su Instagram — se commenti un nostro post o ci scrivi un messaggio diretto, conserviamo il tuo nome utente Instagram, il nome del profilo, il testo dell'interazione e la data, per poterti rispondere",
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-[#888888]">
              <span className="text-[#00BEDB] mt-0.5 flex-shrink-0">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3">Tutti i dati richiesti sono necessari per erogare il servizio. Il rifiuto a fornirli potrebbe rendere impossibile l&apos;accesso ai contenuti richiesti.</p>
      </>
    ),
  },
  {
    title: "3. Finalità del trattamento",
    content: (
      <ul className="space-y-2">
        {[
          "Invio di comunicazioni email con contenuti formativi, offerte e aggiornamenti (con tuo consenso). Se ti candidi al coaching le ricevi solo se spunti la casella facoltativa",
          "Avviso quando il programma sarà disponibile in spagnolo o portoghese, per chi si iscrive alla lista d'attesa (con tuo consenso)",
          "Erogazione dei servizi acquistati e gestione dell'accesso ai contenuti",
          "Gestione di richieste di informazioni e candidature al coaching",
          "Calcolo e invio del profilo del Quiz Fisico",
          "Preparazione del piano personalizzato per chi acquista il coaching",
          "Statistiche di navigazione e misurazione delle campagne pubblicitarie (solo con il tuo consenso ai cookie)",
          "Adempimento di obblighi di legge e difesa in giudizio",
          "Risposta automatica a commenti e messaggi ricevuti sui nostri profili social",
        ].map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-[#888888]">
            <span className="text-[#00BEDB] mt-0.5 flex-shrink-0">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "4. Interazioni sui social",
    content: (
      <>
        <p>Se commenti un nostro post su Instagram o ci scrivi un messaggio diretto, riceverai una risposta automatica. Per fornirla conserviamo il tuo nome utente, il nome del profilo, il testo del messaggio e la data.</p>
        <p className="mt-3">La base giuridica è il legittimo interesse a rispondere a chi ci contatta. Non usiamo questi dati per finalità diverse dalla risposta e non li cediamo a terzi. Non ti aggiungiamo a liste email: per quello serve la tua iscrizione esplicita.</p>
        <p className="mt-3">Puoi chiedere la cancellazione di questi dati in qualsiasi momento scrivendo a <a href="mailto:info@davegamba.com" className="text-[#00BEDB] hover:underline">info@davegamba.com</a>. Il trattamento avviene esclusivamente sui nostri sistemi; Instagram tratta i tuoi dati secondo la propria informativa, su cui non abbiamo controllo.</p>
      </>
    ),
  },
  {
    title: "5. Dati sulla salute e foto (coaching)",
    content: (
      <>
        <p>Quando compili il questionario del coaching puoi indicarci infortuni, patologie, limitazioni fisiche, intolleranze e farmaci, e caricare una foto del tuo fisico. Sono dati sulla salute: una categoria particolare di dati personali (art. 9 GDPR).</p>
        <p className="mt-3">Li usiamo solo per costruire il tuo piano di allenamento e alimentazione. Il trattamento si basa sul tuo <strong className="text-[#F0F0F0]">consenso esplicito</strong> (art. 9.2.a GDPR), che puoi revocare in qualsiasi momento scrivendo a <a href="mailto:info@davegamba.com" className="text-[#00BEDB] hover:underline">info@davegamba.com</a>. Se non vuoi indicare questi dati, puoi lasciare vuoti i campi relativi: il piano sarà costruito con le informazioni che ci dai.</p>
        <p className="mt-3">La foto che invii con il questionario di questo sito è conservata in un archivio privato: si apre solo con un collegamento temporaneo riservato a me. L&apos;email che mi avvisa del tuo questionario non contiene le risposte né la foto, ma un collegamento riservato per leggerle; solo se il salvataggio non riesce le risposte mi arrivano per email, per non perderle.</p>
        <p className="mt-3">Non pubblichiamo né cediamo a terzi le foto e i dati sulla salute; sono trattati solo dai fornitori tecnici indicati nella sezione 7.</p>
        <p className="mt-3">Il coaching non è un servizio medico e non sostituisce il parere del tuo medico.</p>
      </>
    ),
  },
  {
    title: "6. Base giuridica",
    content: (
      <ul className="space-y-2">
        {[
          "Consenso (art. 6.1.a GDPR) — per l'invio di comunicazioni email di marketing e per la lista d'attesa in altre lingue, compresa la misurazione di aperture e clic, e per i cookie di statistica e di marketing (Google Analytics, Meta Pixel)",
          "Consenso esplicito (art. 9.2.a GDPR) — per i dati sulla salute forniti nel questionario di coaching",
          "Esecuzione del contratto (art. 6.1.b GDPR) — per l'erogazione dei servizi acquistati e per gestire la tua richiesta di coaching o il profilo del Quiz Fisico",
          "Obbligo legale (art. 6.1.c GDPR) — per adempimenti fiscali e normativi",
          "Legittimo interesse (art. 6.1.f GDPR) — per la sicurezza del sito, la risposta a chi ci contatta sui social e la difesa in giudizio",
        ].map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-[#888888]">
            <span className="text-[#00BEDB] mt-0.5 flex-shrink-0">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "7. Terze parti e responsabili del trattamento",
    content: (
      <>
        <p>I tuoi dati possono essere condivisi con i seguenti servizi terzi:</p>
        <ul className="mt-3 space-y-2">
          {[
            { name: "Supabase", desc: "database e archivio privato delle foto del questionario: iscrizioni, candidature, questionari, liste d'attesa e acquisti, server UE", href: "https://supabase.com/privacy" },
            { name: "Vercel", desc: "hosting di questo sito", href: "https://vercel.com/legal/privacy-policy" },
            { name: "Systeme.io", desc: "gestione dell'elenco contatti, invio delle email e misurazione di aperture e clic", href: "https://systeme.io/privacy-policy" },
            { name: "Resend", desc: "invio delle email di servizio, compresi gli avvisi che ricevo quando arriva una candidatura o un questionario", href: "https://resend.com/legal/privacy-policy" },
            { name: "Gmail (Google)", desc: "casella di posta in cui ricevo gli avvisi e i messaggi che mi scrivi", href: "https://policies.google.com/privacy" },
            { name: "Cloudflare", desc: "server da cui vengono caricate molte immagini di questo sito e i video del Club: riceve il tuo indirizzo IP, come ogni server da cui il browser scarica un file. Non installa cookie di marketing", href: "https://www.cloudflare.com/privacypolicy/" },
            { name: "Brevo", desc: "invio delle email di accesso all'area Club, come il benvenuto e il recupero della password", href: "https://www.brevo.com/legal/privacypolicy/" },
            { name: "Stripe", desc: "elaborazione dei pagamenti", href: "https://stripe.com/it/privacy" },
            { name: "Google Analytics", desc: "analisi del traffico web, solo con il tuo consenso ai cookie", href: "https://policies.google.com/privacy" },
            { name: "YouTube (Google)", desc: "le anteprime dei video mostrate in alcune pagine vengono caricate dai server di YouTube, che può così ricevere il tuo indirizzo IP", href: "https://policies.google.com/privacy" },
            { name: "Meta (Facebook)", desc: "pixel di monitoraggio per campagne pubblicitarie, solo con il tuo consenso ai cookie; Instagram per le risposte automatiche a commenti e messaggi, gestite da un nostro sistema", href: "https://www.facebook.com/privacy/policy/" },
            { name: "Netlify", desc: "hosting dell'area Club (club.davegamba.com)", href: "https://www.netlify.com/privacy/" },
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-[#888888]">
              <span className="text-[#00BEDB] mt-0.5 flex-shrink-0">▸</span>
              <span><strong className="text-[#F0F0F0]">{item.name}</strong> — {item.desc} (<a href={item.href} target="_blank" rel="noopener noreferrer" className="text-[#00BEDB] hover:underline">privacy policy</a>)</span>
            </li>
          ))}
        </ul>
        <p className="mt-3">Nessun dato viene venduto a terzi.</p>
      </>
    ),
  },
  {
    title: "8. Trasferimento dati extra-UE",
    content: (
      <>
        <p>Alcuni fornitori terzi (es. Systeme.io, Stripe, Google, Meta, Vercel, Netlify, Resend, Cloudflare) potrebbero trasferire dati verso Paesi extra-UE. In tali casi il trasferimento avviene in conformità agli artt. 44 e seguenti del GDPR, sulla base di decisioni di adeguatezza della Commissione Europea o clausole contrattuali standard approvate.</p>
        <p>Puoi richiedere informazioni sulle garanzie adottate contattando il Titolare.</p>
      </>
    ),
  },
  {
    title: "9. Conservazione dei dati",
    content: (
      <ul className="space-y-2">
        {[
          "Dati forniti per newsletter, Quiz Fisico e contenuti gratuiti: conservati fino alla tua richiesta di cancellazione o alla revoca del consenso",
          "Candidature e questionari di coaching, foto e dati sulla salute: conservati per la durata del percorso e, dopo, fino alla tua richiesta di cancellazione",
          "Lista d'attesa in spagnolo o portoghese: conservata fino all'avviso di apertura o alla tua richiesta di cancellazione",
          "Dati relativi agli acquisti: conservati per il periodo previsto dalla normativa fiscale italiana (10 anni)",
          "Dati di navigazione (Google Analytics): conservati per il periodo impostato nel nostro account Google Analytics, che non supera i 14 mesi",
        ].map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-[#888888]">
            <span className="text-[#00BEDB] mt-0.5 flex-shrink-0">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "10. I tuoi diritti (GDPR)",
    content: (
      <>
        <p>Puoi esercitare i seguenti diritti in qualsiasi momento scrivendo a <a href="mailto:info@davegamba.com" className="text-[#00BEDB] hover:underline">info@davegamba.com</a>. Risponderemo entro <strong className="text-[#F0F0F0]">30 giorni</strong>, gratuitamente:</p>
        <ul className="mt-3 space-y-2">
          {[
            "Accesso — ricevere copia dei tuoi dati personali trattati",
            "Rettifica — correggere dati inesatti o incompleti",
            "Cancellazione — richiedere la rimozione dei tuoi dati (\"diritto all'oblio\")",
            "Limitazione — limitare il trattamento in determinate circostanze",
            "Portabilità — ricevere i tuoi dati in formato strutturato e leggibile da macchina",
            "Opposizione — opporti in qualsiasi momento al marketing diretto e ai trattamenti basati sul legittimo interesse",
            "Revoca del consenso — senza pregiudicare la liceità del trattamento precedente",
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-[#888888]">
              <span className="text-[#00BEDB] mt-0.5 flex-shrink-0">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3">Hai il diritto di proporre reclamo al <strong className="text-[#F0F0F0]">Garante per la Protezione dei Dati Personali</strong> (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-[#00BEDB] hover:underline">garanteprivacy.it</a>).</p>
      </>
    ),
  },
  {
    title: "11. Cookie e tecnologie di tracciamento",
    content: (
      <>
        <ul className="space-y-2">
          {[
            "Cookie tecnici e dati locali — necessari al funzionamento del sito: la tua scelta sui cookie, la sessione di accesso all'area riservata, il pagamento tramite Stripe. Non richiedono consenso",
            "Google Analytics — cookie di statistica, installati solo dopo che hai cliccato \"Accetta tutti\" nel banner",
            "Meta Pixel — cookie di marketing per misurare e ottimizzare le campagne pubblicitarie, installati solo dopo che hai cliccato \"Accetta tutti\" nel banner",
          ].map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-[#888888]">
              <span className="text-[#00BEDB] mt-0.5 flex-shrink-0">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3"><strong className="text-[#F0F0F0]">Contatore visite.</strong> Per sapere quante visite riceve ogni pagina di davegamba.com e club.davegamba.com uso un mio contatore, senza cookie e senza salvare nulla sul tuo dispositivo, ospitato su Supabase. Riceve la pagina visitata e la provenienza (per esempio Google, social o email). Indirizzo IP e tipo di browser servono solo a creare un codice che cambia ogni giorno, per non contarti due volte: non vengono salvati dal contatore e il codice viene cancellato il giorno dopo. Restano solo totali, che non identificano nessuno. La base è il mio legittimo interesse a capire quali pagine funzionano (art. 6.1.f GDPR).</p>
        <p className="mt-3"><strong className="text-[#F0F0F0]">Email.</strong> Le mie email possono contenere strumenti di tracciamento (come pixel e link tracciati) che misurano aperture e clic, per capire quali contenuti ti sono utili. Lo faccio solo con il tuo consenso, che dai quando ti iscrivi (per chi era già iscritto, ti ho informato con una comunicazione del 10 novembre 2026) e puoi revocare in qualsiasi momento disiscrivendoti da una mail o scrivendo a <a href="mailto:info@davegamba.com" className="text-[#00BEDB] hover:underline">info@davegamba.com</a>. Le email di servizio (come l&apos;accesso all&apos;area riservata) possono usare solo gli strumenti tecnici necessari alla consegna e conteggi aggregati e anonimi di aperture e clic, non associati a singole persone.</p>
        <p className="mt-3">Se scegli &quot;Solo essenziali&quot;, o non scegli, Google Analytics e Meta Pixel non vengono caricati. Se avevi accettato e cambi idea, i loro cookie vengono cancellati. Puoi cambiare o revocare la scelta in qualsiasi momento dal link &quot;Preferenze cookie&quot; in fondo a ogni pagina. La scelta viene riproposta dopo circa 6 mesi.</p>
        <p className="mt-3">Puoi anche disabilitare i cookie analitici nelle impostazioni del tuo browser o tramite <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-[#00BEDB] hover:underline">Google Analytics Opt-out</a>.</p>
      </>
    ),
  },
  {
    title: "12. Difesa in giudizio",
    content: (
      <p>I dati personali dell&apos;utente possono essere utilizzati dal Titolare in giudizio o nelle fasi preparatorie per la difesa da abusi nell&apos;utilizzo dei servizi. Il Titolare potrebbe essere obbligato a rivelare dati su ordine delle autorità pubbliche competenti.</p>
    ),
  },
  {
    title: "13. Provenienza delle iscrizioni e degli acquisti (club.davegamba.com)",
    content: (
      <>
        <p>Quando arrivi sul sito del Club da un link con parametri (ad esempio un annuncio Meta, un link nei messaggi diretti di Instagram o un link con UTM), il sito salva nel tuo browser, per 90 giorni, la sola fonte di provenienza: il codice della campagna e l&apos;indicazione &quot;clic da annuncio Meta&quot;. Non salva identificativi personali né il codice di clic di Meta.</p>
        <p className="mt-3">Se ti iscrivi a un contenuto gratuito o al Club, la fonte viene registrata insieme alla tua email nel database del Club su Supabase. Viene poi associata agli eventuali pagamenti, nel database del Club e nei dati dell&apos;abbonamento su Stripe.</p>
        <p className="mt-3"><strong className="text-[#F0F0F0]">Finalità:</strong> misurare quanto costa acquisire un iscritto o un cliente per ciascun canale di marketing (statistiche interne).</p>
        <p className="mt-3"><strong className="text-[#F0F0F0]">Base giuridica:</strong> legittimo interesse del titolare a misurare l&apos;efficacia delle proprie campagne (art. 6.1.f GDPR).</p>
        <p className="mt-3">I dati restano interni: non vengono ceduti né usati per profilarti.</p>
        <p className="mt-3"><strong className="text-[#F0F0F0]">Conservazione:</strong> finché resta la tua iscrizione, oppure per la durata dei dati contabili collegati al pagamento.</p>
      </>
    ),
  },
  {
    title: "14. Modifiche alla presente informativa",
    content: (
      <p>Ci riserviamo il diritto di aggiornare questa informativa in qualsiasi momento. Le modifiche sostanziali saranno comunicate via email agli iscritti. La data di ultimo aggiornamento è sempre indicata in cima al documento.</p>
    ),
  },
];

const RIASSUNTI = [
  {
    id: "es",
    lang: "es",
    titolo: "Privacidad: resumen en español",
    testi: [
      "Responsable del tratamiento: Dave Gamba (P.IVA 09230900962), Via della Moscova 50, 20100 Milano, Italia. Correo: info@davegamba.com.",
      "Lista de espera: si dejas tu correo en un artículo en español, guardamos el correo, el idioma, la página y el texto del consentimiento. Lo usamos solo para avisarte cuando el programa esté disponible en español. La base legal es tu consentimiento (art. 6.1.a RGPD). Los datos se guardan en Supabase, en servidores de la UE, hasta el aviso o hasta que pidas borrarlos.",
      "Cookies: Google Analytics y Meta Pixel se cargan solo si los aceptas. Puedes cambiar de idea cuando quieras con el enlace «Preferencias de cookies» al final de cada página.",
      "Alojamiento e imágenes: Vercel y Cloudflare reciben tu dirección IP para poder mostrarte la página. Algunos proveedores pueden tratar datos fuera de la UE con las garantías previstas en los arts. 44 y siguientes del RGPD.",
      "Tus derechos: acceso, rectificación, supresión, limitación, portabilidad, oposición y retirada del consentimiento. Escribe a info@davegamba.com y respondemos en un plazo de 30 días. También puedes reclamar ante la autoridad de protección de datos de tu país.",
      "El texto completo es el italiano, más arriba en esta página.",
    ],
  },
  {
    id: "pt",
    lang: "pt-BR",
    titolo: "Privacidade: resumo em português",
    testi: [
      "Responsável pelo tratamento: Dave Gamba (P.IVA 09230900962), Via della Moscova 50, 20100 Milano, Itália. E-mail: info@davegamba.com.",
      "Lista de espera: se você deixar seu e-mail em um artigo em português, guardamos o e-mail, o idioma, a página e o texto do consentimento. Usamos só para avisar quando o programa estiver disponível em português. A base legal é o seu consentimento (art. 6.1.a do GDPR e art. 7, I, da LGPD). Os dados ficam no Supabase, em servidores da UE, até o aviso ou até você pedir a exclusão.",
      "Cookies: Google Analytics e Meta Pixel só são carregados se você aceitar. Você pode mudar de ideia quando quiser no link “Preferências de cookies” no fim de cada página.",
      "Hospedagem e imagens: Vercel e Cloudflare recebem o seu endereço IP para poder mostrar a página. Alguns fornecedores podem tratar dados fora da UE, com as garantias previstas nos arts. 44 e seguintes do GDPR.",
      "Seus direitos: acesso, correção, exclusão, limitação, portabilidade, oposição e revogação do consentimento. Escreva para info@davegamba.com e respondemos em até 30 dias. Você também pode reclamar à autoridade de proteção de dados do seu país (no Brasil, a ANPD).",
      "O texto completo é o italiano, mais acima nesta página.",
    ],
  },
  // Compare quando esce il primo articolo in inglese
  ...(langOnline("en")
    ? [{
        id: "en",
        lang: "en",
        titolo: "Privacy: summary in English",
        testi: [
          "Data controller: Dave Gamba (P.IVA 09230900962), Via della Moscova 50, 20100 Milano, Italy. Email: info@davegamba.com.",
          "The articles in English don't ask for your email or any other personal data.",
          "Cookies: Google Analytics and Meta Pixel load only if you accept them. You can change your mind at any time with the “Cookie preferences” link at the bottom of every page.",
          "Hosting and images: Vercel and Cloudflare receive your IP address so they can show you the page. Some providers may process data outside the EU, with the safeguards set out in Articles 44 and following of the GDPR.",
          "Your rights: access, correction, deletion, restriction, portability, objection and withdrawal of consent. Write to info@davegamba.com and we'll reply within 30 days. You can also complain to the data protection authority in your country.",
          "The full text is the Italian one, higher up on this page.",
        ],
      }]
    : []),
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#080810] pt-24 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">

          {/* Back */}
          <Link href="/" className="inline-flex items-center gap-2 text-[#00BEDB] text-xs font-semibold uppercase tracking-widest mb-12 hover:opacity-70 transition-opacity">
            ← Torna alla home
          </Link>

          {/* Header */}
          <p className="text-[#00BEDB] text-xs font-semibold uppercase tracking-widest mb-3">
            Ai sensi dell&apos;art. 13 Reg. UE n. 679/2016
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-[#F0F0F0] mb-3">Privacy Policy</h1>
          <p className="text-[#8a8a8a] text-sm mb-6">Ultimo aggiornamento: 22 dicembre 2026</p>

          <p className="text-sm mb-12 text-[#8a8a8a]">
            <a href="#es" lang="es" hrefLang="es" className="text-[#00BEDB] hover:underline">Resumen en español</a>
            {" · "}
            <a href="#pt" lang="pt-BR" hrefLang="pt-BR" className="text-[#00BEDB] hover:underline">Resumo em português</a>
            {langOnline("en") && (
              <>
                {" · "}
                <a href="#en" lang="en" hrefLang="en" className="text-[#00BEDB] hover:underline">Summary in English</a>
              </>
            )}
          </p>

          {/* Warning sanitaria */}
          <div className="mb-8 p-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/5">
            <h2 className="text-yellow-400 text-sm font-semibold uppercase tracking-wider mb-3">⚠️ Avvertenza sanitaria</h2>
            <p className="text-sm text-[#888888] leading-relaxed">
              I contenuti, i consigli e i programmi forniti su questo sito hanno finalità esclusivamente informative e divulgative.{" "}
              <strong className="text-[#F0F0F0]">Non costituiscono prescrizioni mediche, diagnosi o terapie.</strong>{" "}
              Prima di iniziare qualsiasi programma di allenamento o modificare la propria alimentazione, consulta il tuo medico — specialmente in presenza di patologie o condizioni particolari.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {sections.map((s) => (
              <div key={s.title} className="p-6 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14]">
                <h2 className="text-[#00BEDB] text-xs font-semibold uppercase tracking-wider mb-4">{s.title}</h2>
                <div className="text-sm text-[#888888] leading-relaxed space-y-3">
                  {s.content}
                </div>
              </div>
            ))}

            {/* Chi arriva da /es e /pt non legge l'italiano: le cose essenziali nella sua lingua */}
            {RIASSUNTI.map((r) => (
              <div key={r.lang} id={r.id} lang={r.lang} className="p-6 rounded-2xl border border-[#1e1e2e] bg-[#0d0d14] scroll-mt-24">
                <h2 className="text-[#00BEDB] text-xs font-semibold uppercase tracking-wider mb-4">{r.titolo}</h2>
                <div className="text-sm text-[#888888] leading-relaxed space-y-3">
                  {r.testi.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
