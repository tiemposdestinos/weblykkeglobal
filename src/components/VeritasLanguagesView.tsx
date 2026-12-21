import { useState } from 'react';
import { Award, CheckCircle2, GraduationCap, Handshake, Languages, Video } from 'lucide-react';
import { LOCALIZED_CEFR_LEVELS, type LocalizedCefrLevel } from '../data/localizedCatalog';
import type { Lang } from '../types/lykke';

interface VeritasLanguagesViewProps {
  lang: Lang;
  onOrderExam: (topic: string, actionType: string) => void;
}

const COPY = {
  es: {
    kicker: 'Certificadora Internacional de Idiomas',
    intro1: 'Evaluación y certificación oficial alineada al Marco Común Europeo de Referencia (A1, A2, B1, B2, C1, C2). Precios competitivos:',
    intro2: 'y',
    intro3: 'con opción automatizada o con docente virtual en vivo.',
    step1: '1. Selecciona tu certificación',
    trackEng: 'Certificado Veritas Inglés Sistem (A1 – C2)',
    trackMulti: 'Evaluación Sistema Europeo (Español, Francés, Italiano, Alemán, Portugués)',
    trackEngShort: 'Certificado Veritas Inglés Sistem',
    trackMultiShort: 'Evaluación Sistema Europeo (MCER) Multilingüe',
    step2: '2. Modalidad de examen',
    modAuto: 'Examen / Test Automatizado en línea (resultados ágiles)',
    modAutoShort: 'Examen / Test Automatizado en línea',
    modTeacher: 'Con Docente Virtual',
    step3: '3. Elige el nivel y consulta la guía técnica oficial Lykke Veritas',
    levelWord: 'Nivel',
    recPrep: 'Preparación recomendada',
    compLabel: 'Certificación competitiva',
    listening: 'Comprensión Auditiva (Listening)',
    reading: 'Comprensión Lectora (Reading)',
    speaking: 'Expresión Oral (Speaking)',
    writing: 'Expresión Escrita (Writing)',
    buyCert: 'Comprar Certificación',
    prepBtn: 'Cursos para optar al examen',
    equivBtn: 'Solicitar Equivalencia',
    allianceBtn: 'Alianza comercial',
    buyAction: 'Comprar',
    serviceAction: 'Adquiere el servicio',
    allianceAction: 'Añade alianza comercial para tu negocio',
    prepTopic: 'Curso preparatorio para examen',
    equivTopic: 'Equivalencia de idioma para',
    allianceTopic: 'Alianza institucional — Lykke Veritas Lengues Sistem',
  },
  en: {
    kicker: 'International Language Certification Board',
    intro1: 'Official assessment and certification aligned with the Common European Framework of Reference (A1, A2, B1, B2, C1, C2). Competitive pricing:',
    intro2: 'and',
    intro3: 'with automated testing or live virtual tutor options.',
    step1: '1. Choose your certification track',
    trackEng: 'Veritas English System Certificate (A1 – C2)',
    trackMulti: 'European System Assessment (Spanish, French, Italian, German, Portuguese)',
    trackEngShort: 'Veritas English System Certificate',
    trackMultiShort: 'European System (CEFR) Multilingual Assessment',
    step2: '2. Exam modality',
    modAuto: 'Automated Online Test / Exam (fast results)',
    modAutoShort: 'Automated Online Exam',
    modTeacher: 'With Virtual Tutor',
    step3: '3. Select level and review the official Lykke Veritas technical guide',
    levelWord: 'Level',
    recPrep: 'Recommended preparation',
    compLabel: 'Competitive certification',
    listening: 'Listening Comprehension',
    reading: 'Reading Comprehension',
    speaking: 'Speaking Expression',
    writing: 'Writing Expression',
    buyCert: 'Buy Certification',
    prepBtn: 'Exam prep courses',
    equivBtn: 'Request Equivalency',
    allianceBtn: 'Business alliance',
    buyAction: 'Buy',
    serviceAction: 'Order service',
    allianceAction: 'Add a business partnership',
    prepTopic: 'Exam prep course for',
    equivTopic: 'Language equivalency for',
    allianceTopic: 'Institutional alliance — Lykke Veritas Lengues Sistem',
  },
  fr: {
    kicker: 'Organisme International de Certification en Langues',
    intro1: 'Évaluation et certification officielles alignées sur le Cadre Européen Commun de Référence (A1, A2, B1, B2, C1, C2). Tarifs compétitifs :',
    intro2: 'et',
    intro3: 'en test automatisé ou avec formateur virtuel en direct.',
    step1: '1. Choisissez votre certification',
    trackEng: 'Certificat Veritas Anglais Sistem (A1 – C2)',
    trackMulti: 'Évaluation Système Européen (Espagnol, Français, Italien, Allemand, Portugais)',
    trackEngShort: 'Certificat Veritas Anglais Sistem',
    trackMultiShort: 'Évaluation Système Européen (CECR) Multilingue',
    step2: '2. Modalité d’examen',
    modAuto: 'Test / Examen automatisé en ligne (résultats rapides)',
    modAutoShort: 'Examen automatisé en ligne',
    modTeacher: 'Avec Formateur Virtuel',
    step3: '3. Choisissez le niveau et consultez le guide technique Lykke Veritas',
    levelWord: 'Niveau',
    recPrep: 'Préparation recommandée',
    compLabel: 'Certification compétitive',
    listening: 'Compréhension Orale (Listening)',
    reading: 'Compréhension Écrite (Reading)',
    speaking: 'Expression Orale (Speaking)',
    writing: 'Expression Écrite (Writing)',
    buyCert: 'Acheter la Certification',
    prepBtn: 'Cours préparatoires à l’examen',
    equivBtn: 'Demander une Équivalence',
    allianceBtn: 'Alliance commerciale',
    buyAction: 'Acheter',
    serviceAction: 'Commander le service',
    allianceAction: 'Ajouter un partenariat commercial',
    prepTopic: 'Cours préparatoire pour',
    equivTopic: 'Équivalence de langue pour',
    allianceTopic: 'Alliance institutionnelle — Lykke Veritas Lengues Sistem',
  },
  it: {
    kicker: 'Ente Internazionale di Certificazione Linguistica',
    intro1: 'Valutazione e certificazione ufficiale allineata al Quadro Comune Europeo di Riferimento (A1, A2, B1, B2, C1, C2). Prezzi competitivi:',
    intro2: 'e',
    intro3: 'con opzione automatizzata o con docente virtuale dal vivo.',
    step1: '1. Seleziona la tua certificazione',
    trackEng: 'Certificato Veritas Inglese Sistem (A1 – C2)',
    trackMulti: 'Valutazione Sistema Europeo (Spagnolo, Francese, Italiano, Tedesco, Portoghese)',
    trackEngShort: 'Certificato Veritas Inglese Sistem',
    trackMultiShort: 'Valutazione Sistema Europeo (QCER) Multilingue',
    step2: '2. Modalità d’esame',
    modAuto: 'Esame / Test automatizzato online (risultati rapidi)',
    modAutoShort: 'Esame automatizzato online',
    modTeacher: 'Con Docente Virtuale',
    step3: '3. Scegli il livello e consulta la guida tecnica ufficiale Lykke Veritas',
    levelWord: 'Livello',
    recPrep: 'Preparazione consigliata',
    compLabel: 'Certificazione competitiva',
    listening: 'Comprensione Orale (Listening)',
    reading: 'Comprensione Scritta (Reading)',
    speaking: 'Produzione Orale (Speaking)',
    writing: 'Produzione Scritta (Writing)',
    buyCert: 'Acquista Certificazione',
    prepBtn: 'Corsi di preparazione all’esame',
    equivBtn: 'Richiedi Equivalenza',
    allianceBtn: 'Alleanza commerciale',
    buyAction: 'Acquista',
    serviceAction: 'Richiedi il servizio',
    allianceAction: 'Aggiungi una partnership commerciale',
    prepTopic: 'Corso preparatorio per esame',
    equivTopic: 'Equivalenza linguistica per',
    allianceTopic: 'Alleanza istituzionale — Lykke Veritas Lengues Sistem',
  },
};

