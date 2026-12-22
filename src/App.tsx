import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  FileSignature,
  Globe,
  GraduationCap,
  Handshake,
  Mail,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  ASSET_IMAGES,
  EDU_PORTAL_URL,
  INITIAL_PROJECTS,
  LIVE_CAMPUS_URL,
  NM_GALLERY_IMAGES,
  OFFICIAL_LOGO_URL,
} from './data/initialProjects';
import { TRANSLATIONS } from './data/translations';
import {
  LOCALIZED_DIVISIONS,
  NM_GALLERY_CAPTIONS,
  PORTAL_TEXT,
  type LocalizedCourse,
} from './data/localizedCatalog';
import { VIEWS_COPY } from './data/viewsCopy';
import type {
  EquivalencyRequest,
  Lang,
  ProjectSubdomain,
  SignatureRecord,
  SubdomainInquiry,
} from './types/lykke';
import { Header } from './components/Header';
import { LeftMenuPanel, RightMenuPanel, type PortalView } from './components/SideNavigation';
import { AutomatedCoursesView } from './components/AutomatedCoursesView';
import { VeritasLanguagesView } from './components/VeritasLanguagesView';
import {
  InstitutionalPhilosophyView,
  type PhilosophyTab,
} from './components/InstitutionalPhilosophyView';
import {
  MembersView,
  ADMIN_EMAIL,
  type MemberClass,
} from './components/MembersView';
import { CertificationSeal } from './components/CertificationSeal';
import { SunCrossMark } from './components/SunCrossMark';
import { ImageFrame } from './components/ImageFrame';
import { OperatingAgreement } from './components/OperatingAgreement';
import { SignatureLab } from './components/SignatureLab';
import { ProjectModal } from './components/ProjectModal';
import { EquivalencyModal } from './components/EquivalencyModal';
import { SubdomainInquiryModal } from './components/SubdomainInquiryModal';
import { SubdomainPreview } from './components/SubdomainPreview';
import { PaymentsDivision, type PaymentOrder } from './components/PaymentsDivision';
import {
  PlatformLicensingModal,
  type PlatformLicenseRequest,
} from './components/PlatformLicensingModal';
import {
  CredentialVerifier,
  type CredentialRecord,
} from './components/CredentialVerifier';
import { ContactModal, type ContactSubmission } from './components/ContactModal';

