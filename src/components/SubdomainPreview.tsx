import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, ShieldCheck } from 'lucide-react';
import { EDU_PORTAL_URL, OFFICIAL_LOGO_URL } from '../data/initialProjects';
import type { Lang, ProjectSubdomain } from '../types/lykke';
import { ImageFrame } from './ImageFrame';
import { CertificationSeal } from './CertificationSeal';

interface SubdomainPreviewProps {
  project: ProjectSubdomain;
  lang: Lang;
  allProjects: ProjectSubdomain[];
  onBack: () => void;
  onSelectProject: (project: ProjectSubdomain) => void;
  onOpenSignatureLab: () => void;
  onOpenEquivalency: () => void;
  onOpenInquiry: (project: ProjectSubdomain) => void;
  onOpenPlatformLicense?: () => void;
}

const LABELS = {
  es: {
    back: 'Volver al dominio principal lykkeglobal.com',
    holdingNotice: 'Propiedad web independiente de Lykke Global Professional Studio Training & Services Group LLC · New Mexico, EEUU',
    independentNotice: 'Subdominio independiente disponible para operación comercial o licencia bajo contrato separado.',
    capabilities: 'Alcance y capacidades del portal',
    otherSites: 'Otros portales y divisiones del grupo',
    openExternal: 'Visitar enlace externo',
    launchLab: 'Abrir Laboratorio de Firma B2',
    requestEq: 'Solicitar Estudio de Equivalencia',
    inquireSale: 'Adquirir su Subdominio',
    pricePrefix: 'Adquisición de licencia',
    leasePrefix: 'Plan anual / referencia',
    policyNotice:
      'Nota: Lykke Global LLC se reserva el derecho de retirar cualquier subdominio por mala utilización, spam, fines ilegales que afecten la imagen del dominio principal (lykkeglobal.com) o por falta de pago.',
    platformBtn: 'Adquirir su Dominio / Plataforma',
    statusActive: 'Portal Activo',
    statusDev: 'En Desarrollo',
    statusSale: 'Disponible para Adquisición',
  },
  en: {
    back: 'Return to primary domain lykkeglobal.com',
    holdingNotice: 'Independent web property belonging to Lykke Global Professional Studio Training & Services Group LLC · New Mexico, USA',
    independentNotice: 'Independent subdomain available for acquisition under an official agreement.',
    capabilities: 'Portal scope & capabilities',
    otherSites: 'Other group portals & divisions',
    openExternal: 'Open external URL',
    launchLab: 'Open B2 Signature Lab',
    requestEq: 'Request Equivalency Review',
    inquireSale: 'Acquire Your Subdomain',
    pricePrefix: 'Exclusive license acquisition',
    leasePrefix: 'Annual plan reference',
    policyNotice:
      'Notice: Lykke Global LLC reserves the right to remove any subdomain for misuse, spam, illegal purposes affecting the main domain image (lykkeglobal.com), or non-payment.',
    platformBtn: 'Acquire Domain / Platform',
    statusActive: 'Active Portal',
    statusDev: 'In Development',
    statusSale: 'Available to Acquire',
  },
  fr: {
    back: 'Retour au domaine principal lykkeglobal.com',
    holdingNotice: 'Propriété web indépendante de Lykke Global Professional Studio Training & Services Group LLC · New Mexico, USA',
    independentNotice: 'Sous-domaine indépendant disponible à l’acquisition.',
    capabilities: 'Périmètre et capacités du portail',
    otherSites: 'Autres portails et pôles du groupe',
    openExternal: 'Ouvrir le lien externe',
    launchLab: 'Ouvrir le Laboratoire B2',
    requestEq: 'Demander une Équivalence',
    inquireSale: 'Acquérir votre Sous-domaine',
    pricePrefix: 'Licence exclusive',
    leasePrefix: 'Référence mensuelle',
    policyNotice:
      'Note : Lykke Global LLC se réserve le droit de retirer tout sous-domaine en cas d’abus, spam, usage illégal nuisant au domaine principal ou non-paiement.',
    platformBtn: 'Acquérir Domaine / Plateforme',
    statusActive: 'Portail Actif',
    statusDev: 'En Développement',
    statusSale: 'Disponible',
  },
  it: {
    back: 'Torna al dominio principale lykkeglobal.com',
    holdingNotice: 'Proprietà web indipendente di Lykke Global Professional Studio Training & Services Group LLC · New Mexico, USA',
    independentNotice: 'Sottodominio indipendente disponibile per acquisizione commerciale.',
    capabilities: 'Ambito e capacità del portale',
    otherSites: 'Altri portali e divisioni del gruppo',
    openExternal: 'Apri link esterno',
    launchLab: 'Apri Laboratorio Firma B2',
    requestEq: 'Richiedi Equivalenza',
    inquireSale: 'Acquisisci il Sottodominio',
    pricePrefix: 'Licenza esclusiva',
    leasePrefix: 'Riferimento mensile',
    policyNotice:
      'Nota: Lykke Global LLC si riserva il diritto di rimuovere il sottodominio in caso di uso improprio, spam, scopi illegali o mancato pagamento.',
    platformBtn: 'Acquisisci Dominio / Piattaforma',
    statusActive: 'Portale Attivo',
    statusDev: 'In Sviluppo',
    statusSale: 'Disponibile',
  },
};