export function VeritasLanguagesView({ lang, onOrderExam }: VeritasLanguagesViewProps) {
  const c = COPY[lang];
  const [selectedLevel, setSelectedLevel] = useState<LocalizedCefrLevel>(LOCALIZED_CEFR_LEVELS[3]);
  const [modality, setModality] = useState<'auto' | 'teacher'>('auto');
  const [languageTrack, setLanguageTrack] = useState<'english' | 'multilang'>('english');

  const trackLabel = languageTrack === 'english' ? c.trackEngShort : c.trackMultiShort;
  const modalityLabel =
    modality === 'auto'
      ? c.modAutoShort
      : `${c.modTeacher} (${selectedLevel.sessionsIncluded[lang]})`;

  return (
    <section className="blue-cobalt-section py-8 lg:py-10">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        <div className="border-b border-sky-200/20 pb-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E0A324]">
            <Languages className="h-4 w-4" />
            <span>{c.kicker}</span>
          </div>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Lykke Veritas Lengues Sistem
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/85">
            {c.intro1} <strong className="text-[#E0A324]">$150 USD (A1 – B1)</strong> {c.intro2}{' '}
            <strong className="text-[#E0A324]">$200 USD (B2 – C2)</strong>, {c.intro3}
          </p>
        </div>

        {/* Track + Modality Selection */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4">
            <p className="mb-2.5 text-xs font-semibold text-[#56C2D1]">{c.step1}</p>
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
                {c.trackEng}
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
                {c.trackMulti}
              </button>
            </div>
          </div>

          <div className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4">
            <p className="mb-2.5 text-xs font-semibold text-[#56C2D1]">{c.step2}</p>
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
                {c.modAuto}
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
                <span>
                  {c.modTeacher} ({selectedLevel.sessionsIncluded[lang]})
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* CEFR Level Buttons */}
        <div className="mt-6">
          <p className="mb-2.5 text-xs font-semibold text-[#E0A324]">{c.step3}</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {LOCALIZED_CEFR_LEVELS.map((lvl) => {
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
                {c.levelWord} {selectedLevel.level} — {selectedLevel.name[lang]}
              </h2>
              <p className="mt-1 text-xs text-sky-200">
                {c.recPrep}: {selectedLevel.hoursPrep} · {modalityLabel}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-sky-200">{c.compLabel}</p>
              <p className="font-mono text-2xl font-bold text-[#E0A324] tabular-nums">
                ${selectedLevel.priceUsd} USD
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">{c.listening}</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.listening[lang]}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">{c.reading}</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.reading[lang]}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">{c.speaking}</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.speaking[lang]}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#E0A324]">{c.writing}</p>
              <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{selectedLevel.writing[lang]}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() =>
                onOrderExam(
                  `${trackLabel} — ${c.levelWord} ${selectedLevel.level} (${modalityLabel}) · $${selectedLevel.priceUsd} USD`,
                  c.buyAction
                )
              }
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-semibold text-[#071B33] hover:bg-[#ebb642]"
            >
              <Award className="h-4 w-4" />
              <span>
                {c.buyCert} {selectedLevel.level} (${selectedLevel.priceUsd} USD)
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOrderExam(
                  `${c.prepTopic} ${trackLabel} ${c.levelWord} ${selectedLevel.level}`,
                  c.serviceAction
                )
              }
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#56C2D1] px-4 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
            >
              <GraduationCap className="h-4 w-4" />
              <span>{c.prepBtn}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOrderExam(
                  `${c.equivTopic} ${trackLabel} ${c.levelWord} ${selectedLevel.level}`,
                  c.serviceAction
                )
              }
              className="inline-flex items-center gap-1.5 rounded-sm border border-sky-200/35 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#E0A324]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#E0A324]" />
              <span>{c.equivBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => onOrderExam(c.allianceTopic, c.allianceAction)}
              className="inline-flex items-center gap-1.5 rounded-sm border border-sky-200/25 px-4 py-2.5 text-xs font-medium text-sky-200 hover:border-white hover:text-white"
            >
              <Handshake className="h-4 w-4" />
              <span>{c.allianceBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
