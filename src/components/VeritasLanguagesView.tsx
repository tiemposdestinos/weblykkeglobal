import { useState } from 'react';
import { Award, CheckCircle2, GraduationCap, Handshake, Languages, Video } from 'lucide-react';
import { VERITAS_CEFR_LEVELS, type CefrLevelSpec } from '../data/lykkeCatalog';

interface VeritasLanguagesViewProps {
  onOrderExam: (topic: string, actionType: string) => void;
}

export function VeritasLanguagesView({ onOrderExam }: VeritasLanguagesViewProps) {
  const [selectedLevel, setSelectedLevel] = useState<CefrLevelSpec>(VERITAS_CEFR_LEVELS[3]); // B2 default
  const [modality, setModality] = useState<'auto' | 'teacher'>('auto');
  const [languageTrack, setLanguageTrack] = useState<'english' | 'multilang'>('english');

  const trackLabel =
    languageTrack === 'english'
      ? 'Certificado Veritas Inglés Sistem'
      : 'Evaluación Sistema Europeo (MCER) Multilingüe';

  const modalityLabel =
    modality === 'auto'
      ? 'Examen / Test Automatizado en línea'
      : `Con Docente Virtual (${selectedLevel.sessionsIncluded})`;

  return (
    <section className="blue-cobalt-section py-8 lg:py-10">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="border-b border-sky-200/20 pb-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E0A324]">
            <Languages className="h-4 w-4" />
            <span>Certificadora Internacional de Idiomas</span>
          </div>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Lykke Veritas Lengues Sistem
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/85">
            Evaluación y certificación oficial alineada al Marco Común Europeo de Referencia (A1, A2, B1, B2, C1, C2). Precios competitivos: <strong className="text-[#E0A324]">$150 USD (A1 – B1)</strong> y <strong className="text-[#E0A324]">$200 USD (B2 – C2)</strong>, con opción automatizada o con docente virtual en vivo.
          </p>
        </div>

        {/* Track + Modality Selection */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4">
            <p className="mb-2.5 text-xs font-semibold text-[#56C2D1]">1. Selecciona tu certificación</p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setLanguageTrack('english')}
                className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  languageTrack === 'english'
                    ? 'border-[#E0A324] bg-[#12427A] text-white'
                    : 'border-white/15 bg-transparent text-sky-100 hover:border-[#56C2D1]'
                }`}
              >
                Certificado Veritas Inglés Sistem (A1 – C2)
              </button>
              <button
                type="button"
                onClick={() => setLanguageTrack('multilang')}
                className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  languageTrack === 'multilang'
                    ? 'border-[#E0A324] bg-[#12427A] text-white'
                    : 'border-white/15 bg-transparent text-sky-100 hover:border-[#56C2D1]'
                }`}
              >
                Evaluación Sistema Europeo (Español, Francés, Italiano, Alemán, Portugués)
              </button>
            </div>
          </div>

          <div className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4">
            <p className="mb-2.5 text-xs font-semibold text-[#56C2D1]">2. Modalidad de examen</p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setModality('auto')}
                className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  modality === 'auto'
                    ? 'border-[#E0A324] bg-[#12427A] text-white'
                    : 'border-white/15 bg-transparent text-sky-100 hover:border-[#56C2D1]'
                }`}
              >
                Examen / Test Automatizado en línea (resultados ágiles)
              </button>
              <button
                type="button"
                onClick={() => setModality('teacher')}
                className={`flex items-center gap-2 rounded-sm border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  modality === 'teacher'
                    ? 'border-[#E0A324] bg-[#12427A] text-white'
                    : 'border-white/15 bg-transparent text-sky-100 hover:border-[#56C2D1]'
                }`}
              >
                <Video className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
                <span>Con Docente Virtual ({selectedLevel.sessionsIncluded})</span>
              </button>
            </div>
          </div>
        </div>

        {/* CEFR Level Buttons */}
        <div className="mt-6">
          <p className="mb-2.5 text-xs font-semibold text-[#E0A324]">
            3. Elige el nivel y consulta la guía técnica oficial Lykke Veritas
          </p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {VERITAS_CEFR_LEVELS.map((lvl) => {
              const active = lvl.level === selectedLevel.level;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`rounded-sm border p-3 text-center transition-colors ${
                    active
                      ? 'border-[#E0A324] bg-[#E0A324] text-[#071B33]'
                      : 'border-sky-200/25 bg-[#082447]/80 text-white hover:border-[#56C2D1]'
                  }`}
                >
                  <span className="block font-serif text-xl font-bold">{lvl.level}</span>
                  <span className={`font-mono text-[11px] font-semibold ${active ? 'text-[#071B33]' : 'text-[#E0A324]'}`}>
                    ${lvl.priceUsd} USD
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Level Technical Sheet */}
        <div className="mt-5 rounded-sm border border-[#E0A324]/50 bg-[#082447]/95 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-xs text-[#56C2D1]">{trackLabel}</span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-white">
                Nivel {selectedLevel.level} — {selectedLevel.name}
              </h2>
              <p className="mt-1 text-xs text-sky-200">
                Preparación recomendada: {selectedLevel.hoursPrep} · {modalityLabel}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-sky-200">Certificación competitiva</p>
              <p className="font-mono text-2xl font-bold text-[#E0A324] tabular-nums">
                ${selectedLevel.priceUsd} USD
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">Comprensión Auditiva (Listening)</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.listening}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">Comprensión Lectora (Reading)</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.reading}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">Expresión Oral (Speaking)</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.speaking}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">Expresión Escrita (Writing)</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.writing}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() =>
                onOrderExam(
                  `${trackLabel} — Nivel ${selectedLevel.level} (${modalityLabel}) · $${selectedLevel.priceUsd} USD`,
                  'Comprar'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-semibold text-[#071B33] hover:bg-[#ebb642]"
            >
              <Award className="h-4 w-4" />
              <span>Comprar Certificación ${selectedLevel.level} (${selectedLevel.priceUsd} USD)</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOrderExam(
                  `Curso preparatorio para examen ${trackLabel} Nivel ${selectedLevel.level}`,
                  'Adquiere el servicio'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#56C2D1] px-4 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Cursos para optar al examen</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOrderExam(
                  `Equivalencia de idioma para ${trackLabel} Nivel ${selectedLevel.level}`,
                  'Adquiere el servicio'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-sm border border-sky-200/35 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#E0A324]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#E0A324]" />
              <span>Solicitar Equivalencia</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOrderExam(
                  `Alianza institucional — Lykke Veritas Lengues Sistem`,
                  'Añade alianza comercial para tu negocio'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-sm border border-sky-200/25 px-4 py-2.5 text-xs font-medium text-sky-200 hover:border-white hover:text-white"
            >
              <Handshake className="h-4 w-4" />
              <span>Alianza comercial</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
