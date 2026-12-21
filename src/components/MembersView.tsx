import { useEffect, useState } from 'react';
import { Award, Check, ExternalLink, Mail, ShieldCheck, Users } from 'lucide-react';
import { SunCrossMark } from './SunCrossMark';
import type { Lang } from '../types/lykke';

export type MemberClass = 'b' | 'c' | 'd' | 'other';

export const PRESIDENT_EMAIL = 'president@lykkeglobalgroup.com';
export const ADMIN_EMAIL = 'admin@lykkeglobalgroup.com';

interface MembersViewProps {
  lang: Lang;
  initialClass: MemberClass;
  onChangeClass: (cls: MemberClass) => void;
}

const COPY = {
  es: {
    kicker: 'Programa Corporativo de Membresías',
    title: 'Ser Member · Socios de Lykke Global Group',
    intro:
      'Forma parte de nuestra red internacional según la modalidad que mejor se adapte a tus objetivos. Comunícate directamente con Presidencia y Administración para recibir las condiciones y beneficios vigentes.',
    presLabel: 'Presidencia',
    adminLabel: 'Administración',
    channelsHeading: 'Canales oficiales de atención a socios',
    doneTitlePrefix: 'Solicitud de',
    doneTitleSuffix: 'lista',
    doneBody:
      'Elige el correo oficial para enviar tu solicitud prellenada con copia automática a la otra dirección.',
    sendTo: 'Enviar a',
    sendAnother: 'Enviar otra solicitud',
    formHeading: 'Formulario de Solicitud',
    directedTo: 'Dirigido oficialmente a',
    andWord: 'y',
    classLabel: 'Clase de Member',
    nameLabel: 'Nombre completo / Empresa *',
    emailLabel: 'Correo electrónico (respuesta) *',
    phoneLabel: 'Teléfono *',
    waLabel: 'WhatsApp *',
    addrLabel: 'Dirección completa (ciudad, país y dirección) *',
    msgLabel: 'Mensaje o propuesta de participación *',
    msgPlaceholder: 'Cuéntanos tu perfil, país y cómo deseas integrarte como socio...',
    submitBtn: 'Enviar Solicitud de Membresía',
    err: 'Por favor completa nombre, correo válido, teléfono o WhatsApp, dirección y mensaje.',
    classes: {
      b: {
        title: 'Member Clase B',
        subtitle: 'Socios Estratégicos y Participación Ejecutiva',
        benefits: [
          'Acompañamiento directo de Presidencia y acceso a iniciativas corporativas prioritarias.',
          'Participación en alianzas internacionales de formación, certificación y expansión.',
          'Respaldo institucional de Lykke Global Group y condiciones preferenciales en licencias.',
        ],
      },
      c: {
        title: 'Member Clase C',
        subtitle: 'Socios Institucionales y Afiliados Académicos',
        benefits: [
          'Integración de centros educativos, colegios, academias y firmas consultoras.',
          'Acceso preferencial a la plataforma educativa y certificaciones Lykke Veritas.',
          'Emisión respaldada de diplomas técnicos, equivalencias y verificación QR.',
        ],
      },
      d: {
        title: 'Member Clase D',
        subtitle: 'Socios Comerciales y Red de Distribución',
        benefits: [
          'Comercialización de cursos automatizados, firmas electrónicas y servicios digitales.',
          'Acompañamiento comercial para abrir cartera en tu ciudad o país.',
          'Acceso a divisiones complementarias y soporte administrativo dedicado.',
        ],
      },
      other: {
        title: 'Otras Membresías',
        subtitle: 'Alianzas Especiales, Convenios y Representaciones',
        benefits: [
          'Acuerdos hechos a la medida para organizaciones, cámaras empresariales y proyectos nuevos.',
          'Evaluación directa por Presidencia y Administración según alcance y país.',
          'Oportunidad de colaboración social, técnica o comercial sin fronteras.',
        ],
      },
    },
  },
  en: {
    kicker: 'Corporate Membership Program',
    title: 'Become a Member · Lykke Global Group Partners',
    intro:
      'Join our international network under the membership tier that best fits your goals. Contact Presidency and Administration directly to receive current terms and benefits.',
    presLabel: 'Presidency',
    adminLabel: 'Administration',
    channelsHeading: 'Official partner support channels',
    doneTitlePrefix: 'Application for',
    doneTitleSuffix: 'ready',
    doneBody:
      'Choose an official email below to dispatch your pre-filled application with automatic copy to the other office.',
    sendTo: 'Send to',
    sendAnother: 'Submit another application',
    formHeading: 'Application Form',
    directedTo: 'Officially routed to',
    andWord: 'and',
    classLabel: 'Member Class',
    nameLabel: 'Full name / Company *',
    emailLabel: 'Reply email address *',
    phoneLabel: 'Phone *',
    waLabel: 'WhatsApp *',
    addrLabel: 'Full address (city, country, street) *',
    msgLabel: 'Message or participation proposal *',
    msgPlaceholder: 'Tell us about your profile, country, and how you would like to join as a partner...',
    submitBtn: 'Submit Membership Application',
    err: 'Please complete name, valid email, phone or WhatsApp, address, and message.',
    classes: {
      b: {
        title: 'Member Class B',
        subtitle: 'Strategic Partners & Executive Participation',
        benefits: [
          'Direct Presidency support and access to priority corporate initiatives.',
          'Participation in international education, certification, and expansion alliances.',
          'Institutional backing from Lykke Global Group and preferred licensing terms.',
        ],
      },
      c: {
        title: 'Member Class C',
        subtitle: 'Institutional Partners & Academic Affiliates',
        benefits: [
          'Onboarding for schools, training centers, academies, and consulting firms.',
          'Preferred access to the learning platform and Lykke Veritas certifications.',
          'Backed issuance of technical diplomas, equivalencies, and QR verification.',
        ],
      },
      d: {
        title: 'Member Class D',
        subtitle: 'Commercial Partners & Distribution Network',
        benefits: [
          'Distribution of automated courses, electronic signatures, and digital services.',
          'Commercial guidance to build your client portfolio locally or nationally.',
          'Access to complementary divisions and dedicated administrative support.',
        ],
      },
      other: {
        title: 'Other Memberships',
        subtitle: 'Special Alliances, Agreements & Representation',
        benefits: [
          'Tailored agreements for organizations, chambers of commerce, and new ventures.',
          'Direct review by Presidency and Administration by scope and country.',
          'Opportunities for borderless social, technical, or commercial collaboration.',
        ],
      },
    },
  },
  fr: {
    kicker: 'Programme Corporate d’Adhésion',
    title: 'Devenir Membre · Partenaires Lykke Global Group',
    intro:
      'Rejoignez notre réseau international selon la catégorie la mieux adaptée à vos objectifs. Contactez directement la Présidence et l’Administration pour connaître les conditions en vigueur.',
    presLabel: 'Présidence',
    adminLabel: 'Administration',
    channelsHeading: 'Canaux officiels dédiés aux partenaires',
    doneTitlePrefix: 'Demande',
    doneTitleSuffix: 'prête',
    doneBody:
      'Choisissez l’e-mail officiel ci-dessous pour envoyer votre demande préremplie avec copie automatique à l’autre adresse.',
    sendTo: 'Envoyer à',
    sendAnother: 'Envoyer une autre demande',
    formHeading: 'Formulaire d’Adhésion',
    directedTo: 'Officiellement adressé à',
    andWord: 'et',
    classLabel: 'Classe de Membre',
    nameLabel: 'Nom complet / Entreprise *',
    emailLabel: 'E-mail de réponse *',
    phoneLabel: 'Téléphone *',
    waLabel: 'WhatsApp *',
    addrLabel: 'Adresse complète (ville, pays, rue) *',
    msgLabel: 'Message ou proposition de participation *',
    msgPlaceholder: 'Présentez votre profil, votre pays et la manière dont vous souhaitez devenir partenaire...',
    submitBtn: 'Envoyer la Demande d’Adhésion',
    err: 'Veuillez remplir le nom, un e-mail valide, le téléphone ou WhatsApp, l’adresse et le message.',
    classes: {
      b: {
        title: 'Membre Classe B',
        subtitle: 'Partenaires Stratégiques et Participation Exécutive',
        benefits: [
          'Accompagnement direct de la Présidence et accès prioritaire aux projets.',
          'Participation aux alliances internationales de formation et certification.',
          'Soutien institutionnel de Lykke Global Group et conditions préférentielles.',
        ],
      },
      c: {
        title: 'Membre Classe C',
        subtitle: 'Partenaires Institutionnels et Affiliés Académiques',
        benefits: [
          'Intégration d’écoles, centres de formation, académies et cabinets conseil.',
          'Accès privilégié à la plateforme éducative et aux certifications Lykke Veritas.',
          'Émission sécurisée de diplômes techniques, équivalences et vérification QR.',
        ],
      },
      d: {
        title: 'Membre Classe D',
        subtitle: 'Partenaires Commerciaux et Réseau de Distribution',
        benefits: [
          'Commercialisation des cours automatisés, signatures électroniques et services digitaux.',
          'Accompagnement commercial pour développer votre portefeuille local.',
          'Accès aux divisions complémentaires et support administratif dédié.',
        ],
      },
      other: {
        title: 'Autres Adhésions',
        subtitle: 'Alliances Spéciales, Accords et Représentations',
        benefits: [
          'Accords sur mesure pour organisations, chambres de commerce et nouveaux projets.',
          'Évaluation directe par la Présidence et l’Administration selon votre pays.',
          'Opportunités de collaboration sociale, technique ou commerciale sans frontières.',
        ],
      },
    },
  },
  it: {
    kicker: 'Programma Aziendale di Membership',
    title: 'Diventa Member · Soci Lykke Global Group',
    intro:
      'Entra nella nostra rete internazionale scegliendo la modalità più adatta ai tuoi obiettivi. Contatta direttamente Presidenza e Amministrazione per conoscere condizioni e vantaggi attuali.',
    presLabel: 'Presidenza',
    adminLabel: 'Amministrazione',
    channelsHeading: 'Canali ufficiali di assistenza soci',
    doneTitlePrefix: 'Richiesta',
    doneTitleSuffix: 'pronta',
    doneBody:
      'Scegli l’email ufficiale qui sotto per inviare la richiesta precompilata con copia automatica all’altro indirizzo.',
    sendTo: 'Invia a',
    sendAnother: 'Invia un’altra richiesta',
    formHeading: 'Modulo di Candidatura',
    directedTo: 'Indirizzato ufficialmente a',
    andWord: 'e',
    classLabel: 'Classe Member',
    nameLabel: 'Nome completo / Azienda *',
    emailLabel: 'Email di risposta *',
    phoneLabel: 'Telefono *',
    waLabel: 'WhatsApp *',
    addrLabel: 'Indirizzo completo (città, paese, via) *',
    msgLabel: 'Messaggio o proposta di partecipazione *',
    msgPlaceholder: 'Raccontaci il tuo profilo, il tuo paese e come desideri collaborare come socio...',
    submitBtn: 'Invia Richiesta di Membership',
    err: 'Compila nome, email valida, telefono o WhatsApp, indirizzo e messaggio.',
    classes: {
      b: {
        title: 'Member Classe B',
        subtitle: 'Soci Strategici e Partecipazione Esecutiva',
        benefits: [
          'Supporto diretto della Presidenza e accesso prioritario alle iniziative aziendali.',
          'Partecipazione ad alleanze internazionali di formazione e certificazione.',
          'Garanzia istituzionale di Lykke Global Group e condizioni agevolate sulle licenze.',
        ],
      },
      c: {
        title: 'Member Classe C',
        subtitle: 'Soci Istituzionali e Affiliati Accademici',
        benefits: [
          'Integrazione di centri formativi, scuole, accademie e società di consulenza.',
          'Accesso agevolato alla piattaforma educativa e alle certificazioni Lykke Veritas.',
          'Rilascio garantito di diplomi tecnici, equivalenze e verifica QR.',
        ],
      },
      d: {
        title: 'Member Classe D',
        subtitle: 'Soci Commerciali e Rete di Distribuzione',
        benefits: [
          'Commercializzazione di corsi automatizzati, firme elettroniche e servizi digitali.',
          'Supporto commerciale per sviluppare il tuo portafoglio clienti locale.',
          'Accesso alle divisioni complementari e assistenza amministrativa dedicata.',
        ],
      },
      other: {
        title: 'Altre Iscrizioni',
        subtitle: 'Alleanze Speciali, Convenzioni e Rappresentanze',
        benefits: [
          'Accordi su misura per organizzazioni, camere di commercio e nuovi progetti.',
          'Valutazione diretta di Presidenza e Amministrazione in base a paese e portata.',
          'Opportunità di collaborazione sociale, tecnica o commerciale senza confini.',
        ],
      },
    },
  },
};

