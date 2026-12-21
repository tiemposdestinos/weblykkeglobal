import { useEffect, useState } from 'react';
import { Award, Check, ExternalLink, Mail, ShieldCheck, Users } from 'lucide-react';
import { SunCrossMark } from './SunCrossMark';

export type MemberClass = 'b' | 'c' | 'd' | 'other';

export const PRESIDENT_EMAIL = 'president@lykkeglobalgroup.com';
export const ADMIN_EMAIL = 'admin@lykkeglobalgroup.com';

interface MembersViewProps {
  initialClass: MemberClass;
  onChangeClass: (cls: MemberClass) => void;
}

const MEMBER_CLASSES: Array<{
  id: MemberClass;
  title: string;
  subtitle: string;
  benefits: string[];
}> = [
  {
    id: 'b',
    title: 'Member Clase B',
    subtitle: 'Socios Estratégicos y Participación Ejecutiva',
    benefits: [
      'Acompañamiento directo de Presidencia y acceso a iniciativas corporativas prioritarias.',
      'Participación en alianzas internacionales de formación, certificación y expansión.',
      'Respaldo institucional de Lykke Global Group y condiciones preferenciales en licencias.',
    ],
  },
  {
    id: 'c',
    title: 'Member Clase C',
    subtitle: 'Socios Institucionales y Afiliados Académicos',
    benefits: [
      'Integración de centros educativos, colegios, academias y firmas consultoras.',
      'Acceso preferencial a la plataforma educativa y certificaciones Lykke Veritas.',
      'Emisión respaldada de diplomas técnicos, equivalencias y verificación QR.',
    ],
  },
  {
    id: 'd',
    title: 'Member Clase D',
    subtitle: 'Socios Comerciales y Red de Distribución',
    benefits: [
      'Comercialización de cursos automatizados, firmas electrónicas y servicios digitales.',
      'Acompañamiento comercial para abrir cartera en tu ciudad o país.',
      'Acceso a divisiones complementarias y soporte administrativo dedicado.',
    ],
  },
  {
    id: 'other',
    title: 'Otras Membresías',
    subtitle: 'Alianzas Especiales, Convenios y Representaciones',
    benefits: [
      'Acuerdos hechos a la medida para organizaciones, cámaras empresariales y proyectos nuevos.',
      'Evaluación directa por Presidencia y Administración según alcance y país.',
      'Oportunidad de colaboración social, técnica o comercial sin fronteras.',
    ],
  },
];

