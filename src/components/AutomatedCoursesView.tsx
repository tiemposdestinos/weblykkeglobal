import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Globe2,
  Handshake,
  ShieldAlert,
  ShoppingCart,
  X,
} from 'lucide-react';
import {
  LOCALIZED_COURSES,
  PORTAL_TEXT,
  type LocalizedCourse,
} from '../data/localizedCatalog';
import { COURSE_SYLLABUS_PART1, type LocalizedLesson } from '../data/courseSyllabus';
import { COURSE_SYLLABUS_PART2 } from '../data/courseSyllabusPart2';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';
import type { Lang } from '../types/lykke';

interface AutomatedCoursesViewProps {
  lang: Lang;
  initialSelectedId?: string;
  onBuyCourse: (course: LocalizedCourse) => void;
  onAlliance: (topic: string) => void;
}

const ALL_SYLLABUS: Record<string, LocalizedLesson[]> = {
  ...COURSE_SYLLABUS_PART1,
  ...COURSE_SYLLABUS_PART2,
};

const LANG_OPTIONS: { code: Lang; label: string; name: string }[] = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'it', label: 'IT', name: 'Italiano' },
];

const MODAL_COPY: Record<
  Lang,
  {
    viewContent: string;
    contentLang: string;
    moduleWord: string;
    modulesPlural: string;
    keyPoints: string;
    exercise: string;
    close: string;
    buyNow: string;
    paidBadge: string;
    syllabusSubtitle: string;
  }
> = {
  es: {
    viewContent: 'Ver contenido',
    contentLang: 'Idioma del contenido',
    moduleWord: 'Módulo',
    modulesPlural: 'módulos',
    keyPoints: 'Puntos clave',
    exercise: 'Actividad práctica',
    close: 'Cerrar',
    buyNow: 'Adquirir curso',
    paidBadge: 'Curso automatizado de pago',
    syllabusSubtitle: 'Temario completo traducido. Cambia el idioma cuando lo desees.',
  },
  en: {
    viewContent: 'View content',
    contentLang: 'Content language',
    moduleWord: 'Module',
    modulesPlural: 'modules',
    keyPoints: 'Key points',
    exercise: 'Applied exercise',
    close: 'Close',
    buyNow: 'Purchase course',
    paidBadge: 'Paid automated course',
    syllabusSubtitle: 'Complete translated syllabus. Switch languages at any time.',
  },
  fr: {
    viewContent: 'Voir le contenu',
    contentLang: 'Langue du contenu',
    moduleWord: 'Module',
    modulesPlural: 'modules',
    keyPoints: 'Points clés',
    exercise: 'Exercice pratique',
    close: 'Fermer',
    buyNow: 'Acheter le cours',
    paidBadge: 'Cours automatisé payant',
    syllabusSubtitle: 'Programme complet traduit. Changez de langue à tout moment.',
  },
  it: {
    viewContent: 'Vedi contenuto',
    contentLang: 'Lingua del contenuto',
    moduleWord: 'Modulo',
    modulesPlural: 'moduli',
    keyPoints: 'Punti chiave',
    exercise: 'Esercitazione pratica',
    close: 'Chiudi',
    buyNow: 'Acquista corso',
    paidBadge: 'Corso automatizzato a pagamento',
    syllabusSubtitle: 'Programma completo tradotto. Cambia lingua quando vuoi.',
  },
};

