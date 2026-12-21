import { useMemo, useState } from 'react';
import { Award, BookOpen, CheckCircle2, Circle, Clock, Printer, X } from 'lucide-react';
import { FREE_COURSES, type FreeCourse } from '../data/freeCourses';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';
import type { Lang } from '../types/lykke';

interface FreeCoursesSectionProps {
  lang: Lang;
  completedLessons: string[];
  onToggleLesson: (lessonId: string) => void;
  onRequestEquivalency: () => void;
}

const COPY = {
  es: {
    kicker: 'Academia Abierta · Acceso Gratuito',
    title: 'Cursos completos en línea sin costo',
    subtitle:
      'Programas prácticos adaptados bajo la identidad oficial de Lykke Global LLC. Estudia cada módulo en línea, registra tu avance y genera tu constancia de finalización.',
    all: 'Todos',
    business: 'Negocios',
    industry: 'Industria',
    trade: 'Comercio Exterior',
    technology: 'Tecnología',
    trades: 'Oficios',
    hours: 'horas',
    modules: 'módulos',
    freeLabel: 'Acceso gratuito',
    openCourse: 'Entrar al curso',
    continueCourse: 'Continuar curso',
    completedBadge: 'Completado',
    certHeading: 'Constancia de Finalización',
    certIssuedBy: 'Emitida por Lykke Global Professional Studio Training & Services Group LLC · New Mexico, EEUU',
    certHolderPrompt: 'Escribe tu nombre completo para generar tu constancia:',
    certHolderPlaceholder: 'Tu nombre completo',
    printCert: 'Imprimir constancia',
    markComplete: 'Marcar módulo como completado',
    completedStatus: 'Módulo completado',
    keyPoints: 'Puntos clave',
    exercise: 'Ejercicio práctico aplicado',
    upgradeNote: '¿Deseas respaldo internacional, evaluación formal o apostilla?',
    upgradeCta: 'Solicitar credencial formal',
    progress: 'Avance',
  },
  en: {
    kicker: 'Open Academy · Free Access',
    title: 'Complete free online courses',
    subtitle:
      'Practical programs branded under the official Lykke Global LLC identity. Complete every module online, track your progress, and generate your completion record.',
    all: 'All',
    business: 'Business',
    industry: 'Industry',
    trade: 'Foreign Trade',
    technology: 'Technology',
    trades: 'Trades',
    hours: 'hours',
    modules: 'modules',
    freeLabel: 'Free access',
    openCourse: 'Open course',
    continueCourse: 'Continue course',
    completedBadge: 'Completed',
    certHeading: 'Certificate of Completion',
    certIssuedBy: 'Issued by Lykke Global Professional Studio Training & Services Group LLC · New Mexico, USA',
    certHolderPrompt: 'Enter your full name to personalize your certificate:',
    certHolderPlaceholder: 'Your full name',
    printCert: 'Print certificate',
    markComplete: 'Mark module complete',
    completedStatus: 'Module completed',
    keyPoints: 'Key takeaways',
    exercise: 'Applied practical exercise',
    upgradeNote: 'Need formal international backing or apostille options?',
    upgradeCta: 'Request formal credential',
    progress: 'Progress',
  },
  fr: {
    kicker: 'Académie Ouverte · Accès Gratuit',
    title: 'Cours complets en ligne gratuits',
    subtitle:
      'Programmes pratiques adaptés sous l’identité officielle de Lykke Global LLC. Suivez chaque module et imprimez votre attestation de fin de parcours.',
    all: 'Tous',
    business: 'Affaires',
    industry: 'Industrie',
    trade: 'Commerce Extérieur',
    technology: 'Technologie',
    trades: 'Métiers',
    hours: 'heures',
    modules: 'modules',
    freeLabel: 'Accès gratuit',
    openCourse: 'Ouvrir le cours',
    continueCourse: 'Continuer le cours',
    completedBadge: 'Terminé',
    certHeading: 'Attestation de Réussite',
    certIssuedBy: 'Émise par Lykke Global Professional Studio Training & Services Group LLC · New Mexico, USA',
    certHolderPrompt: 'Indiquez votre nom complet :',
    certHolderPlaceholder: 'Votre nom complet',
    printCert: 'Imprimer l’attestation',
    markComplete: 'Marquer comme terminé',
    completedStatus: 'Module terminé',
    keyPoints: 'Points clés',
    exercise: 'Exercice pratique',
    upgradeNote: 'Besoin d’un appui international ou d’une apostille ?',
    upgradeCta: 'Demander une accréditation',
    progress: 'Progression',
  },
  it: {
    kicker: 'Accademia Aperta · Accesso Gratuito',
    title: 'Corsi completi online gratuiti',
    subtitle:
      'Programmi pratici adattati con il logo ufficiale di Lykke Global LLC. Completa ogni modulo online e stampa il tuo attestato di frequenza.',
    all: 'Tutti',
    business: 'Business',
    industry: 'Industria',
    trade: 'Commercio Estero',
    technology: 'Tecnologia',
    trades: 'Mestieri',
    hours: 'ore',
    modules: 'moduli',
    freeLabel: 'Accesso gratuito',
    openCourse: 'Apri il corso',
    continueCourse: 'Continua il corso',
    completedBadge: 'Completato',
    certHeading: 'Attestato di Completamento',
    certIssuedBy: 'Rilasciato da Lykke Global Professional Studio Training & Services Group LLC · New Mexico, USA',
    certHolderPrompt: 'Inserisci il tuo nome completo:',
    certHolderPlaceholder: 'Nome e cognome',
    printCert: 'Stampa attestato',
    markComplete: 'Segna modulo completato',
    completedStatus: 'Modulo completato',
    keyPoints: 'Punti chiave',
    exercise: 'Esercizio pratico',
    upgradeNote: 'Desideri riconoscimento internazionale o apostilla?',
    upgradeCta: 'Richiedi credenziale formale',
    progress: 'Progresso',
  },
};

