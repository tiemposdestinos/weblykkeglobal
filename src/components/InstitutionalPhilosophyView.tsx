import { Compass, Globe, HeartHandshake, Quote, ShieldCheck, Target } from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';
import { SunCrossMark } from './SunCrossMark';
import type { Lang } from '../types/lykke';

export type PhilosophyTab = 'rector' | 'mission' | 'vision';

interface InstitutionalPhilosophyViewProps {
  lang: Lang;
  activeTab: PhilosophyTab;
  onChangeTab: (tab: PhilosophyTab) => void;
  onOpenContact: (topic: string, actionType?: string) => void;
  onOpenEquivalency: () => void;
  onGoCourses: () => void;
}

const COPY = {
  es: {
    kicker: 'Identidad Institucional · Lykke Global Group',
    tabRector: 'Mensaje del Rector y Fundador',
    tabMission: 'Misión',
    tabVision: 'Visión',
    titleMission: 'Nuestra Misión',
    titleVision: 'Nuestra Visión',
    quote:
      '«Mi sueño como rector y fundador es que toda persona, sin importar su origen ni las barreras que haya enfrentado, tenga acceso a una nueva oportunidad de vida.»',
    p1: 'Nacimos con una convicción profunda: el talento humano no tiene fronteras. Demasiadas personas valiosas con años de esfuerzo, oficio y experiencia han quedado sin un documento que respalde formalmente lo que saben hacer. Nuestro propósito es abrir esa puerta real para que puedas obtener un certificado o diploma técnico con proyección internacional, capaz de respaldarte para desempeñarte y laborar en tu país o en cualquier parte del mundo.',
    p2: 'Creemos en romper fronteras con formación práctica, moderna y competitiva a nivel internacional, pero sin perder jamás la sensibilidad humana y la proyección social. Cada credencial que emitimos representa una familia que avanza, un profesional que recupera su confianza y un emprendedor que da el siguiente paso hacia el progreso económico y humano.',
    p3: 'Al mismo tiempo, queremos ser pioneros en brindarte respaldo institucional y protección legal dentro del sistema: desde la validación documental y certificación internacional, hasta la custodia de firmas electrónicas verificables y el acompañamiento comercial. No solo te entregamos un curso o un título; te acompañamos para que alcances tus sueños con seguridad, dignidad y respaldo real.',
    role: 'Rector y Fundador',
    btnCourses: 'Explorar Cursos Automatizados',
    btnEquiv: 'Solicitar Equivalencia',
    missionKicker: 'Propósito Institucional',
    missionHero:
      'Democratizar el acceso a una formación técnica, empresarial y digital altamente competitiva a nivel internacional, otorgando certificados, diplomas y soluciones de respaldo legal y tecnológico que abran nuevas oportunidades de vida y empleo en cualquier país del mundo.',
    missionBody:
      'Combinamos rigor operativo, innovación tecnológica, sensibilidad humana y vocación social para acompañar a estudiantes, trabajadores, instituciones y empresarios en su crecimiento real, siendo pioneros en proteger y respaldar el fruto de su esfuerzo dentro del entorno global.',
    m1t: 'Competitividad sin fronteras',
    m1d: 'Programas prácticos, certificaciones de calidad y lenguas A1–C2 diseñadas para responder a exigencias laborales internacionales.',
    m2t: 'Respaldo y protección',
    m2d: 'Infraestructura verificable con códigos QR, firma electrónica y estructura corporativa organizada en Estados Unidos para proteger tus logros.',
    m3t: 'Sensibilidad humana',
    m3d: 'Atención cercana, reconocimiento de experiencia previa y tarifas competitivas pensadas para generar impacto social positivo y real.',
    visionKicker: 'Horizonte Estratégico Internacional',
    visionHero:
      'Ser un grupo internacional pionero y referente en educación técnica, certificación de calidad e idiomas, seguridad documental y servicios empresariales, reconocido por romper fronteras y transformar vidas con excelencia competitiva y profundo sentido social.',
    visionBody:
      'Aspiramos a consolidar una red global de egresados, instituciones aliadas, franquicias y licencias operadoras que permita a millones de personas acceder a oportunidades dignas de trabajo, emprendimiento y crecimiento humano con respaldo sólido en cualquier rincón del planeta.',
    v1k: '01 · PIONEROS',
    v1t: 'Innovación al servicio del sueño',
    v1d: 'Liderar ecosistemas digitales que unan formación, verificación internacional y protección jurídica para personas y empresas.',
    v2k: '02 · ALCANCE GLOBAL',
    v2t: 'Movilidad laboral real',
    v2d: 'Expandir certificaciones, alianzas y diplomas técnicos que abran puertas laborales en el país de origen y en el exterior.',
    v3k: '03 · IMPACTO SOCIAL',
    v3t: 'Proyección humana sostenible',
    v3d: 'Construir prosperidad compartida impulsando la inclusión educativa, la empleabilidad y el fortalecimiento de comunidades enteras.',
    btnContact: 'Contacta a Lykke Global',
    btnAlliance: 'Sumar una Alianza Social o Comercial',
    topicVision: 'Unirme a la visión y proyectos de Lykke Global Group',
    topicAlliance: 'Alianza estratégica con impacto social',
    actionContact: 'Contáctanos',
    actionAlliance: 'Añade alianza comercial para tu negocio',
  },
  en: {
    kicker: 'Institutional Identity · Lykke Global Group',
    tabRector: 'Message from the Rector & Founder',
    tabMission: 'Mission',
    tabVision: 'Vision',
    titleMission: 'Our Mission',
    titleVision: 'Our Vision',
    quote:
      '“My dream as rector and founder is that every person, regardless of background or barriers faced, has access to a new opportunity in life.”',
    p1: 'We were born from a deep conviction: human talent knows no borders. Too many capable people with years of hard work and trade experience lack a formal document proving what they know. Our purpose is to open that real door so you can earn a technical certificate or diploma with international reach, helping you work in your home country or anywhere in the world.',
    p2: 'We believe in breaking borders through practical, modern, internationally competitive education—without ever losing human compassion and social commitment. Every credential we issue represents a family moving forward, a professional regaining confidence, and an entrepreneur stepping toward lasting progress.',
    p3: 'At the same time, we aim to pioneer institutional backing and legal protection within the system: from document validation and international certification to verifiable electronic signature custody and commercial guidance. We don’t just hand you a course or diploma; we stand with you as you achieve your dreams with security and dignity.',
    role: 'Rector & Founder',
    btnCourses: 'Explore Automated Courses',
    btnEquiv: 'Request Equivalency',
    missionKicker: 'Institutional Purpose',
    missionHero:
      'To democratize access to highly competitive technical, business, and digital training, delivering certificates, diplomas, and legal-tech backing that unlock new life and career opportunities in any country.',
    missionBody:
      'We combine operational rigor, technological innovation, human empathy, and social purpose to support students, workers, institutions, and entrepreneurs—pioneering ways to protect and validate the fruit of their hard work globally.',
    m1t: 'Borderless competitiveness',
    m1d: 'Practical programs, quality certifications, and A1–C2 languages designed to meet international workforce standards.',
    m2t: 'Backing & protection',
    m2d: 'Verifiable QR infrastructure, electronic signatures, and U.S.-organized corporate structure protecting your achievements.',
    m3t: 'Human compassion',
    m3d: 'Personal attention, recognition of prior experience, and competitive pricing designed for real, lasting social impact.',
    visionKicker: 'International Strategic Horizon',
    visionHero:
      'To become a pioneering international group in technical education, quality and language certification, document security, and business services—known for breaking borders and transforming lives with competitive excellence and social purpose.',
    visionBody:
      'We strive to build a global network of graduates, allied institutions, franchises, and operator licenses giving millions access to dignified work, entrepreneurship, and human growth worldwide.',
    v1k: '01 · PIONEERS',
    v1t: 'Innovation serving the dream',
    v1d: 'Leading digital ecosystems that unite education, international verification, and legal protection for people and businesses.',
    v2k: '02 · GLOBAL REACH',
    v2t: 'Real career mobility',
    v2d: 'Expanding certifications, alliances, and technical diplomas that open doors at home and abroad.',
    v3k: '03 · SOCIAL IMPACT',
    v3t: 'Sustainable human outreach',
    v3d: 'Building shared prosperity by advancing educational inclusion, employability, and stronger communities.',
    btnContact: 'Contact Lykke Global',
    btnAlliance: 'Add a Social or Business Alliance',
    topicVision: 'Join the vision and projects of Lykke Global Group',
    topicAlliance: 'Strategic alliance with social impact',
    actionContact: 'Contact Us',
    actionAlliance: 'Add a business partnership',
  },
  fr: {
    kicker: 'Identité Institutionnelle · Lykke Global Group',
    tabRector: 'Message du Recteur et Fondateur',
    tabMission: 'Mission',
    tabVision: 'Vision',
    titleMission: 'Notre Mission',
    titleVision: 'Notre Vision',
    quote:
      '« Mon rêve en tant que recteur et fondateur est que chaque personne, quels que soient son origine ou les obstacles rencontrés, ait accès à une nouvelle opportunité de vie. »',
    p1: 'Nous sommes nés d’une conviction profonde : le talent humain n’a pas de frontières. Trop de personnes de valeur, riches d’années d’expérience, manquent d’un document officiel attestant leur savoir-faire. Notre mission est d’ouvrir cette porte afin que vous obteniez un certificat ou diplôme technique à portée internationale pour travailler dans votre pays ou partout dans le monde.',
    p2: 'Nous croyons qu’il faut briser les frontières grâce à une formation pratique, moderne et compétitive à l’échelle mondiale, sans jamais perdre la sensibilité humaine ni la portée sociale. Chaque diplôme représente une famille qui progresse et un professionnel qui retrouve confiance.',
    p3: 'En parallèle, nous voulons être pionniers dans le soutien institutionnel et la protection juridique : validation documentaire, certification internationale, signature électronique vérifiable et accompagnement commercial. Nous vous accompagnons pour réaliser vos rêves avec sécurité et dignité.',
    role: 'Recteur et Fondateur',
    btnCourses: 'Explorer les Cours Automatisés',
    btnEquiv: 'Demander une Équivalence',
    missionKicker: 'Vocation Institutionnelle',
    missionHero:
      'Démocratiser l’accès à une formation technique, commerciale et numérique hautement compétitive à l’international, avec des certificats et solutions de protection ouvrant de nouvelles perspectives dans le monde entier.',
    missionBody:
      'Nous allions rigueur opérationnelle, innovation, sensibilité humaine et impact social pour accompagner étudiants, professionnels et institutions dans leur réussite globale.',
    m1t: 'Compétitivité sans frontières',
    m1d: 'Programmes pratiques, certifications qualité et langues A1–C2 adaptés aux exigences internationales.',
    m2t: 'Soutien et protection',
    m2d: 'Infrastructure vérifiable QR, signature électronique et structure américaine protégeant vos réussites.',
    m3t: 'Sensibilité humaine',
    m3d: 'Accompagnement proche, valorisation de l’expérience et tarifs compétitifs à fort impact social.',
    visionKicker: 'Horizon Stratégique International',
    visionHero:
      'Devenir un groupe international pionnier en éducation technique, certification qualité et langues, sécurité documentaire et services aux entreprises, reconnu pour briser les frontières et transformer des vies.',
    visionBody:
      'Nous aspirons à bâtir un réseau mondial de diplômés, d’institutions partenaires, de franchises et de licences d’opérateurs ouvrant des opportunités dignes partout sur la planète.',
    v1k: '01 · PIONNIERS',
    v1t: 'L’innovation au service du rêve',
    v1d: 'Piloter des écosystèmes digitaux reliant formation, vérification internationale et protection juridique.',
    v2k: '02 · PORTÉE MONDIALE',
    v2t: 'Mobilité professionnelle réelle',
    v2d: 'Développer certifications et diplômes techniques ouvrant des portes dans votre pays et à l’étranger.',
    v3k: '03 · IMPACT SOCIAL',
    v3t: 'Rayonnement humain durable',
    v3d: 'Créer une prospérité partagée par l’inclusion éducative, l’employabilité et le soutien aux communautés.',
    btnContact: 'Contacter Lykke Global',
    btnAlliance: 'Ajouter une Alliance Sociale ou Commerciale',
    topicVision: 'Rejoindre la vision de Lykke Global Group',
    topicAlliance: 'Alliance stratégique à impact social',
    actionContact: 'Contactez-nous',
    actionAlliance: 'Ajouter un partenariat commercial',
  },
  it: {
    kicker: 'Identità Istituzionale · Lykke Global Group',
    tabRector: 'Messaggio del Rettore e Fondatore',
    tabMission: 'Missione',
    tabVision: 'Visione',
    titleMission: 'La Nostra Missione',
    titleVision: 'La Nostra Visione',
    quote:
      '«Il mio sogno come rettore e fondatore è che ogni persona, indipendentemente dalla propria origine o dalle barriere incontrate, abbia accesso a una nuova opportunità di vita.»',
    p1: 'Siamo nati da una convinzione profonda: il talento umano non conosce confini. Troppe persone valide con anni di esperienza restano prive di un documento formale che attesti ciò che sanno fare. Il nostro scopo è aprire questa porta concreta affinché tu possa ottenere un certificato o diploma tecnico internazionale per lavorare nel tuo paese o ovunque nel mondo.',
    p2: 'Crediamo nel superare i confini con formazione pratica, moderna e competitiva a livello internazionale, senza mai perdere la sensibilità umana e la proiezione sociale. Ogni credenziale emessa rappresenta una famiglia che cresce e un professionista che ritrova fiducia.',
    p3: 'Allo stesso tempo, vogliamo essere pionieri nell’offrirti supporto istituzionale e tutela legale nel sistema: dalla validazione documentale e certificazione internazionale alla custodia di firme elettroniche verificabili e al sostegno commerciale. Ti accompagniamo a realizzare i tuoi sogni con sicurezza e dignità.',
    role: 'Rettore e Fondatore',
    btnCourses: 'Esplora i Corsi Automatizzati',
    btnEquiv: 'Richiedi Equivalenza',
    missionKicker: 'Proposito Istituzionale',
    missionHero:
      'Democratizzare l’accesso a una formazione tecnica, aziendale e digitale competitiva a livello internazionale, rilasciando certificati, diplomi e soluzioni di tutela legale e tecnologica che aprono nuove opportunità di lavoro ovunque.',
    missionBody:
      'Uniamo rigore operativo, innovazione tecnologica, sensibilità umana e vocazione sociale per accompagnare studenti, lavoratori, istituzioni e imprese nella loro crescita globale.',
    m1t: 'Competitività senza confini',
    m1d: 'Programmi pratici, certificazioni di qualità e lingue A1–C2 progettate per il mercato internazionale.',
    m2t: 'Supporto e tutela',
    m2d: 'Infrastruttura verificabile con QR code, firma elettronica e struttura societaria negli Stati Uniti.',
    m3t: 'Sensibilità umana',
    m3d: 'Ascolto vicino, riconoscimento dell’esperienza pregressa e tariffe competitive ad alto impatto sociale.',
    visionKicker: 'Orizzonte Strategico Internazionale',
    visionHero:
      'Essere un gruppo internazionale pioniere nell’istruzione tecnica, certificazione qualità e lingue, sicurezza documentale e servizi aziendali, riconosciuto per abbattere i confini e trasformare vite.',
    visionBody:
      'Puntiamo a consolidare una rete globale di diplomati, istituzioni alleate, franchising e licenze operatore per offrire opportunità dignitose di lavoro e crescita in ogni angolo del pianeta.',
    v1k: '01 · PIONIERI',
    v1t: 'Innovazione al servizio del sogno',
    v1d: 'Guidare ecosistemi digitali che uniscono formazione, verifica internazionale e tutela legale.',
    v2k: '02 · PORTATA GLOBALE',
    v2t: 'Mobilità lavorativa reale',
    v2d: 'Espandere certificazioni e diplomi tecnici che aprono porte nel paese d’origine e all’estero.',
    v3k: '03 · IMPATTO SOCIALE',
    v3t: 'Proiezione umana sostenibile',
    v3d: 'Costruire prosperità condivisa promuovendo inclusione educativa, occupazione e sviluppo delle comunità.',
    btnContact: 'Contatta Lykke Global',
    btnAlliance: 'Avvia un’Alleanza Sociale o Commerciale',
    topicVision: 'Unirmi alla visione e ai progetti di Lykke Global Group',
    topicAlliance: 'Alleanza strategica a impatto sociale',
    actionContact: 'Contattaci',
    actionAlliance: 'Aggiungi una partnership commerciale',
  },
};