export function AutomatedCoursesView({
  lang,
  initialSelectedId,
  onBuyCourse,
  onAlliance,
}: AutomatedCoursesViewProps) {
  const tx = PORTAL_TEXT[lang];
  const [activeCourse, setActiveCourse] = useState<LocalizedCourse | null>(null);
  const [contentLang, setContentLang] = useState<Lang>(lang);

  useEffect(() => {
    setContentLang(lang);
  }, [lang]);

  useEffect(() => {
    if (!activeCourse) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCourse(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCourse]);

  const ordered = initialSelectedId
    ? [
        ...LOCALIZED_COURSES.filter((c) => c.id === initialSelectedId),
        ...LOCALIZED_COURSES.filter((c) => c.id !== initialSelectedId),
      ]
    : LOCALIZED_COURSES;

  const alliancePrefix: Record<Lang, string> = {
    es: 'Alianza empresarial para curso',
    en: 'Business alliance for course',
    fr: 'Alliance commerciale pour le cours',
    it: 'Alleanza commerciale per il corso',
  };

  const openSyllabus = (course: LocalizedCourse) => {
    setContentLang(lang);
    setActiveCourse(course);
  };

  const cardMc = MODAL_COPY[lang];
  const modalMc = MODAL_COPY[contentLang];
  const activeLessons = activeCourse ? ALL_SYLLABUS[activeCourse.id] ?? [] : [];

  return (
    <section className="blue-cobalt-section py-8 lg:py-10">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-200/20 pb-6">
          <div>
            <p className="text-xs font-semibold text-[#E0A324]">{tx.coursesKicker}</p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white sm:text-4xl">
              {tx.coursesTitle}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">
              {tx.coursesIntroPrefix}{' '}
              <strong className="text-[#E0A324]">$50 USD</strong> {tx.coursesIntroMid}{' '}
              <strong className="text-[#E0A324]">$100 USD</strong> {tx.coursesIntroEnd}
            </p>
          </div>
          <div className="rounded-sm bg-white px-3 py-1.5 shadow-sm">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Lykke Global Group"
              className="h-9 w-auto object-contain"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {ordered.map((course) => {
            const isSelected = course.id === initialSelectedId;
            const lessonsCount = ALL_SYLLABUS[course.id]?.length ?? course.modules;
            return (
              <article
                key={course.id}
                className={`flex flex-col justify-between rounded-sm border p-5 transition-colors ${
                  isSelected || course.highlight
                    ? 'border-[#E0A324] bg-[#082447]/95'
                    : 'border-sky-200/20 bg-[#082447]/80 hover:border-[#56C2D1]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#56C2D1]">
                      {course.code} · {course.category[lang]}
                    </span>
                    <span className="rounded-sm bg-[#E0A324] px-2.5 py-0.5 font-mono text-xs font-bold text-[#071B33] tabular-nums">
                      ${course.priceUsd} USD
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-start gap-2">
                    {course.id === 'occupational-safety' ? (
                      <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-[#E0A324]" />
                    ) : (
                      <Award className="mt-1 h-5 w-5 shrink-0 text-[#56C2D1]" />
                    )}
                    <h2 className="font-serif text-xl font-semibold text-white leading-snug">
                      {course.title[lang]}
                    </h2>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-sky-100/85">
                    {course.summary[lang]}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-sky-200">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#E0A324]" />
                      {course.duration[lang]}
                    </span>
                    <span>
                      · {lessonsCount} {tx.modulesWord}
                    </span>
                    <span>
                      · {tx.levelWord} {course.level[lang]}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs text-sky-100/90">
                    {course.outcomes[lang].map((o) => (
                      <li key={o} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 space-y-2 pt-2">
                  <button
                    type="button"
                    onClick={() => openSyllabus(course)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-sky-200/35 bg-[#0B2D57] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E0A324] hover:text-[#E0A324]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#E0A324]" />
                    <span>
                      {cardMc.viewContent} ({lessonsCount} {cardMc.modulesPlural})
                    </span>
                    <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-[#56C2D1]">
                      <Globe2 className="h-3 w-3" />
                      ES/EN/FR/IT
                    </span>
                  </button>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onBuyCourse(course)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#E0A324] px-3.5 py-2 text-xs font-semibold text-[#071B33] hover:bg-[#ebb642] whitespace-nowrap"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>
                        {tx.buyLabel} · ${course.priceUsd} USD
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onAlliance(`${alliancePrefix[lang]}: ${course.title[lang]}`)
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#56C2D1]/70 px-3 py-2 text-[11px] font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33] whitespace-nowrap"
                    >
                      <Handshake className="h-3.5 w-3.5" />
                      <span>{tx.allianceShort}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041022]/85 p-3 sm:p-6"
          onClick={() => setActiveCourse(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-syllabus-title"
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-[#E0A324]/70 bg-[#082447] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="border-b border-sky-200/20 bg-[#071B33] px-5 py-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#56C2D1]">
                    {activeCourse.code} · {modalMc.paidBadge} · ${activeCourse.priceUsd} USD
                  </p>
                  <h2
                    id="course-syllabus-title"
                    className="mt-1 font-serif text-xl font-semibold text-white sm:text-2xl"
                  >
                    {activeCourse.title[contentLang]}
                  </h2>
                  <p className="mt-1 text-xs text-sky-200/85">
                    {modalMc.syllabusSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCourse(null)}
                  className="rounded-sm border border-white/20 p-1.5 text-sky-100 hover:border-[#E0A324] hover:text-[#E0A324]"
                  aria-label={modalMc.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="inline-flex items-center gap-2 text-xs text-sky-200">
                  <Globe2 className="h-4 w-4 text-[#E0A324]" />
                  <span>{modalMc.contentLang}:</span>
                </div>
                <div className="inline-flex flex-wrap gap-1.5" role="group" aria-label={modalMc.contentLang}>
                  {LANG_OPTIONS.map((opt) => {
                    const selected = contentLang === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => setContentLang(opt.code)}
                        className={`rounded-sm border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          selected
                            ? 'border-[#E0A324] bg-[#E0A324] text-[#071B33]'
                            : 'border-sky-200/25 bg-[#082447] text-sky-100 hover:border-[#56C2D1] hover:text-[#56C2D1]'
                        }`}
                        title={opt.name}
                      >
                        {opt.label} · {opt.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Body: Module-by-module content */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
              <div className="rounded-sm border border-sky-200/20 bg-[#0B2D57]/70 p-3.5 text-xs leading-relaxed text-sky-100/90">
                {activeCourse.summary[contentLang]}
              </div>

              {activeLessons.map((lesson) => (
                <article
                  key={lesson.number}
                  className="rounded-sm border border-sky-200/20 bg-[#071B33]/85 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#E0A324]">
                      {modalMc.moduleWord} {lesson.number}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#56C2D1]">
                      <Clock className="h-3 w-3" />
                      {lesson.duration}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-white leading-snug">
                    {lesson.title[contentLang]}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                    {lesson.summary[contentLang]}
                  </p>

                  <div className="mt-3 grid gap-3 border-t border-white/10 pt-3 sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#56C2D1]">
                        {modalMc.keyPoints}
                      </p>
                      <ul className="mt-1.5 space-y-1 text-xs text-sky-100/90">
                        {lesson.keyPoints[contentLang].map((pt) => (
                          <li key={pt} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-sm border border-[#E0A324]/30 bg-[#0B2D57]/60 p-2.5">
                      <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#E0A324]">
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        <span>{modalMc.exercise}</span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-sky-100/90">
                        {lesson.exercise[contentLang]}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sky-200/20 bg-[#071B33] px-5 py-3">
              <div className="text-xs text-sky-200">
                <strong className="text-white">{activeLessons.length}</strong>{' '}
                {modalMc.modulesPlural} · {activeCourse.duration[contentLang]} ·{' '}
                <strong className="text-[#E0A324]">${activeCourse.priceUsd} USD</strong>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCourse(null)}
                  className="rounded-sm border border-sky-200/30 px-3.5 py-2 text-xs font-semibold text-sky-100 hover:border-white hover:text-white"
                >
                  {modalMc.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const selected = activeCourse;
                    setActiveCourse(null);
                    onBuyCourse(selected);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2 text-xs font-semibold text-[#071B33] hover:bg-[#ebb642]"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  <span>
                    {modalMc.buyNow} · ${activeCourse.priceUsd} USD
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
