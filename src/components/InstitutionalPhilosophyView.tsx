import { Compass, Globe, HeartHandshake, Quote, ShieldCheck, Target } from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';
import { SunCrossMark } from './SunCrossMark';

export type PhilosophyTab = 'rector' | 'mission' | 'vision';

interface InstitutionalPhilosophyViewProps {
  activeTab: PhilosophyTab;
  onChangeTab: (tab: PhilosophyTab) => void;
  onOpenContact: (topic: string, actionType?: string) => void;
  onOpenEquivalency: () => void;
  onGoCourses: () => void;
}

export function InstitutionalPhilosophyView({
  activeTab,
  onChangeTab,
  onOpenContact,
  onOpenEquivalency,
  onGoCourses,
}: InstitutionalPhilosophyViewProps) {
  const tabs: Array<{ id: PhilosophyTab; label: string }> = [
    { id: 'rector', label: 'Mensaje del Rector y Fundador' },
    { id: 'mission', label: 'Misión' },
    { id: 'vision', label: 'Visión' },
  ];

  return (
    <section className="blue-hero-bg px-5 py-8 lg:px-8 lg:py-10">
      {/* Header + 3 Sub-Tabs */}
      <div className="border-b border-sky-200/20 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SunCrossMark size={26} className="shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
                Identidad Institucional · Lykke Global Group
              </p>
              <h1 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                {activeTab === 'rector'
                  ? 'Mensaje del Rector y Fundador'
                  : activeTab === 'mission'
                    ? 'Nuestra Misión'
                    : 'Nuestra Visión'}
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

        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Identidad institucional">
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

      {/* Sub-Tab 1: Mensaje del Rector y Fundador */}
      {activeTab === 'rector' ? (
        <div className="mt-7 rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-6 sm:p-9">
          <Quote className="h-8 w-8 text-[#E0A324]/80" />

          <blockquote className="mt-3 max-w-3xl font-serif text-xl italic leading-relaxed text-[#E0A324] sm:text-2xl">
            «Mi sueño como rector y fundador es que toda persona, sin importar su origen ni las barreras que haya enfrentado, tenga acceso a una nueva oportunidad de vida.»
          </blockquote>

          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-sky-100/90 sm:text-[15px]">
            <p className="editorial-dropcap">
              Nacimos con una convicción profunda: el talento humano no tiene fronteras. Demasiadas personas valiosas con años de esfuerzo, oficio y experiencia han quedado sin un documento que respalde formalmente lo que saben hacer. Nuestro propósito es abrir esa puerta real para que puedas obtener un <strong>certificado o diploma técnico con proyección internacional</strong>, capaz de respaldarte para desempeñarte y laborar en tu país o en cualquier parte del mundo.
            </p>
            <p>
              Creemos en <strong>romper fronteras</strong> con formación práctica, moderna y competitiva a nivel internacional, pero sin perder jamás la <strong>sensibilidad humana y la proyección social</strong>. Cada credencial que emitimos representa una familia que avanza, un profesional que recupera su confianza y un emprendedor que da el siguiente paso hacia el progreso económico y humano.
            </p>
            <p>
              Al mismo tiempo, queremos ser <strong>pioneros en brindarte respaldo institucional y protección legal dentro del sistema</strong>: desde la validación documental y certificación internacional, hasta la custodia de firmas electrónicas verificables y el acompañamiento comercial. No solo te entregamos un curso o un título; te acompañamos para que alcances tus sueños con seguridad, dignidad y respaldo real.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-6">
            <div>
              <p className="font-serif text-lg font-semibold text-white">Rector y Fundador</p>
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
                Explorar Cursos Automatizados
              </button>
              <button
                type="button"
                onClick={onOpenEquivalency}
                className="rounded-sm border border-[#56C2D1] px-4 py-2 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
              >
                Solicitar Equivalencia
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Sub-Tab 2: Misión */}
      {activeTab === 'mission' ? (
        <div className="mt-7 space-y-6">
          <div className="rounded-sm border border-[#56C2D1]/45 bg-[#082447]/95 p-6 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#56C2D1]">
              <Target className="h-4 w-4 text-[#E0A324]" />
              <span>Propósito Institucional</span>
            </div>
            <p className="mt-3 max-w-3xl font-serif text-2xl font-medium leading-relaxed text-white sm:text-[26px]">
              Democratizar el acceso a una formación técnica, empresarial y digital altamente competitiva a nivel internacional, otorgando certificados, diplomas y soluciones de respaldo legal y tecnológico que abran nuevas oportunidades de vida y empleo en cualquier país del mundo.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-100/85">
              Combinamos rigor operativo, innovación tecnológica, sensibilidad humana y vocación social para acompañar a estudiantes, trabajadores, instituciones y empresarios en su crecimiento real, siendo pioneros en proteger y respaldar el fruto de su esfuerzo dentro del entorno global.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <Globe className="h-5 w-5 text-[#E0A324]" />
              <h2 className="mt-2.5 font-serif text-xl font-semibold text-white">
                Competitividad sin fronteras
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                Programas prácticos, certificaciones de calidad y lenguas A1–C2 diseñadas para responder a exigencias laborales internacionales.
              </p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <ShieldCheck className="h-5 w-5 text-[#56C2D1]" />
              <h2 className="mt-2.5 font-serif text-xl font-semibold text-white">
                Respaldo y protección
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                Infraestructura verificable con códigos QR, firma electrónica y estructura corporativa organizada en Estados Unidos para proteger tus logros.
              </p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <HeartHandshake className="h-5 w-5 text-[#E0A324]" />
              <h2 className="mt-2.5 font-serif text-xl font-semibold text-white">
                Sensibilidad humana
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                Atención cercana, reconocimiento de experiencia previa y tarifas competitivas pensadas para generar impacto social positivo y real.
              </p>
            </article>
          </div>
        </div>
      ) : null}

      {/* Sub-Tab 3: Visión */}
      {activeTab === 'vision' ? (
        <div className="mt-7 space-y-6">
          <div className="rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-6 sm:p-9">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E0A324]">
              <Compass className="h-4 w-4 text-[#56C2D1]" />
              <span>Horizonte Estratégico Internacional</span>
            </div>
            <p className="mt-3 max-w-3xl font-serif text-2xl font-medium leading-relaxed text-white sm:text-[26px]">
              Ser un grupo internacional pionero y referente en educación técnica, certificación de calidad e idiomas, seguridad documental y servicios empresariales, reconocido por romper fronteras y transformar vidas con excelencia competitiva y profundo sentido social.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sky-100/85">
              Aspiramos a consolidar una red global de egresados, instituciones aliadas, franquicias y licencias operadoras que permita a millones de personas acceder a oportunidades dignas de trabajo, emprendimiento y crecimiento humano con respaldo sólido en cualquier rincón del planeta.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <p className="font-mono text-xs font-bold text-[#E0A324]">01 · PIONEROS</p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-white">
                Innovación al servicio del sueño
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                Liderar ecosistemas digitales que unan formación, verificación internacional y protección jurídica para personas y empresas.
              </p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <p className="font-mono text-xs font-bold text-[#56C2D1]">02 · ALCANCE GLOBAL</p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-white">
                Movilidad laboral real
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                Expandir certificaciones, alianzas y diplomas técnicos que abran puertas laborales en el país de origen y en el exterior.
              </p>
            </article>
            <article className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5">
              <p className="font-mono text-xs font-bold text-[#E0A324]">03 · IMPACTO SOCIAL</p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-white">
                Proyección humana sostenible
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                Construir prosperidad compartida impulsando la inclusión educativa, la empleabilidad y el fortalecimiento de comunidades enteras.
              </p>
            </article>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenContact('Unirme a la visión y proyectos de Lykke Global Group', 'Contáctanos')}
              className="rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
            >
              Contacta a Lykke Global
            </button>
            <button
              type="button"
              onClick={() => onOpenContact('Alianza estratégica con impacto social', 'Añade alianza comercial para tu negocio')}
              className="rounded-sm border border-[#56C2D1] px-5 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
            >
              Sumar una Alianza Social o Comercial
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