export function SubdomainPreview({
  project,
  lang,
  allProjects,
  onBack,
  onSelectProject,
  onOpenSignatureLab,
  onOpenEquivalency,
  onOpenInquiry,
  onOpenPlatformLicense,
}: SubdomainPreviewProps) {
  const L = LABELS[lang];
  const statusText =
    project.status === 'active'
      ? L.statusActive
      : project.status === 'development'
        ? L.statusDev
        : L.statusSale;

  const siblings = allProjects.filter((p) => p.id !== project.id).slice(0, 6);

  return (
    <main className="min-h-[82vh] bg-[#0E335E] text-white">
      <div className="border-b border-sky-200/15 bg-[#071D38] text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-6 py-3 lg:px-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-sky-100 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{L.back}</span>
          </button>

          <div className="flex items-center gap-3 font-mono text-xs text-sky-200">
            <Globe className="h-3.5 w-3.5 text-[#E0A324]" />
            <span>https://{project.fullDomain}</span>
          </div>
        </div>
      </div>

      <section className="blue-hero-bg border-b border-sky-200/15">
        <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-4">
                {project.showHoldingAttribution ? (
                  <div className="inline-block rounded-sm bg-white px-3.5 py-2 shadow-sm">
                    <img
                      src={OFFICIAL_LOGO_URL}
                      alt="Lykke Global LLC"
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                ) : null}
                {project.id === 'certification' ? (
                  <CertificationSeal size={88} />
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-sky-200">
                <span className="font-mono text-[#E0A324]">{project.fullDomain}</span>
                <span aria-hidden="true">·</span>
                <span>{statusText}</span>
                {project.clauseRef ? (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.clauseRef}</span>
                  </>
                ) : null}
              </div>

              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl leading-[1.1]">
                {project.name[lang]}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-sky-100/90">
                {project.description[lang]}
              </p>

              {project.status === 'for_sale' && project.priceUsd ? (
                <div className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-sky-200/20 pt-6">
                  <div>
                    <p className="text-xs text-sky-200">{L.pricePrefix}</p>
                    <p className="mt-1 font-mono text-2xl font-medium text-white tabular-nums">
                      ${project.priceUsd.toLocaleString()}
                    </p>
                  </div>
                  {project.leaseMonthlyUsd ? (
                    <div>
                      <p className="text-xs text-sky-200">{L.leasePrefix}</p>
                      <p className="mt-1 font-mono text-2xl font-medium text-[#E0A324] tabular-nums">
                        ${project.leaseMonthlyUsd.toLocaleString()}
                        <span className="text-xs text-sky-200">/mo</span>
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {project.id === 'firma' ? (
                  <button
                    type="button"
                    onClick={onOpenSignatureLab}
                    className="rounded-sm bg-[#E0A324] px-5 py-3 text-sm font-semibold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    {L.launchLab}
                  </button>
                ) : null}
                {project.id === 'campus' ? (
                  <>
                    <button
                      type="button"
                      onClick={onOpenEquivalency}
                      className="rounded-sm bg-[#18A5B5] px-5 py-3 text-sm font-semibold text-[#071B33] hover:bg-[#3cb9c7]"
                    >
                      {L.requestEq}
                    </button>
                    {onOpenPlatformLicense ? (
                      <button
                        type="button"
                        onClick={onOpenPlatformLicense}
                        className="rounded-sm border border-[#E0A324] px-5 py-3 text-sm font-semibold text-[#E0A324] hover:bg-[#E0A324] hover:text-[#071B33]"
                      >
                        {L.platformBtn}
                      </button>
                    ) : null}
                  </>
                ) : null}
                {project.status === 'for_sale' ? (
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(project)}
                      className="rounded-sm bg-[#E0A324] px-5 py-3 text-sm font-semibold text-[#071B33] hover:bg-[#ebb642]"
                    >
                      {L.inquireSale}
                    </button>
                    <p className="max-w-lg rounded-sm border border-amber-300/40 bg-amber-950/40 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100">
                      {L.policyNotice}
                    </p>
                  </div>
                ) : null}
                {project.id === 'campus' ? (
                  <a
                    href={EDU_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#56C2D1] px-5 py-3 text-sm font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    <span>edu.lykkeglobalgroup.com</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
                {project.externalUrl ? (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#E0A324] px-5 py-3 text-sm font-semibold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    <span>{project.fullDomain}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
              </div>

              <div className="mt-8 flex items-start gap-2.5 border-t border-sky-200/20 pt-5 text-xs text-sky-100/85">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E0A324]" />
                <span>
                  {project.showHoldingAttribution ? L.holdingNotice : L.independentNotice}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ImageFrame
                src={project.imageUrl}
                alt={project.name[lang]}
                aspectClass="aspect-[4/3] lg:h-full"
                fallbackLabel={project.fullDomain}
                className="rounded-sm border border-sky-200/20"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10">
        <h2 className="font-serif text-3xl font-semibold text-white">{L.capabilities}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {project.highlights[lang].map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 border-b border-sky-200/20 pb-5"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#56C2D1]" />
              <p className="text-sm leading-relaxed text-sky-100/90">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-sky-200/20 pt-10">
          <h3 className="font-serif text-2xl font-medium text-white">{L.otherSites}</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siblings.map((site) => (
              <button
                key={site.id}
                type="button"
                onClick={() => {
                  onSelectProject(site);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group flex flex-col items-start rounded-sm border border-sky-200/20 bg-[#0A2648]/80 p-5 text-left transition-colors hover:border-[#E0A324]"
              >
                <span className="font-mono text-xs text-[#56C2D1]">{site.fullDomain}</span>
                <span className="mt-1.5 font-serif text-xl font-semibold text-white group-hover:text-[#E0A324]">
                  {site.name[lang]}
                </span>
                <span className="mt-1 line-clamp-2 text-xs text-sky-100/80">{site.tagline[lang]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