export function MembersView({ initialClass, onChangeClass }: MembersViewProps) {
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

  const current = MEMBER_CLASSES.find((m) => m.id === selectedClass) || MEMBER_CLASSES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      (!phone.trim() && !whatsapp.trim()) ||
      !address.trim() ||
      !message.trim()
    ) {
      setError('Por favor completa nombre, correo válido, teléfono o WhatsApp, dirección y mensaje.');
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
    const subject = encodeURIComponent(`[Ser Member · ${data.memberClass}] ${data.fullName}`);
    const body = encodeURIComponent(
      `Solicitud de Membresía — Lykke Global Group\n\n` +
        `Categoría solicitada: ${data.memberClass}\n` +
        `Nombre / Empresa: ${data.fullName}\n` +
        `Correo de respuesta: ${data.email}\n` +
        `Teléfono: ${data.phone || 'N/A'}\n` +
        `WhatsApp: ${data.whatsapp || 'N/A'}\n` +
        `Dirección: ${data.address}\n\n` +
        `Mensaje:\n${data.message}\n`
    );
    return `mailto:${to}?cc=${cc}&subject=${subject}&body=${body}`;
  };

  return (
    <section className="blue-cobalt-section px-5 py-8 lg:px-8">
      <div className="border-b border-sky-200/20 pb-5">
        <div className="flex items-center gap-2.5">
          <SunCrossMark size={24} />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
            Programa Corporativo de Membresías
          </p>
        </div>
        <h1 className="mt-1.5 font-serif text-3xl font-semibold text-white sm:text-4xl">
          Ser Member · Socios de Lykke Global Group
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-100/85">
          Forma parte de nuestra red internacional según la modalidad que mejor se adapte a tus objetivos. Comunícate directamente con Presidencia y Administración para recibir las condiciones y beneficios vigentes.
        </p>

        {/* Official Emails Banner */}
        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <a
            href={`mailto:${PRESIDENT_EMAIL}`}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#E0A324]/50 bg-[#082447] px-3 py-1.5 font-mono text-[#E0A324] hover:bg-[#E0A324] hover:text-[#071B33]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Presidencia: {PRESIDENT_EMAIL}</span>
          </a>
          <a
            href={`mailto:${ADMIN_EMAIL}`}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#56C2D1]/50 bg-[#082447] px-3 py-1.5 font-mono text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Administración: {ADMIN_EMAIL}</span>
          </a>
        </div>

        {/* Member Class Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {MEMBER_CLASSES.map((mc) => (
            <button
              key={mc.id}
              type="button"
              onClick={() => {
                setSelectedClass(mc.id);
                onChangeClass(mc.id);
                setSubmittedData(null);
              }}
              className={`rounded-sm border px-4 py-2 text-xs font-semibold transition-colors ${
                selectedClass === mc.id
                  ? 'border-[#E0A324] bg-[#E0A324] text-[#071B33]'
                  : 'border-sky-200/25 bg-[#082447]/80 text-sky-100 hover:border-[#56C2D1]'
              }`}
            >
              {mc.title}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Selected Class Info */}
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
                <span>Canales oficiales de atención a socios</span>
              </p>
              <p className="mt-1 font-mono text-[#E0A324]">{PRESIDENT_EMAIL}</p>
              <p className="font-mono text-[#56C2D1]">{ADMIN_EMAIL}</p>
            </div>
          </article>
        </div>

        {/* Inline Application Form */}
        <div className="lg:col-span-7">
          <div className="rounded-sm border border-slate-200 bg-white p-6 text-[#0B1F3A] shadow-lg">
            {submittedData ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A]">
                  Solicitud de {submittedData.memberClass} lista
                </h3>
                <p className="mx-auto mt-2 max-w-md text-xs text-slate-600">
                  Elige el correo oficial para enviar tu solicitud prellenada con copia automática a la otra dirección.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildMailto(PRESIDENT_EMAIL, ADMIN_EMAIL, submittedData)}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    <span>Enviar a {PRESIDENT_EMAIL}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={buildMailto(ADMIN_EMAIL, PRESIDENT_EMAIL, submittedData)}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#0B4F7A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B7C8C]"
                  >
                    <span>Enviar a {ADMIN_EMAIL}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="mt-4 text-xs font-medium text-slate-500 underline hover:text-[#0B1F3A]"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                    Formulario de Solicitud · {current.title}
                  </h3>
                  <p className="text-[11px] text-slate-600">
                    Dirigido oficialmente a <span className="font-mono font-semibold">{PRESIDENT_EMAIL}</span> y <span className="font-mono font-semibold">{ADMIN_EMAIL}</span>
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">Clase de Member</label>
                  <select
                    value={selectedClass}
                    onChange={(e) => {
                      const val = e.target.value as MemberClass;
                      setSelectedClass(val);
                      onChangeClass(val);
                    }}
                    className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-[#0B1F3A] focus:border-[#0B7C8C] focus:outline-none"
                  >
                    {MEMBER_CLASSES.map((mc) => (
                      <option key={mc.id} value={mc.id}>
                        {mc.title} — {mc.subtitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Nombre completo / Empresa *</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Correo electrónico (respuesta) *</label>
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
                    <label className="mb-1 block text-xs font-medium text-slate-700">Teléfono *</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 ..."
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">WhatsApp *</label>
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
                  <label className="mb-1 block text-xs font-medium text-slate-700">Dirección completa (ciudad, país y dirección) *</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Mensaje o propuesta de participación *</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Cuéntanos tu perfil, país y cómo deseas integrarte como socio..."
                    className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                  />
                </div>

                {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}

                <button
                  type="submit"
                  className="w-full rounded-sm bg-[#E0A324] px-5 py-2.5 text-sm font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  Enviar Solicitud de Membresía
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