const STORAGE_KEYS = {
  lang: 'lykke_lang_v1',
  customProjects: 'lykke_custom_projects_v1',
  signatures: 'lykke_signatures_v1',
  equivalencies: 'lykke_equivalencies_v1',
  inquiries: 'lykke_inquiries_v1',
  paymentOrders: 'lykke_payment_orders_v1',
  platformRequests: 'lykke_platform_requests_v1',
  customCredentials: 'lykke_custom_credentials_v1',
  contactSubmissions: 'lykke_contact_submissions_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => readStorage<Lang>(STORAGE_KEYS.lang, 'es'));
  const [activeView, setActiveView] = useState<PortalView>(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('verify')) {
      return 'verify';
    }
    return 'home';
  });
  const [viewParam, setViewParam] = useState<string | undefined>(undefined);
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);

  const [customProjects, setCustomProjects] = useState<ProjectSubdomain[]>(() =>
    readStorage<ProjectSubdomain[]>(STORAGE_KEYS.customProjects, [])
  );
  const [signatures, setSignatures] = useState<SignatureRecord[]>(() =>
    readStorage<SignatureRecord[]>(STORAGE_KEYS.signatures, [])
  );
  const [, setEquivalencies] = useState<EquivalencyRequest[]>(() =>
    readStorage<EquivalencyRequest[]>(STORAGE_KEYS.equivalencies, [])
  );
  const [, setInquiries] = useState<SubdomainInquiry[]>(() =>
    readStorage<SubdomainInquiry[]>(STORAGE_KEYS.inquiries, [])
  );
  const [paymentOrders, setPaymentOrders] = useState<PaymentOrder[]>(() =>
    readStorage<PaymentOrder[]>(STORAGE_KEYS.paymentOrders, [])
  );
  const [, setPlatformRequests] = useState<PlatformLicenseRequest[]>(() =>
    readStorage<PlatformLicenseRequest[]>(STORAGE_KEYS.platformRequests, [])
  );
  const [customCredentials, setCustomCredentials] = useState<CredentialRecord[]>(() =>
    readStorage<CredentialRecord[]>(STORAGE_KEYS.customCredentials, [])
  );
  const [, setContactSubmissions] = useState<ContactSubmission[]>(() =>
    readStorage<ContactSubmission[]>(STORAGE_KEYS.contactSubmissions, [])
  );
  const [initialVerifyQuery, setInitialVerifyQuery] = useState<string>(() => {
    if (typeof window === 'undefined') return 'LG-CRED-2026-8841';
    return new URLSearchParams(window.location.search).get('verify') || 'LG-CRED-2026-8841';
  });

  const [activeSubsiteId, setActiveSubsiteId] = useState<string | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isSignatureLabOpen, setIsSignatureLabOpen] = useState(false);
  const [isEquivalencyOpen, setIsEquivalencyOpen] = useState(false);
  const [platformModalState, setPlatformModalState] = useState<{ open: boolean; mode: 'join' | 'license' }>({
    open: false,
    mode: 'license',
  });
  const [inquiryProject, setInquiryProject] = useState<ProjectSubdomain | null>(null);
  const [contactState, setContactState] = useState<{
    open: boolean;
    topic?: string;
    title?: string;
    subtitle?: string;
    actionType?: string;
  }>({ open: false });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.customProjects, JSON.stringify(customProjects));
  }, [customProjects]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.signatures, JSON.stringify(signatures));
  }, [signatures]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.paymentOrders, JSON.stringify(paymentOrders));
  }, [paymentOrders]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.customCredentials, JSON.stringify(customCredentials));
  }, [customCredentials]);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('verify');
    if (param) {
      setInitialVerifyQuery(param);
      setActiveView('verify');
    }
  }, []);

  const t = TRANSLATIONS[lang];
  const tx = PORTAL_TEXT[lang];
  const vx = VIEWS_COPY[lang];
  const nmCaptions = NM_GALLERY_CAPTIONS[lang];
  const allProjects = useMemo(() => [...customProjects, ...INITIAL_PROJECTS], [customProjects]);
  const groupProperties = useMemo(() => allProjects.filter((p) => p.status !== 'for_sale'), [allProjects]);
  const acquirableSubdomains = useMemo(() => allProjects.filter((p) => p.status === 'for_sale'), [allProjects]);
  const activeSubsite = useMemo(
    () => allProjects.find((p) => p.id === activeSubsiteId) ?? null,
    [allProjects, activeSubsiteId]
  );

  const openContact = (topic: string, actionType: string = tx.contactBtn, title?: string, subtitle?: string) => {
    setContactState({ open: true, topic, actionType, title, subtitle });
  };

  const handleSelectView = (view: PortalView, extraParam?: string) => {
    setActiveSubsiteId(null);
    setActiveView(view);
    setViewParam(extraParam);
    setLeftDrawerOpen(false);
    setRightDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyCourse = (course: LocalizedCourse) => {
    openContact(
      `${course.title[lang]} (${course.code}) — $${course.priceUsd} USD`,
      tx.buyLabel,
      `${tx.buyCourseTitle} · $${course.priceUsd} USD`,
      tx.buyCourseSub
    );
  };

  const renderCenterContent = () => {
    if (activeSubsite) {
      return (
        <SubdomainPreview
          project={activeSubsite}
          lang={lang}
          allProjects={allProjects}
          onBack={() => setActiveSubsiteId(null)}
          onSelectProject={(project) => setActiveSubsiteId(project.id)}
          onOpenSignatureLab={() => setIsSignatureLabOpen(true)}
          onOpenEquivalency={() => setIsEquivalencyOpen(true)}
          onOpenInquiry={(project) => setInquiryProject(project)}
          onOpenPlatformLicense={() => setPlatformModalState({ open: true, mode: 'license' })}
        />
      );
    }

    if (activeView === 'home') {
      return (
        <div className="blue-hero-bg px-4 py-7 sm:px-7 lg:py-9">
          {/* Brand Header Banner inside Main Stage */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-sky-200/20 pb-5">
            <div className="flex items-center gap-3">
              <SunCrossMark size={30} className="shrink-0" />
              <div>
                <p className="font-serif text-xl font-bold text-white leading-tight">
                  Lykke Global Group
                </p>
                <p className="text-[11px] text-[#56C2D1]">{tx.brandSub}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 rounded-sm border border-sky-200/20 bg-[#071F3D] p-0.5">
              {(['es', 'en', 'fr', 'it'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase ${
                    lang === code ? 'bg-[#E0A324] text-[#071B33]' : 'text-sky-100 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* Hero Split with New Mexico Technical Students Photo */}
          <div className="grid items-center gap-7 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
                {tx.heroKicker}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white leading-[1.1] sm:text-4xl">
                {t.hero.headline}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-sky-100/90">{tx.heroBody}</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={LIVE_CAMPUS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  <span>{tx.enterPlatform}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={EDU_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#E0A324]/70 bg-[#082447]/90 px-3.5 py-2.5 text-xs font-semibold text-[#E0A324] hover:bg-[#E0A324] hover:text-[#071B33]"
                >
                  <span>edu.lykkeglobalgroup.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectView('automated-courses')}
                  className="rounded-sm border border-[#56C2D1] bg-[#082447]/80 px-4 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                >
                  {tx.autoCoursesShort}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-mono text-sky-200/90">
                <a
                  href={LIVE_CAMPUS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#E0A324]/60 underline-offset-2 hover:text-[#E0A324]"
                >
                  https://campus.lykkeglobalgroup.com
                </a>
                <a
                  href={EDU_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#56C2D1]/60 underline-offset-2 hover:text-[#56C2D1]"
                >
                  https://edu.lykkeglobalgroup.com/
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                src={ASSET_IMAGES.hero}
                alt={tx.heroPhotoAlt}
                aspectClass="aspect-[16/9]"
                fallbackLabel="Lykke Global · New Mexico, USA"
                className="rounded-sm border border-sky-200/30 shadow-lg"
              />
              <p className="mt-1.5 text-[11px] font-serif italic text-sky-200/80">
                {tx.heroPhotoCaption}
              </p>
            </div>
          </div>

          {/* 4 High-Impact Highlights */}
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={() => handleSelectView('automated-courses')}
              className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4 text-left hover:border-[#E0A324]"
            >
              <GraduationCap className="h-4 w-4 text-[#E0A324]" />
              <p className="mt-2 font-serif text-base font-semibold text-white">{tx.h1Title}</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">{tx.h1Sub}</p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('veritas-quality')}
              className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4 text-left hover:border-[#E0A324]"
            >
              <Award className="h-4 w-4 text-[#56C2D1]" />
              <p className="mt-2 font-serif text-base font-semibold text-white">{tx.h2Title}</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">{tx.h2Sub}</p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('veritas-languages')}
              className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4 text-left hover:border-[#E0A324]"
            >
              <Globe className="h-4 w-4 text-[#E0A324]" />
              <p className="mt-2 font-serif text-base font-semibold text-white">{tx.h3Title}</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">{tx.h3Sub}</p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('electronic-signature', 'tech')}
              className="rounded-sm border border-[#E0A324]/50 bg-[#082447]/90 p-4 text-left hover:border-[#E0A324]"
            >
              <FileSignature className="h-4 w-4 text-[#E0A324]" />
              <p className="mt-2 font-serif text-base font-semibold text-white">{tx.h4Title}</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">{tx.h4Sub}</p>
            </button>
          </div>

          {/* User-Uploaded New Mexico Commerce & Heritage Showcase */}
          <div className="mt-8 border-t border-sky-200/20 pt-6">
            <div className="mb-4 flex items-center gap-2">
              <SunCrossMark size={20} />
              <h2 className="font-serif text-xl font-semibold text-white">
                {tx.nmGalleryHeading}
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {NM_GALLERY_IMAGES.map((img, idx) => {
                const cap = nmCaptions[idx] || { title: img.title, caption: img.caption };
                return (
                  <article
                    key={img.src}
                    className="overflow-hidden rounded-sm border border-sky-200/20 bg-[#071F3D]"
                  >
                    <img src={img.src} alt={cap.title} className="h-32 w-full object-cover" />
                    <div className="p-2.5">
                      <p className="text-xs font-semibold text-[#E0A324]">{cap.title}</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-sky-100/80">
                        {cap.caption}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (activeView === 'automated-courses') {
      return (
        <AutomatedCoursesView
          lang={lang}
          initialSelectedId={viewParam}
          onBuyCourse={handleBuyCourse}
          onAlliance={(topic) => openContact(topic, tx.allianceLabel)}
        />
      );
    }

    if (activeView === 'veritas-languages') {
      return (
        <VeritasLanguagesView
          lang={lang}
          onOrderExam={(topic, actionType) => openContact(topic, actionType)}
        />
      );
    }

    if (activeView === 'veritas-quality') {
      return (
        <section className="blue-marine-section px-5 py-9 lg:px-8">
          <div className="flex flex-wrap items-center gap-5 border-b border-sky-200/20 pb-6">
            <CertificationSeal size={116} className="shrink-0 drop-shadow-md" />
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
                {vx.veritasQualityKicker}
              </p>
              <h1 className="mt-1 font-serif text-3xl font-semibold text-white">
                Lykke Veritas International Board
              </h1>
              <p className="mt-2 text-sm text-sky-100/85">{vx.veritasQualityIntro}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {vx.veritasCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col justify-between rounded-sm border border-sky-200/20 bg-[#082447]/90 p-5"
              >
                <div>
                  <h2 className="font-serif text-xl font-semibold text-white">{card.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-sky-100/85">{card.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openContact(card.action, card.cta)}
                  className="mt-5 w-full rounded-sm bg-[#E0A324] px-3 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  {card.cta}
                </button>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (activeView.startsWith('division:')) {
      const divId = activeView.replace('division:', '');
      const div = LOCALIZED_DIVISIONS.find((d) => d.id === divId) || LOCALIZED_DIVISIONS[0];
      const isPlatformLicensing = div.id === 'platform_licensing';
      const directLinksLabel: Record<Lang, { title: string; campusSub: string; eduSub: string; requestBtn: string }> = {
        es: {
          title: 'Acceso directo a la plataforma educativa y subdominio oficial',
          campusSub: 'Campus y plataforma institucional en vivo',
          eduSub: 'Subdominio educativo oficial Lykke Global Group',
          requestBtn: 'Solicitar adquisición / licencia',
        },
        en: {
          title: 'Direct access to the educational platform and official subdomain',
          campusSub: 'Live institutional campus & platform',
          eduSub: 'Official Lykke Global Group education subdomain',
          requestBtn: 'Request license / purchase',
        },
        fr: {
          title: 'Accès direct à la plateforme éducative et au sous-domaine officiel',
          campusSub: 'Campus et plateforme institutionnelle en direct',
          eduSub: 'Sous-domaine éducatif officiel Lykke Global Group',
          requestBtn: 'Demander licence / achat',
        },
        it: {
          title: 'Accesso diretto alla piattaforma educativa e sottodominio ufficiale',
          campusSub: 'Campus e piattaforma istituzionale live',
          eduSub: 'Sottodominio educativo ufficiale Lykke Global Group',
          requestBtn: 'Richiedi licenza / acquisto',
        },
      };
      const dl = directLinksLabel[lang];

      return (
        <section className="blue-cobalt-section px-5 py-9 lg:px-8">
          <div className="rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#56C2D1]">
              <SunCrossMark size={18} />
              <span>{div.badge[lang]}</span>
            </div>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-white">
              {div.title[lang]}
            </h1>
            <p className="mt-2 text-base font-medium text-[#E0A324]">{div.tagline[lang]}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sky-100/90">
              {div.description[lang]}
            </p>
            <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-sky-100">
              {div.highlights[lang].map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#56C2D1]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {isPlatformLicensing ? (
              <div className="mt-6 rounded-sm border border-[#56C2D1]/40 bg-[#071F3D] p-4">
                <p className="text-xs font-semibold text-[#E0A324]">{dl.title}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <a
                    href={LIVE_CAMPUS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-sm border border-[#E0A324]/60 bg-[#0B315E] px-3.5 py-2.5 text-left transition-colors hover:bg-[#E0A324] hover:text-[#071B33] group"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-xs font-bold text-[#E0A324] group-hover:text-[#071B33]">
                        https://campus.lykkeglobalgroup.com
                      </span>
                      <span className="block text-[11px] text-sky-200/85 group-hover:text-[#071B33]/85">
                        {dl.campusSub}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#E0A324] group-hover:text-[#071B33]" />
                  </a>
                  <a
                    href={EDU_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-sm border border-[#56C2D1]/60 bg-[#0B315E] px-3.5 py-2.5 text-left transition-colors hover:bg-[#56C2D1] hover:text-[#071B33] group"
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-xs font-bold text-[#56C2D1] group-hover:text-[#071B33]">
                        https://edu.lykkeglobalgroup.com/
                      </span>
                      <span className="block text-[11px] text-sky-200/85 group-hover:text-[#071B33]/85">
                        {dl.eduSub}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#56C2D1] group-hover:text-[#071B33]" />
                  </a>
                </div>
              </div>
            ) : null}

            <div className="mt-7 flex flex-wrap gap-3">
              {isPlatformLicensing ? (
                <>
                  <a
                    href={LIVE_CAMPUS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    <span>campus.lykkeglobalgroup.com</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => openContact(div.title[lang], div.primaryAction[lang])}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#E0A324] px-5 py-2.5 text-xs font-semibold text-[#E0A324] hover:bg-[#E0A324] hover:text-[#071B33]"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    <span>{dl.requestBtn}</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => openContact(div.title[lang], div.primaryAction[lang])}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{div.primaryAction[lang]}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => openContact(div.title[lang], div.secondaryAction[lang])}
                className="inline-flex items-center gap-2 rounded-sm border border-[#56C2D1] px-5 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
              >
                <Handshake className="h-4 w-4" />
                <span>{div.secondaryAction[lang]}</span>
              </button>
            </div>
          </div>
        </section>
      );
    }

    if (activeView === 'electronic-signature') {
      const activeSub =
        viewParam === 'b2' || viewParam === 'qr' || viewParam === 'adv' ? viewParam : 'tech';

      const subTabs = [
        { id: 'tech', label: vx.sigTabs.tech },
        { id: 'b2', label: vx.sigTabs.b2 },
        { id: 'qr', label: vx.sigTabs.qr },
        { id: 'adv', label: vx.sigTabs.adv },
      ];

      return (
        <section className="blue-marine-section px-5 py-8 lg:px-8">
          <div className="border-b border-sky-200/20 pb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
              {vx.sigKicker}
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white">{vx.sigTitle}</h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">{vx.sigIntro}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {subTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectView('electronic-signature', tab.id)}
                  className={`rounded-sm border px-3 py-2 text-xs font-semibold transition-colors ${
                    activeSub === tab.id
                      ? 'border-[#E0A324] bg-[#E0A324] text-[#071B33]'
                      : 'border-sky-200/25 bg-[#082447]/80 text-sky-100 hover:border-[#56C2D1]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeSub === 'tech' ? (
            <div className="mt-6 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                {vx.sigCards.map((card, i) => (
                  <article
                    key={card.title}
                    className={`rounded-sm border bg-[#082447]/90 p-5 ${
                      i === 2 ? 'border-[#E0A324]/45' : 'border-sky-200/20'
                    }`}
                  >
                    <h2
                      className={`font-serif text-xl font-semibold ${
                        i % 2 === 0 ? 'text-[#E0A324]' : 'text-[#56C2D1]'
                      }`}
                    >
                      {card.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-sky-100/90">{card.body}</p>
                  </article>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openContact(vx.sigConsultTopic, tx.buyServiceLabel)}
                  className="rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  {vx.sigConsultBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setIsSignatureLabOpen(true)}
                  className="rounded-sm border border-[#56C2D1] px-5 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                >
                  {vx.sigLabBtn}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {vx.sigTiers.map((item) => (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-sm border p-5 ${
                    activeSub === item.id
                      ? 'border-[#E0A324] bg-[#082447]'
                      : 'border-sky-200/20 bg-[#082447]/75'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <FileSignature className="h-5 w-5 text-[#E0A324]" />
                      <span className="font-mono text-xs font-bold text-[#56C2D1]">
                        {item.price}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-semibold text-white">
                      {item.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openContact(`${item.name} (${item.price})`, tx.buyLabel)}
                    className="mt-5 w-full rounded-sm bg-[#E0A324] px-3 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    {vx.sigAcquirePrefix} {item.name}
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      );
    }

    if (
      activeView === 'business-school' ||
      activeView === 'language-academy' ||
      activeView === 'intensive-courses' ||
      activeView === 'finish-education' ||
      activeView === 'acquire-credential' ||
      activeView === 'intl-certification' ||
      activeView === 'apostille-certification' ||
      activeView === 'equivalency'
    ) {
      const imgMap: Record<string, string> = {
        'business-school': ASSET_IMAGES.hero,
        'language-academy': ASSET_IMAGES.academy,
        'intensive-courses': ASSET_IMAGES.academy,
        equivalency: ASSET_IMAGES.certification,
        'finish-education': ASSET_IMAGES.hero,
        'acquire-credential': ASSET_IMAGES.certification,
        'intl-certification': ASSET_IMAGES.certification,
        'apostille-certification': ASSET_IMAGES.editorial,
      };
      const m = vx.academic[activeView];
      return (
        <section className="blue-cobalt-section px-5 py-9 lg:px-8">
          <div className="grid items-center gap-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E0A324]">{m.kicker}</p>
              <h1 className="mt-1.5 font-serif text-3xl font-semibold text-white sm:text-4xl">
                {m.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-sky-100/90">{m.body}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openContact(m.title, tx.buyServiceLabel)}
                  className="rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  {m.cta}
                </button>
                {activeView === 'equivalency' ? (
                  <button
                    type="button"
                    onClick={() => setIsEquivalencyOpen(true)}
                    className="rounded-sm border border-[#56C2D1] px-4 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    {vx.equivFormBtn}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openContact(m.title, tx.allianceLabel)}
                    className="rounded-sm border border-[#56C2D1] px-4 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    {tx.addAlliance}
                  </button>
                )}
              </div>
            </div>
            <div className="lg:col-span-5">
              <ImageFrame
                src={imgMap[activeView]}
                alt={m.title}
                aspectClass="aspect-[4/3]"
                fallbackLabel={m.title}
                className="rounded-sm border border-sky-200/20"
              />
            </div>
          </div>
        </section>
      );
    }

    if (activeView === 'subdomains') {
      return (
        <section className="blue-azure-section px-5 py-9 lg:px-8">
          <div className="border-b border-sky-200/20 pb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#56C2D1]">
              {vx.subdomainsKicker}
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white">
              {vx.subdomainsTitle}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">{vx.subdomainsIntro}</p>
          </div>

          <div className="mt-5 rounded-sm border border-[#E0A324]/60 bg-[#082447]/95 p-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E0A324]" />
              <p className="text-xs leading-relaxed text-sky-100/90">
                <strong className="text-[#E0A324]">{vx.clauseLabel}</strong> {vx.clauseBody}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {acquirableSubdomains.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-sm border border-sky-200/20 bg-[#082447]/90 p-5"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#E0A324]">
                    {project.fullDomain}
                  </span>
                  <h2 className="mt-1.5 font-serif text-xl font-semibold text-white">
                    {project.name[lang]}
                  </h2>
                  <p className="mt-1.5 text-xs text-sky-100/80">{project.tagline[lang]}</p>
                  {project.priceUsd ? (
                    <p className="mt-3 font-mono text-lg font-bold text-white">
                      ${project.priceUsd.toLocaleString()} USD
                    </p>
                  ) : null}
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setInquiryProject(project)}
                    className="rounded-sm bg-[#E0A324] px-3.5 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    {vx.subdomainBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openContact(`${tx.allianceCommercial}: ${project.fullDomain}`, tx.allianceLabel)
                    }
                    className="rounded-sm border border-[#56C2D1] px-3 py-2 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    {tx.allianceShort}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (activeView === 'other-commerce') {
      return (
        <section className="blue-azure-section px-5 py-9 lg:px-8">
          <div className="border-b border-sky-200/20 pb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
              Other Commerce &amp; Global Ventures
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white">Other Commerce</h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">{vx.otherIntro}</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {vx.otherItems.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-sm border border-sky-200/20 bg-[#082447]/90 p-5"
              >
                <div>
                  <Tag className="h-4 w-4 text-[#E0A324]" />
                  <h2 className="mt-2 font-serif text-xl font-semibold text-white">{item.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{item.desc}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openContact(`Other Commerce — ${item.title}`, item.cta)}
                    className="rounded-sm bg-[#E0A324] px-3.5 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    {item.cta}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openContact(`Other Commerce — ${item.title}`, tx.allianceLabel)
                    }
                    className="rounded-sm border border-[#56C2D1] px-3 py-2 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    {tx.allianceCommercial}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (activeView === 'group-properties') {
      return (
        <section className="blue-cobalt-section px-5 py-9 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-200/20 pb-5">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-white">{vx.groupTitle}</h1>
              <p className="mt-1 text-xs text-sky-100/85">{vx.groupSub}</p>
            </div>
            <button
              type="button"
              onClick={() => setIsProjectModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
            >
              <Plus className="h-4 w-4" />
              <span>{vx.addProject}</span>
            </button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {groupProperties.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-sm border border-sky-200/20 bg-[#082447]/85 p-5"
              >
                <div>
                  <span className="font-mono text-xs text-[#56C2D1]">{project.fullDomain}</span>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-white">
                    {project.name[lang]}
                  </h2>
                  <p className="mt-1.5 text-xs text-sky-100/80">{project.tagline[lang]}</p>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveSubsiteId(project.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#E0A324] hover:text-white"
                    >
                      <span>{vx.openPortal}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {project.externalUrl ? (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#56C2D1] hover:text-white"
                      >
                        <span>{project.fullDomain}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                  {project.id.startsWith('custom-') ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCustomProjects((prev) => prev.filter((p) => p.id !== project.id))
                      }
                      aria-label={vx.remove}
                      className="text-sky-200/70 hover:text-amber-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (activeView === 'verify') {
      return (
        <CredentialVerifier
          lang={lang}
          initialQuery={initialVerifyQuery}
          customCredentials={customCredentials}
          signatures={signatures}
          onAddCredential={(cred) => setCustomCredentials((prev) => [cred, ...prev])}
          onRemoveCredential={(code) =>
            setCustomCredentials((prev) => prev.filter((item) => item.code !== code))
          }
        />
      );
    }

    if (activeView === 'payments') {
      return (
        <PaymentsDivision
          lang={lang}
          orders={paymentOrders}
          onOpenSubdomain={() => setActiveSubsiteId('pagos')}
          onCreateOrder={(order) => setPaymentOrders((prev) => [order, ...prev])}
        />
      );
    }

    if (activeView === 'philosophy') {
      const philTab: PhilosophyTab =
        viewParam === 'mission' || viewParam === 'vision' ? viewParam : 'rector';
      return (
        <InstitutionalPhilosophyView
          lang={lang}
          activeTab={philTab}
          onChangeTab={(tab) => setViewParam(tab)}
          onOpenContact={(topic, actionType) => openContact(topic, actionType)}
          onOpenEquivalency={() => setIsEquivalencyOpen(true)}
          onGoCourses={() => handleSelectView('automated-courses')}
        />
      );
    }

    if (activeView === 'members') {
      const memClass: MemberClass =
        viewParam === 'c' || viewParam === 'd' || viewParam === 'other' ? viewParam : 'b';
      return (
        <MembersView
          lang={lang}
          initialClass={memClass}
          onChangeClass={(cls) => setViewParam(cls)}
        />
      );
    }

    return <OperatingAgreement t={t} lang={lang} />;
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#0D325E] text-white">
      {/* Isolated side accent bars: dominant layered blue tones (76%), slim white (10%), slim crimson red (14%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-50 flex w-2.5 flex-col"
      >
        <span className="h-[14%] w-full bg-[#B31942]" />
        <span className="h-[10%] w-full bg-white" />
        <span className="h-[19%] w-full bg-[#1E72C8]" />
        <span className="h-[19%] w-full bg-[#114E96]" />
        <span className="h-[19%] w-full bg-[#0A3161]" />
        <span className="h-[19%] w-full bg-[#071F3D]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 z-50 flex w-2.5 flex-col"
      >
        <span className="h-[19%] w-full bg-[#071F3D]" />
        <span className="h-[19%] w-full bg-[#0A3161]" />
        <span className="h-[19%] w-full bg-[#114E96]" />
        <span className="h-[19%] w-full bg-[#1E72C8]" />
        <span className="h-[10%] w-full bg-white" />
        <span className="h-[14%] w-full bg-[#B31942]" />
      </div>

      <div className="flex flex-1 flex-col px-2">
        <Header
          lang={lang}
          onChangeLang={setLang}
          onGoHome={() => handleSelectView('home')}
          onSelectPhilosophy={(tab) => handleSelectView('philosophy', tab)}
          onSelectMembers={(cls) => handleSelectView('members', cls)}
          onContact={() =>
            openContact(
              tx.defaultContactTopic,
              tx.contactBtn,
              tx.defaultContactTitle,
              tx.defaultContactSub
            )
          }
          onOperatorLicense={() =>
            openContact(tx.operatorTopic, tx.operatorBtn, tx.operatorTitle, tx.operatorSub)
          }
          onFranchise={() =>
            openContact(tx.franchiseTopic, tx.franchiseBtn, tx.franchiseTitle, tx.franchiseSub)
          }
          onToggleLeftMobile={() => setLeftDrawerOpen(true)}
          onToggleRightMobile={() => setRightDrawerOpen(true)}
        />

        {/* Dual Side Menus + Compact Center Stage */}
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-0 xl:gap-4 xl:px-4 xl:py-4">
          {/* Desktop LEFT Sidebar Menu */}
          <aside
            aria-label={tx.drawerLeft}
            className="no-print hidden w-[256px] shrink-0 overflow-y-auto rounded-sm border border-sky-200/20 bg-[#082447]/95 p-3 xl:block xl:max-h-[calc(100vh-5.5rem)] xl:sticky xl:top-20"
          >
            <LeftMenuPanel lang={lang} activeView={activeView} onSelect={handleSelectView} />
          </aside>

          {/* Center Main Content Area */}
          <main className="min-w-0 flex-1 overflow-hidden xl:rounded-sm xl:border xl:border-sky-200/20">
            {renderCenterContent()}
          </main>

          {/* Desktop RIGHT Sidebar Menu */}
          <aside
            aria-label={tx.drawerRight}
            className="no-print hidden w-[256px] shrink-0 overflow-y-auto rounded-sm border border-sky-200/20 bg-[#082447]/95 p-3 xl:block xl:max-h-[calc(100vh-5.5rem)] xl:sticky xl:top-20"
          >
            <RightMenuPanel lang={lang} activeView={activeView} onSelect={handleSelectView} />
          </aside>
        </div>

        {/* Mobile/Tablet Left Drawer */}
        {leftDrawerOpen ? (
          <div className="fixed inset-0 z-50 flex xl:hidden">
            <div className="relative h-full w-[82vw] max-w-[300px] overflow-y-auto bg-[#082447] p-4 shadow-2xl border-r border-sky-200/25">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-[#E0A324]">{tx.drawerLeft}</span>
                <button type="button" onClick={() => setLeftDrawerOpen(false)} aria-label={tx.close}>
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
              <LeftMenuPanel lang={lang} activeView={activeView} onSelect={handleSelectView} />
            </div>
            <div className="flex-1 bg-black/50" onClick={() => setLeftDrawerOpen(false)} />
          </div>
        ) : null}

        {/* Mobile/Tablet Right Drawer */}
        {rightDrawerOpen ? (
          <div className="fixed inset-0 z-50 flex justify-end xl:hidden">
            <div className="flex-1 bg-black/50" onClick={() => setRightDrawerOpen(false)} />
            <div className="relative h-full w-[82vw] max-w-[300px] overflow-y-auto bg-[#082447] p-4 shadow-2xl border-l border-sky-200/25">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-[#56C2D1]">{tx.drawerRight}</span>
                <button type="button" onClick={() => setRightDrawerOpen(false)} aria-label={tx.close}>
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
              <RightMenuPanel lang={lang} activeView={activeView} onSelect={handleSelectView} />
            </div>
          </div>
        ) : null}

        {/* Footer — Always displaying exact full company name */}
        <footer className="no-print border-t border-sky-200/20 bg-[#06162A] text-sky-100">
          <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-4 px-5 py-6 lg:flex-row lg:items-center lg:px-8">
            <div className="flex items-center gap-3">
              <span className="inline-block rounded-sm bg-white p-1.5 shadow-sm">
                <img
                  src={OFFICIAL_LOGO_URL}
                  alt="Lykke Global Studio Professional Training & Services Group LLC"
                  className="h-8 w-auto object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-base font-bold text-white">
                  Lykke Global Studio Professional Training &amp; Services Group LLC
                </p>
                <p className="text-[11px] text-sky-200/75">{tx.footerRights}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <a
                    href={`mailto:${ADMIN_EMAIL}`}
                    className="font-mono font-medium text-[#56C2D1] hover:text-[#E0A324] transition-colors"
                  >
                    {ADMIN_EMAIL}
                  </a>
                  <a
                    href={LIVE_CAMPUS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E0A324] hover:text-white transition-colors"
                  >
                    <span>campus.lykkeglobalgroup.com</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={EDU_PORTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#56C2D1] hover:text-white transition-colors"
                  >
                    <span>edu.lykkeglobalgroup.com</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => handleSelectView('legal')}
                className="inline-flex items-center gap-1 text-sky-200 hover:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#E0A324]" />
                <span>{tx.legalShort}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectView('other-commerce')}
                className="text-sky-200 hover:text-white"
              >
                Other Commerce
              </button>
              <button
                type="button"
                onClick={() => openContact(tx.defaultContactTopic, tx.contactBtn)}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2 font-bold text-[#071B33] hover:bg-[#ebb642]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{tx.contactBtn}</span>
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Interactive Modals */}
      <SignatureLab
        isOpen={isSignatureLabOpen}
        onClose={() => setIsSignatureLabOpen(false)}
        lang={lang}
        records={signatures}
        onIssue={(rec) => setSignatures((prev) => [rec, ...prev])}
        onDelete={(id) => setSignatures((prev) => prev.filter((r) => r.id !== id))}
      />

      <ProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        lang={lang}
        onAdd={(project) => setCustomProjects((prev) => [project, ...prev])}
      />

      <EquivalencyModal
        isOpen={isEquivalencyOpen}
        onClose={() => setIsEquivalencyOpen(false)}
        lang={lang}
        onSubmitRequest={(req) => setEquivalencies((prev) => [req, ...prev])}
      />

      <SubdomainInquiryModal
        project={inquiryProject}
        onClose={() => setInquiryProject(null)}
        lang={lang}
        onSubmitInquiry={(inq) => setInquiries((prev) => [inq, ...prev])}
      />

      <PlatformLicensingModal
        isOpen={platformModalState.open}
        initialMode={platformModalState.mode}
        onClose={() => setPlatformModalState((prev) => ({ ...prev, open: false }))}
        lang={lang}
        onSubmit={(req) => setPlatformRequests((prev) => [req, ...prev])}
      />

      <ContactModal
        isOpen={contactState.open}
        defaultTopic={contactState.topic}
        customTitle={contactState.title}
        customSubtitle={contactState.subtitle}
        actionType={contactState.actionType}
        onClose={() => setContactState((prev) => ({ ...prev, open: false }))}
        lang={lang}
        onSubmit={(sub) => setContactSubmissions((prev) => [sub, ...prev])}
      />
    </div>
  );
}