export function FreeCoursesSection({
  lang,
  completedLessons,
  onToggleLesson,
  onRequestEquivalency,
}: FreeCoursesSectionProps) {
  const c = COPY[lang];
  const [filter, setFilter] = useState<'all' | FreeCourse['category']>('all');
  const [activeCourse, setActiveCourse] = useState<FreeCourse | null>(null);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [learnerName, setLearnerName] = useState('');

  const filtered = useMemo(
    () => (filter === 'all' ? FREE_COURSES : FREE_COURSES.filter((item) => item.category === filter)),
    [filter]
  );

  const openCourse = (course: FreeCourse) => {
    setActiveCourse(course);
    setActiveLessonIndex(0);
  };

  const getProgress = (course: FreeCourse) => {
    const done = course.lessons.filter((l) => completedLessons.includes(l.id)).length;
    return {
      done,
      total: course.lessons.length,
      pct: Math.round((done / course.lessons.length) * 100),
    };
  };

  const activeProgress = activeCourse ? getProgress(activeCourse) : null;
  const activeLesson = activeCourse ? activeCourse.lessons[activeLessonIndex] : null;

  return (
    <section id="free-courses" className="blue-azure-section border-t border-sky-200/15 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#E0A324]">{c.kicker}</p>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-white lg:text-[42px] leading-tight">
              {c.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-sky-100/90">{c.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-sm border border-sky-200/20 bg-[#0A294D]/80 p-1 shrink-0">
            {(
              [
                ['all', c.all],
                ['business', c.business],
                ['industry', c.industry],
                ['trade', c.trade],
                ['technology', c.technology],
                ['trades', c.trades],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === key
                    ? 'bg-[#E0A324] text-[#071B33]'
                    : 'text-sky-100 hover:bg-white/10 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => {
            const prog = getProgress(course);
            return (
              <article
                key={course.id}
                className="flex flex-col justify-between overflow-hidden rounded-sm border border-sky-200/25 bg-[#0A274A]/90 text-white transition-all duration-150 hover:border-[#E0A324]"
              >
                <div>
                  {/* Crisp white logo strip so the official Lykke Global Logo pops sharply */}
                  <div className="flex items-center justify-between gap-3 bg-white px-5 py-3">
                    <img
                      src={OFFICIAL_LOGO_URL}
                      alt="Lykke Global LLC"
                      className="h-8 w-auto object-contain"
                    />
                    <span className="font-mono text-[11px] font-semibold text-[#0B4F7A] tabular-nums">
                      {course.code}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-sky-200">
                      <span className="font-semibold text-[#56C2D1]">{c.freeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.level[lang]}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-semibold text-white leading-snug">
                      {course.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-sky-100/80">
                      {course.summary[lang]}
                    </p>

                    <div className="mt-5 flex items-center gap-4 text-xs text-sky-200 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#56C2D1]" />
                        {course.hours} {c.hours}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-[#56C2D1]" />
                        {course.lessons.length} {c.modules}
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="mb-1 flex items-center justify-between text-[11px] text-sky-200 tabular-nums">
                        <span>{c.progress}</span>
                        <span>{prog.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#56C2D1] to-[#E0A324] transition-all duration-300"
                          style={{ width: `${prog.pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 bg-[#08203D] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => openCourse(course)}
                    className="text-xs font-semibold text-[#E0A324] hover:text-white hover:underline underline-offset-4"
                  >
                    {prog.done > 0 ? c.continueCourse : c.openCourse}
                  </button>
                  {prog.pct === 100 ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#56C2D1]">
                      <Award className="h-3.5 w-3.5" />
                      {c.completedBadge}
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Course Player & Branded Certificate Modal */}
      {activeCourse && activeLesson && activeProgress ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeCourse.title[lang]}
        >
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-sm border border-[#D2E4F0] bg-white shadow-2xl">
            <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#D2E4F0] bg-gradient-to-r from-white to-[#EEF6FC] px-6 py-4">
              <div className="flex items-center gap-4 min-w-0">
                <img
                  src={OFFICIAL_LOGO_URL}
                  alt="Lykke Global LLC"
                  className="logo-blend hidden h-9 w-auto shrink-0 object-contain sm:block"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-[#0B7C8C] tabular-nums">
                    {activeCourse.code} · {activeProgress.done}/{activeProgress.total} {c.modules} ({activeProgress.pct}%)
                  </p>
                  <h3 className="truncate font-serif text-xl font-semibold text-[#0B1F3A]">
                    {activeCourse.title[lang]}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveCourse(null)}
                aria-label="Close"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#D2E4F0] bg-white text-slate-600 hover:text-[#0B1F3A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Lesson Sidebar */}
              <aside className="no-print border-b border-[#E4F0F8] bg-[#F5FAFE] p-4 lg:col-span-4 lg:border-b-0 lg:border-r">
                <div className="space-y-2">
                  {activeCourse.lessons.map((lesson, idx) => {
                    const isDone = completedLessons.includes(lesson.id);
                    const isSelected = idx === activeLessonIndex;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setActiveLessonIndex(idx)}
                        className={`flex w-full items-start gap-2.5 rounded-sm border p-3 text-left text-xs transition-colors ${
                          isSelected
                            ? 'border-[#0B7C8C] bg-white text-[#0B1F3A] shadow-xs'
                            : 'border-transparent hover:bg-white/70 text-slate-600'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7C8C]" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                        )}
                        <div>
                          <p className="font-semibold leading-snug">{lesson.title}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">{lesson.duration}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-sm border border-[#D2E4F0] bg-white p-4 text-xs">
                  <p className="text-slate-600">{c.upgradeNote}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCourse(null);
                      onRequestEquivalency();
                    }}
                    className="mt-2.5 w-full rounded-sm bg-[#0B1F3A] px-3 py-2 font-medium text-white hover:bg-[#0B4F7A]"
                  >
                    {c.upgradeCta}
                  </button>
                </div>
              </aside>

              {/* Active Lesson Content + Branded Certificate */}
              <div className="p-6 sm:p-8 lg:col-span-8">
                <div className="no-print">
                  <p className="font-mono text-xs text-[#C98A16] tabular-nums">{activeLesson.duration}</p>
                  <h4 className="mt-1 font-serif text-3xl font-semibold text-[#0B1F3A]">
                    {activeLesson.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{activeLesson.summary}</p>

                  <div className="mt-6">
                    <h5 className="text-xs font-semibold text-[#0B4F7A]">{c.keyPoints}</h5>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                      {activeLesson.keyPoints.map((pt) => (
                        <li key={pt} className="leading-relaxed">
                          — {pt}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 rounded-sm border border-[#D2E4F0] bg-[#EEF6FC] p-5">
                    <h5 className="text-xs font-semibold text-[#0B1F3A]">{c.exercise}</h5>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{activeLesson.exercise}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleLesson(activeLesson.id)}
                      className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium transition-colors ${
                        completedLessons.includes(activeLesson.id)
                          ? 'bg-[#0B7C8C] text-white'
                          : 'bg-[#0B4F7A] text-white hover:bg-[#083959]'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {completedLessons.includes(activeLesson.id) ? c.completedStatus : c.markComplete}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Printable Completion Certificate branded with official Lykke Global Logo */}
                <div className="mt-8 rounded-sm border-2 border-[#C98A16]/60 bg-gradient-to-br from-white via-[#F7FBFE] to-[#EAF4FB] p-6 sm:p-8 text-center">
                  <img
                    src={OFFICIAL_LOGO_URL}
                    alt="Lykke Global LLC Official Logo"
                    className="logo-blend mx-auto h-14 w-auto object-contain"
                  />
                  <p className="mt-4 text-xs font-semibold text-[#0B7C8C]">{c.certHeading}</p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A]">
                    {activeCourse.title[lang]}
                  </p>
                  <div className="no-print mx-auto mt-4 max-w-sm">
                    <label className="block text-[11px] text-slate-600 mb-1">{c.certHolderPrompt}</label>
                    <input
                      type="text"
                      value={learnerName}
                      onChange={(e) => setLearnerName(e.target.value)}
                      placeholder={c.certHolderPlaceholder}
                      className="w-full rounded-sm border border-[#D2E4F0] bg-white px-3 py-2 text-center text-sm text-[#0B1F3A] focus:border-[#0B7C8C] focus:outline-none"
                    />
                  </div>
                  <p className="mt-4 font-serif text-3xl font-semibold text-[#0B4F7A]">
                    {learnerName.trim() || '—'}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-slate-500 tabular-nums">
                    {activeCourse.code} · {activeCourse.hours} {c.hours} · {activeProgress.pct}%
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500">{c.certIssuedBy}</p>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="no-print mt-5 inline-flex items-center gap-1.5 rounded-sm border border-[#0B4F7A] bg-white px-4 py-2 text-xs font-medium text-[#0B4F7A] hover:bg-[#0B4F7A] hover:text-white transition-colors"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>{c.printCert}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