export function InstitutionalPhilosophyView({
  lang,
  activeTab,
  onChangeTab,
  onOpenContact,
  onOpenEquivalency,
  onGoCourses,
}: InstitutionalPhilosophyViewProps) {
  const c = COPY[lang];
  const tabs: Array<{ id: PhilosophyTab; label: string }> = [
    { id: 'rector', label: c.tabRector },
    { id: 'mission', label: c.tabMission },
    { id: 'vision', label: c.tabVision },
  ];

  return (
    <section className="blue-hero-bg px-5 py-8 lg:px-8 lg:py-10">
      <div className="border-b border-sky-200/20 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SunCrossMark size={26} className="shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
                {c.kicker}
              </p>
              <h1 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                {activeTab === 'rector'
                  ? c.tabRector
                  : activeTab === 'mission'
                    ? c.titleMission
                    : c.titleVision}
              </h1>
            </div>
          </div>

          <div className="inline-flex items-center rounded-sm bg-white px-3 py-1.5 shadow-sm">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Lykke Global Group"
              className="h-9 w-auto object-contain"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label={c.kicker}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => onChangeTab(tab.id)}
              className={`rounded-sm border px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'border-[#E0A324] bg-[#E0A324] text-[#071B33]'
                  : 'border-sky-200/25 bg-[#082447]/80 text-sky-100 hover:border-[#56C2D1]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'rector' ? (
        <div className="mt-7 rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-6 sm:p-9">
          <Quote className="h-8 w-8 text-[#E0A324]/80" />
          <blockquote className="mt-3 max-w-3xl font-serif text-xl italic leading-relaxed text-[#E0A324] sm:text-2xl">
            {c.quote}
          </blockquote>
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-sky-100/90 sm:text-[15px]">
            <p className="editorial-dropcap">{c.p1}</p>
            <p>{c.p2}</p>
            <p>{c.p3}</p>
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-6">
            <div>
              <p className="font-serif text-lg font-semibold text-white">{c.role}</p>
              <p className="text-xs text-[#56C2D1]">
                Lykke Global Group · Lykke Global Studio Professional Training &amp; Services Group LLC
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onGoCourses}
                className="rounded-sm bg-[#E0A324] px-4 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
              >
                {c.btnCourses}
              </button>
              <button
                type="button"
                onClick={onOpenEquivalency}
                className="rounded-sm border border-[#56C2D1] px-4 py-2 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
              >
                {c.btnEquiv}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {activeTab === 'mission' ? (
        <div className="mt-7 space-y-6">
          <div className="rounded-sm border border-[#56C2D1]/45 bg-[#082447]/95 p-6 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#56C2D1]">
              <Target className="h-4 w-4 text-[#E0A324]" />
              <span>{c.missionKicker}</span>
            </div>
            <p className="mt-3 max-w-3xl font-serif text-2xl font-medium leading-relaxed text-white sm:text-[26px]">
              {c.missionHero}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-100/85">
              {c.missionBody}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <Globe className="h-5 w-5 text-[#E0A324]" />
              <h2 className="mt-2.5 font-serif text-xl font-semibold text-white">{c.m1t}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{c.m1d}</p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <ShieldCheck className="h-5 w-5 text-[#56C2D1]" />
              <h2 className="mt-2.5 font-serif text-xl font-semibold text-white">{c.m2t}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{c.m2d}</p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <HeartHandshake className="h-5 w-5 text-[#E0A324]" />
              <h2 className="mt-2.5 font-serif text-xl font-semibold text-white">{c.m3t}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{c.m3d}</p>
            </article>
          </div>
        </div>
      ) : null}

      {activeTab === 'vision' ? (
        <div className="mt-7 space-y-6">
          <div className="rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-6 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E0A324]">
              <Compass className="h-4 w-4 text-[#56C2D1]" />
              <span>{c.visionKicker}</span>
            </div>
            <p className="mt-3 max-w-3xl font-serif text-2xl font-medium leading-relaxed text-white sm:text-[26px]">
              {c.visionHero}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-100/85">
              {c.visionBody}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <p className="font-mono text-xs font-bold text-[#E0A324]">{c.v1k}</p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-white">{c.v1t}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{c.v1d}</p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <p className="font-mono text-xs font-bold text-[#56C2D1]">{c.v2k}</p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-white">{c.v2t}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{c.v2d}</p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <p className="font-mono text-xs font-bold text-[#E0A324]">{c.v3k}</p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-white">{c.v3t}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{c.v3d}</p>
            </article>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenContact(c.topicVision, c.actionContact)}
              className="rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
            >
              {c.btnContact}
            </button>
            <button
              type="button"
              onClick={() => onOpenContact(c.topicAlliance, c.actionAlliance)}
              className="rounded-sm border border-[#56C2D1] px-5 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
            >
              {c.btnAlliance}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