export function MembersView({ lang, initialClass, onChangeClass }: MembersViewProps) {
  const c = COPY[lang];
  const classOrder: MemberClass[] = ['b', 'c', 'd', 'other'];
  const [selectedClass, setSelectedClass] = useState<MemberClass>(initialClass);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    memberClass: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    setSelectedClass(initialClass);
  }, [initialClass]);

  const current = c.classes[selectedClass];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      (!phone.trim() && !whatsapp.trim()) ||
      !address.trim() ||
      !message.trim()
    ) {
      setError(c.err);
      return;
    }

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      address: address.trim(),
      memberClass: current.title,
      message: message.trim(),
    };

    try {
      const prev = JSON.parse(window.localStorage.getItem('lykke_members_requests_v1') || '[]');
      window.localStorage.setItem(
        'lykke_members_requests_v1',
        JSON.stringify([{ id: `mem-${Date.now()}`, ...payload, submittedAt: new Date().toISOString().slice(0, 10) }, ...prev])
      );
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedData(payload);
    setError('');
    setFullName('');
    setEmail('');
    setPhone('');
    setWhatsapp('');
    setAddress('');
    setMessage('');
  };

  const buildMailto = (to: string, cc: string, data: NonNullable<typeof submittedData>) => {
    const subject = encodeURIComponent(`[Lykke Member · ${data.memberClass}] ${data.fullName}`);
    const body = encodeURIComponent(
      `Lykke Global Group — Membership Application\n\n` +
        `${c.classLabel}: ${data.memberClass}\n` +
        `${c.nameLabel.replace(' *', '')}: ${data.fullName}\n` +
        `${c.emailLabel.replace(' *', '')}: ${data.email}\n` +
        `${c.phoneLabel.replace(' *', '')}: ${data.phone || 'N/A'}\n` +
        `WhatsApp: ${data.whatsapp || 'N/A'}\n` +
        `${c.addrLabel.replace(' *', '')}: ${data.address}\n\n` +
        `${c.msgLabel.replace(' *', '')}:\n${data.message}\n`
    );
    return `mailto:${to}?cc=${cc}&subject=${subject}&body=${body}`;
  };

  return (
    <section className="blue-cobalt-section px-5 py-8 lg:px-8">
      <div className="border-b border-sky-200/20 pb-5">
        <div className="flex items-center gap-2.5">
          <SunCrossMark size={24} />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
            {c.kicker}
          </p>
        </div>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-white sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-100/85">{c.intro}</p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <a
            href={`mailto:${PRESIDENT_EMAIL}`}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#E0A324]/50 bg-[#082447] px-3 py-1.5 font-mono text-[#E0A324] hover:bg-[#E0A324] hover:text-[#071B33]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>
              {c.presLabel}: {PRESIDENT_EMAIL}
            </span>
          </a>
          <a
            href={`mailto:${ADMIN_EMAIL}`}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#56C2D1]/50 bg-[#082447] px-3 py-1.5 font-mono text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>
              {c.adminLabel}: {ADMIN_EMAIL}
            </span>
          </a>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {classOrder.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSelectedClass(id);
                onChangeClass(id);
                setSubmittedData(null);
              }}
              className={`rounded-sm border px-4 py-2 text-xs font-semibold transition-colors ${
                selectedClass === id
                  ? 'border-[#E0A324] bg-[#E0A324] text-[#071B33]'
                  : 'border-sky-200/25 bg-[#082447]/80 text-sky-100 hover:border-[#56C2D1]'
              }`}
            >
              {c.classes[id].title}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <article className="rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#56C2D1]">
              <Users className="h-4 w-4 text-[#E0A324]" />
              <span>{current.subtitle}</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-white">{current.title}</h2>
            <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-sky-100/90">
              {current.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E0A324]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-sm border border-sky-200/15 bg-[#071F3D] p-3.5 text-[11px] text-sky-200/85">
              <p className="flex items-center gap-1.5 font-semibold text-white">
                <Award className="h-3.5 w-3.5 text-[#56C2D1]" />
                <span>{c.channelsHeading}</span>
              </p>
              <p className="mt-1 font-mono text-[#E0A324]">{PRESIDENT_EMAIL}</p>
              <p className="font-mono text-[#56C2D1]">{ADMIN_EMAIL}</p>
            </div>
          </article>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-sm border border-slate-200 bg-white p-6 text-[#0B1F3A] shadow-lg">
            {submittedData ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A]">
                  {c.doneTitlePrefix} {submittedData.memberClass} {c.doneTitleSuffix}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-xs text-slate-600">{c.doneBody}</p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildMailto(PRESIDENT_EMAIL, ADMIN_EMAIL, submittedData)}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    <span>
                      {c.sendTo} {PRESIDENT_EMAIL}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={buildMailto(ADMIN_EMAIL, PRESIDENT_EMAIL, submittedData)}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#0B4F7A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B7C8C]"
                  >
                    <span>
                      {c.sendTo} {ADMIN_EMAIL}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="mt-4 text-xs font-medium text-slate-500 underline hover:text-[#0B1F3A]"
                >
                  {c.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                    {c.formHeading} · {current.title}
                  </h3>
                  <p className="text-[11px] text-slate-600">
                    {c.directedTo}{' '}
                    <span className="font-mono font-semibold">{PRESIDENT_EMAIL}</span> {c.andWord}{' '}
                    <span className="font-mono font-semibold">{ADMIN_EMAIL}</span>
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {c.classLabel}
                  </label>
                  <select
                    value={selectedClass}
                    onChange={(e) => {
                      const val = e.target.value as MemberClass;
                      setSelectedClass(val);
                      onChangeClass(val);
                    }}
                    className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B7C8C] focus:outline-none"
                  >
                    {classOrder.map((id) => (
                      <option key={id} value={id}>
                        {c.classes[id].title} — {c.classes[id].subtitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {c.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {c.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {c.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 ..."
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      {c.waLabel}
                    </label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+1 / +502 ..."
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    {c.addrLabel}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    {c.msgLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={c.msgPlaceholder}
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                  />
                </div>

                {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}

                <button
                  type="submit"
                  className="w-full rounded-sm bg-[#E0A324] px-5 py-2.5 text-sm font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  {c.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
