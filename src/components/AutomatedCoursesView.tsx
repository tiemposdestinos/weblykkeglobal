import { Award, CheckCircle2, Clock, Handshake, ShieldAlert, ShoppingCart } from 'lucide-react';
import { PAID_AUTOMATED_COURSES, type PaidCourseItem } from '../data/lykkeCatalog';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';

interface AutomatedCoursesViewProps {
  initialSelectedId?: string;
  onBuyCourse: (course: PaidCourseItem) => void;
  onAlliance: (topic: string) => void;
}

export function AutomatedCoursesView({
  initialSelectedId,
  onBuyCourse,
  onAlliance,
}: AutomatedCoursesViewProps) {
  const ordered = initialSelectedId
    ? [
        ...PAID_AUTOMATED_COURSES.filter((c) => c.id === initialSelectedId),
        ...PAID_AUTOMATED_COURSES.filter((c) => c.id !== initialSelectedId),
      ]
    : PAID_AUTOMATED_COURSES;

  return (
    <section className="blue-cobalt-section py-8 lg:py-10">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-200/20 pb-6">
          <div>
            <p className="text-xs font-semibold text-[#E0A324]">
              Formación Automatizada de Alto Impacto · Costo desde $50 y $100 USD
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Cursos Automatizados Especializados
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">
              Todos nuestros programas automatizados son cursos certificados con acceso inmediato 24/7, evaluación en línea y opción a certificación internacional. Inversión desde <strong className="text-[#E0A324]">$50 USD</strong> en programas esenciales y <strong className="text-[#E0A324]">$100 USD</strong> en especializaciones técnicas como Seguridad Ocupacional.
            </p>
          </div>
          <div className="rounded-sm bg-white px-3 py-1.5 shadow-sm">
            <img src={OFFICIAL_LOGO_URL} alt="Lykke Global Group" className="h-9 w-auto object-contain" />
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {ordered.map((course) => {
            const isSelected = course.id === initialSelectedId;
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
                      {course.code} · {course.category}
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
                      {course.title}
                    </h2>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-sky-100/85">{course.summary}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-sky-200">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#E0A324]" />
                      {course.duration}
                    </span>
                    <span>· {course.modules} módulos</span>
                    <span>· Nivel {course.level}</span>
                  </div>

                  <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs text-sky-100/90">
                    {course.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => onBuyCourse(course)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#E0A324] px-3.5 py-2 text-xs font-semibold text-[#071B33] hover:bg-[#ebb642] whitespace-nowrap"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    <span>Comprar · ${course.priceUsd} USD</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAlliance(`Alianza empresarial para curso: ${course.title}`)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#56C2D1]/70 px-3 py-2 text-[11px] font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33] whitespace-nowrap"
                  >
                    <Handshake className="h-3.5 w-3.5" />
                    <span>Alianza</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
