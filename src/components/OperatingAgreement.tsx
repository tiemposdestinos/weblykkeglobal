import { Building2, ShieldCheck } from 'lucide-react';
import type { Lang } from '../types/lykke';
import type { TranslationBundle } from '../data/translations';

interface OperatingAgreementProps {
  t: TranslationBundle;
  lang: Lang;
}

const ENTITY_CARD: Record<
  Lang,
  {
    kicker: string;
    heading: string;
    statement: string;
    jurisdictionLabel: string;
    jurisdictionVal: string;
    typeLabel: string;
    typeVal: string;
    scopeLabel: string;
    scopeVal: string;
  }
> = {
  es: {
    kicker: 'Identidad Legal y Constitución',
    heading: 'Empresa norteamericana constituida en New Mexico, Estados Unidos',
    statement:
      'Lykke Global Professional Studio Training & Services Group LLC es una empresa estadounidense de carácter internacional, constituida, organizada y respaldada bajo las leyes del Estado de New Mexico, Estados Unidos de América.',
    jurisdictionLabel: 'Jurisdicción de constitución',
    jurisdictionVal: 'Estado de New Mexico, Estados Unidos de América (EE. UU.)',
    typeLabel: 'Naturaleza jurídica',
    typeVal: 'Limited Liability Company (LLC) · New Mexico LLC Act',
    scopeLabel: 'Alcance operativo',
    scopeVal: 'Operaciones educativas, tecnológicas, editoriales y comerciales internacionales',
  },
  en: {
    kicker: 'Legal Identity & Incorporation',
    heading: 'U.S. enterprise organized in New Mexico, United States',
    statement:
      'Lykke Global Professional Studio Training & Services Group LLC is a U.S.-based international enterprise, organized and operating under the laws of the State of New Mexico, United States of America.',
    jurisdictionLabel: 'State of organization',
    jurisdictionVal: 'State of New Mexico, United States of America',
    typeLabel: 'Entity type',
    typeVal: 'Limited Liability Company (LLC) · New Mexico LLC Act',
    scopeLabel: 'Operational scope',
    scopeVal: 'International educational, digital, publishing, and commercial operations',
  },
  fr: {
    kicker: 'Identité Juridique & Constitution',
    heading: 'Entreprise américaine constituée au Nouveau-Mexique, États-Unis',
    statement:
      'Lykke Global Professional Studio Training & Services Group LLC est une entreprise américaine à caractère international, organisée sous les lois de l’État du New Mexico, États-Unis d’Amérique.',
    jurisdictionLabel: 'Juridiction',
    jurisdictionVal: 'État du New Mexico, États-Unis d’Amérique',
    typeLabel: 'Forme juridique',
    typeVal: 'Limited Liability Company (LLC) · New Mexico LLC Act',
    scopeLabel: 'Périmètre opérationnel',
    scopeVal: 'Activités éducatives, numériques, éditoriales et commerciales internationales',
  },
  it: {
    kicker: 'Identità Legale e Costituzione',
    heading: 'Impresa statunitense costituita in New Mexico, Stati Uniti',
    statement:
      'Lykke Global Professional Studio Training & Services Group LLC è un’impresa statunitense di carattere internazionale, costituita ai sensi delle leggi dello Stato del New Mexico, Stati Uniti d’America.',
    jurisdictionLabel: 'Giurisdizione',
    jurisdictionVal: 'Stato del New Mexico, Stati Uniti d’America',
    typeLabel: 'Natura giuridica',
    typeVal: 'Limited Liability Company (LLC) · New Mexico LLC Act',
    scopeLabel: 'Ambito operativo',
    scopeVal: 'Operazioni educative, digitali, editoriali e commerciali internazionali',
  },
};

export function OperatingAgreement({ t, lang }: OperatingAgreementProps) {
  const ec = ENTITY_CARD[lang];

  return (
    <section id="legal" className="blue-marine-section py-14 text-white lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Dedicated Corporate Identity & Legal Registration Card */}
        <div className="mb-12 rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#E0A324]">
            <ShieldCheck className="h-4 w-4" />
            <span>{ec.kicker}</span>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {ec.heading}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-100/90">
            {ec.statement}
          </p>

          <div className="mt-6 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-medium text-[#56C2D1]">{ec.jurisdictionLabel}</p>
              <p className="mt-1 flex items-start gap-1.5 text-xs font-semibold text-white">
                <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
                <span>{ec.jurisdictionVal}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#56C2D1]">{ec.typeLabel}</p>
              <p className="mt-1 text-xs font-semibold text-white">{ec.typeVal}</p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#56C2D1]">{ec.scopeLabel}</p>
              <p className="mt-1 text-xs font-semibold text-white">{ec.scopeVal}</p>
            </div>
          </div>
        </div>

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#E0A324]">{t.agreement.kicker}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white lg:text-[38px] leading-tight">
            {t.agreement.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-sky-100/85">{t.agreement.subtitle}</p>
        </div>

        <div className="mt-10">
          <h3 className="border-b border-sky-200/20 pb-3 font-serif text-2xl font-medium text-white">
            {t.agreement.pillarsHeading}
          </h3>
          <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {t.agreement.pillars.map((pillar) => (
              <article
                key={pillar.clause}
                className="border-b border-sky-200/15 pb-5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[#E0A324] tabular-nums shrink-0">
                    Sec. {pillar.clause}
                  </span>
                  <h4 className="font-serif text-xl font-semibold text-white leading-snug">
                    {pillar.title}
                  </h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-sky-100/85">{pillar.summary}</p>
                <p className="mt-1.5 text-xs text-sky-200/75">{pillar.scope}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-sm border border-sky-200/20 bg-[#082447]/80 p-6 sm:p-8">
          <h3 className="border-b border-sky-200/20 pb-3 font-serif text-2xl font-medium text-white">
            {t.agreement.governanceHeading}
          </h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.agreement.governance.map((item) => (
              <div key={item.section}>
                <p className="font-mono text-xs font-medium text-[#56C2D1] tabular-nums">
                  Section {item.section}
                </p>
                <h4 className="mt-1.5 text-sm font-semibold text-white">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-sky-100/80">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
