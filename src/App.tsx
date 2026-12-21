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
  INITIAL_PROJECTS,
  LIVE_CAMPUS_URL,
  NM_GALLERY_IMAGES,
  OFFICIAL_LOGO_URL,
} from './data/initialProjects';
import { TRANSLATIONS } from './data/translations';
import { ENTERPRISE_DIVISIONS, type PaidCourseItem } from './data/lykkeCatalog';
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
  const allProjects = useMemo(() => [...customProjects, ...INITIAL_PROJECTS], [customProjects]);
  const groupProperties = useMemo(() => allProjects.filter((p) => p.status !== 'for_sale'), [allProjects]);
  const acquirableSubdomains = useMemo(() => allProjects.filter((p) => p.status === 'for_sale'), [allProjects]);
  const activeSubsite = useMemo(
    () => allProjects.find((p) => p.id === activeSubsiteId) ?? null,
    [allProjects, activeSubsiteId]
  );

  const openContact = (topic: string, actionType = 'Consulta General', title?: string, subtitle?: string) => {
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

  const handleBuyCourse = (course: PaidCourseItem) => {
    openContact(
      `${course.title} (${course.code}) — $${course.priceUsd} USD`,
      'Comprar Curso Automatizado',
      `Adquirir curso · $${course.priceUsd} USD`,
      'Completa tus datos para recibir acceso inmediato a tu curso automatizado certificado.'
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
                <p className="text-[11px] text-[#56C2D1]">
                  Es nombre comercial y marca comercial de: Lykke Global Studio Professional Training &amp; Services Group LLC
                </p>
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
                New Mexico, USA · Internacional
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white leading-[1.1] sm:text-4xl">
                {t.hero.headline}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-sky-100/90">
                Formación técnica y empresarial, certificaciones internacionales de calidad y lenguas (MCER A1–C2), firma electrónica B2 con código QR y divisiones comerciales globales desde un solo portal.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={LIVE_CAMPUS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  <span>Ingresar a la Plataforma</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectView('automated-courses')}
                  className="rounded-sm border border-[#56C2D1] bg-[#082447]/80 px-4 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                >
                  Cursos Automatizados ($50–$100)
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                src={ASSET_IMAGES.hero}
                alt="Estudiantes técnicos y de negocios en New Mexico, Estados Unidos"
                aspectClass="aspect-[16/9]"
                fallbackLabel="Lykke Global · New Mexico, USA"
                className="rounded-sm border border-sky-200/30 shadow-lg"
              />
              <p className="mt-1.5 text-[11px] font-serif italic text-sky-200/80">
                Formación técnica y empresarial proyectada desde New Mexico, Estados Unidos.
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
              <p className="mt-2 font-serif text-base font-semibold text-white">Cursos desde $50 y $100</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">Incluye Seguridad Ocupacional</p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('veritas-quality')}
              className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4 text-left hover:border-[#E0A324]"
            >
              <Award className="h-4 w-4 text-[#56C2D1]" />
              <p className="mt-2 font-serif text-base font-semibold text-white">Veritas International Board</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">Sello y certificación de calidad</p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('veritas-languages')}
              className="rounded-sm border border-sky-200/20 bg-[#082447]/85 p-4 text-left hover:border-[#E0A324]"
            >
              <Globe className="h-4 w-4 text-[#E0A324]" />
              <p className="mt-2 font-serif text-base font-semibold text-white">Veritas Lengues A1–C2</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">Desde $150 (A–B1) / $200 (B2–C2)</p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectView('electronic-signature', 'tech')}
              className="rounded-sm border border-[#E0A324]/50 bg-[#082447]/90 p-4 text-left hover:border-[#E0A324]"
            >
              <FileSignature className="h-4 w-4 text-[#E0A324]" />
              <p className="mt-2 font-serif text-base font-semibold text-white">Firma Electrónica</p>
              <p className="mt-0.5 text-[11px] text-sky-200/80">B2, Código QR y Avanzada</p>
            </button>
          </div>

          {/* User-Uploaded New Mexico Commerce & Heritage Showcase */}
          <div className="mt-8 border-t border-sky-200/20 pt-6">
            <div className="mb-4 flex items-center gap-2">
              <SunCrossMark size={20} />
              <h2 className="font-serif text-xl font-semibold text-white">
                Identidad Empresarial · New Mexico, Estados Unidos
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {NM_GALLERY_IMAGES.map((img) => (
                <article
                  key={img.src}
                  className="overflow-hidden rounded-sm border border-sky-200/20 bg-[#071F3D]"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="h-32 w-full object-cover"
                  />
                  <div className="p-2.5">
                    <p className="text-xs font-semibold text-[#E0A324]">{img.title}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-sky-100/80">{img.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (activeView === 'automated-courses') {
      return (
        <AutomatedCoursesView
          initialSelectedId={viewParam}
          onBuyCourse={handleBuyCourse}
          onAlliance={(topic) => openContact(topic, 'Añade alianza comercial para tu negocio')}
        />
      );
    }

    if (activeView === 'veritas-languages') {
      return (
        <VeritasLanguagesView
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
                Certificadora Internacional de Calidad
              </p>
              <h1 className="mt-1 font-serif text-3xl font-semibold text-white">
                Lykke Veritas International Board
              </h1>
              <p className="mt-2 text-sm text-sky-100/85">
                Acreditación de estándares de calidad, trazabilidad y excelencia operativa para empresas, instituciones educativas y comercios que desean destacar con nuestro sello oficial.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Comprar Certificación de Calidad',
                desc: 'Adquiere directamente la evaluación formal y derecho de uso del sello oficial Lykke Veritas International Board para tus instalaciones, servicios o productos.',
                cta: 'Comprar',
                action: 'Comprar Certificación de Calidad — Lykke Veritas International Board',
              },
              {
                title: 'Inicia Proceso de Evaluación',
                desc: 'Registra tu empresa para auditoría documental y operativa paso a paso con nuestro comité técnico evaluador.',
                cta: 'Adquiere el servicio',
                action: 'Iniciar Proceso de Evaluación — Lykke Veritas International Board',
              },
              {
                title: 'Proceso Básico Internacional',
                desc: '1) Solicitud y diagnóstico inicial → 2) Verificación documental y procesos → 3) Emisión del sello verificable con código QR por 2 años.',
                cta: 'Añade alianza comercial para tu negocio',
                action: 'Guía y Alianza de Calidad — Lykke Veritas International Board',
              },
            ].map((card) => (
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
      const div = ENTERPRISE_DIVISIONS.find((d) => d.id === divId) || ENTERPRISE_DIVISIONS[0];
      return (
        <section className="blue-cobalt-section px-5 py-9 lg:px-8">
          <div className="rounded-sm border border-[#E0A324]/45 bg-[#082447]/95 p-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#56C2D1]">
              <SunCrossMark size={18} />
              <span>{div.badge}</span>
            </div>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-white">{div.title}</h1>
            <p className="mt-2 text-base font-medium text-[#E0A324]">{div.tagline}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sky-100/90">
              {div.description}
            </p>
            <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-sky-100">
              {div.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#56C2D1]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openContact(div.title, div.primaryAction)}
                className="inline-flex items-center gap-2 rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>{div.primaryAction}</span>
              </button>
              <button
                type="button"
                onClick={() => openContact(div.title, div.secondaryAction)}
                className="inline-flex items-center gap-2 rounded-sm border border-[#56C2D1] px-5 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
              >
                <Handshake className="h-4 w-4" />
                <span>{div.secondaryAction}</span>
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
        { id: 'tech', label: 'Explicación técnica, respaldo y validez' },
        { id: 'b2', label: 'Adquirir Firma Electrónica B2' },
        { id: 'qr', label: 'Adquirir Firma Electrónica con QR' },
        { id: 'adv', label: 'Adquirir Firma Electrónica Avanzada' },
      ];

      return (
        <section className="blue-marine-section px-5 py-8 lg:px-8">
          <div className="border-b border-sky-200/20 pb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E0A324]">
              División de Seguridad y Respaldo Digital
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white">
              Adquiere tu Firma Electrónica
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">
              Emisión, respaldo criptográfico, código QR verificable y custodia internacional al precio más competitivo del mercado.
            </p>

            {/* 4 Submenu Tabs */}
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
                <article className="rounded-sm border border-sky-200/20 bg-[#082447]/90 p-5">
                  <h2 className="font-serif text-xl font-semibold text-[#E0A324]">
                    Explicación Técnica
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-sky-100/90">
                    Cada firma electrónica emitida bajo nuestro sistema genera una <strong>huella criptográfica SHA-256 única</strong> vinculada al titular, fecha y hora exacta de emisión (sello de tiempo). Cualquier alteración posterior del documento invalida la correspondencia, permitiendo verificar la integridad de forma inmediata.
                  </p>
                </article>
                <article className="rounded-sm border border-sky-200/20 bg-[#082447]/90 p-5">
                  <h2 className="font-serif text-xl font-semibold text-[#56C2D1]">
                    ¿Por qué necesitas nuestro respaldo?
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-sky-100/90">
                    Evita fraudes, suplantación de identidad y cuestionamientos sobre contratos, cartas o diplomas. Guardamos el registro de verificación y código QR en custodia segura para que clientes, empleadores o aliados validen tu firma en cualquier momento.
                  </p>
                </article>
                <article className="rounded-sm border border-[#E0A324]/45 bg-[#082447]/90 p-5">
                  <h2 className="font-serif text-xl font-semibold text-[#E0A324]">
                    Precio más competitivo del mercado internacional
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-sky-100/90">
                    Frente a proveedores tradicionales con costos elevados y trámites lentos, ofrecemos activación ágil en línea con tarifas altamente competitivas para personas, emprendedores, pymes y corporativos en múltiples países.
                  </p>
                </article>
                <article className="rounded-sm border border-sky-200/20 bg-[#082447]/90 p-5">
                  <h2 className="font-serif text-xl font-semibold text-[#56C2D1]">
                    Validez e interoperabilidad internacional
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-sky-100/90">
                    Alineada a principios internacionales de integridad y no repudio (documentos electrónicos y comercio transfronterizo), nuestra firma B2, QR y Avanzada aporta evidencia técnica verificable para acuerdos comerciales y académicos globales.
                  </p>
                </article>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openContact('Consulta Técnica — Firma Electrónica', 'Adquiere el servicio')}
                  className="rounded-sm bg-[#E0A324] px-5 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  Solicitar Asesoría / Cotización
                </button>
                <button
                  type="button"
                  onClick={() => setIsSignatureLabOpen(true)}
                  className="rounded-sm border border-[#56C2D1] px-5 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                >
                  Abrir Laboratorio de Emisión y Custodia QR
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  id: 'b2',
                  name: 'Firma Electrónica B2',
                  price: 'Desde $35 USD',
                  desc: 'Identidad digital verificable y huella criptográfica SHA-256 para respaldar contratos, cartas y expedientes.',
                },
                {
                  id: 'qr',
                  name: 'Firma Electrónica con Código QR',
                  price: 'Desde $49 USD',
                  desc: 'Sello QR instantáneo escaneable desde cualquier dispositivo para comprobar autenticidad y titularidad al instante.',
                },
                {
                  id: 'adv',
                  name: 'Firma Electrónica Avanzada',
                  price: 'Desde $79 USD',
                  desc: 'Respaldo corporativo ampliado con custodia extendida para gerencia, representaciones y convenios internacionales.',
                },
              ].map((item) => (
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
                      <span className="font-mono text-xs font-bold text-[#56C2D1]">{item.price}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-semibold text-white">{item.name}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openContact(`${item.name} (${item.price})`, 'Comprar')}
                    className="mt-5 w-full rounded-sm bg-[#E0A324] px-3 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
                  >
                    Adquirir {item.name}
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
      const meta: Record<string, { kicker: string; title: string; body: string; cta: string; img: string }> = {
        'business-school': {
          kicker: 'Formación Ejecutiva',
          title: 'Escuela de Negocios Lykke Global',
          body: 'Programas prácticos en dirección empresarial, finanzas, comercio internacional, ventas consultivas, emprendimiento e innovación para niveles operativos, medios y ejecutivos.',
          cta: 'Ingresar a la Escuela de Negocios',
          img: ASSET_IMAGES.hero,
        },
        'language-academy': {
          kicker: 'idiomas.lykkeglobal.com',
          title: 'Academia de Lenguas Lykke Global',
          body: 'Formación comunicativa en inglés, español, francés, italiano y portugués orientada a negocios, certificaciones A1–C2 y desempeño internacional.',
          cta: 'Solicitar inscripción en Idiomas',
          img: ASSET_IMAGES.academy,
        },
        'intensive-courses': {
          kicker: 'Modalidad Acelerada',
          title: 'Cursos Intensivos y Súper Intensivo',
          body: 'Rutas rápidas de especialización intensiva para profesionales y empresas que necesitan resultados verificables en semanas.',
          cta: 'Inscribirme en Curso Intensivo',
          img: ASSET_IMAGES.academy,
        },
        equivalency: {
          kicker: 'Reconocimiento de Experiencia',
          title: 'Adherirse y Equivalencias',
          body: 'Si cuentas con experiencia laboral, capacitación previa o estudios no finalizados, evaluamos tu trayectoria y equivalencias para optar a una credencial técnica oficial.',
          cta: 'Iniciar Estudio de Equivalencia',
          img: ASSET_IMAGES.certification,
        },
        'finish-education': {
          kicker: 'Continuidad Académica',
          title: 'Termina tu Formación y Profesionalización Empresarial',
          body: 'Completa tus metas académicas y ejecutivas combinando cursos modulares, acompañamiento virtual y acreditación de competencias.',
          cta: 'Recibir Asesoría Personalizada',
          img: ASSET_IMAGES.hero,
        },
        'acquire-credential': {
          kicker: 'Respaldo Documental',
          title: 'Adquiere tu Credencial Oficial',
          body: 'Credenciales digitales e impresas con código único verificable en línea, diseñadas para fortalecer tu hoja de vida y proyección internacional.',
          cta: 'Solicitar mi Credencial',
          img: ASSET_IMAGES.certification,
        },
        'intl-certification': {
          kicker: 'Acreditación Global',
          title: 'Certificación Internacional',
          body: 'Certificados de competencias laborales y especialización con respaldo internacional y consulta pública en nuestro registro de verificación QR.',
          cta: 'Comprar Certificación Internacional',
          img: ASSET_IMAGES.certification,
        },
        'apostille-certification': {
          kicker: 'Trámite Internacional',
          title: 'Certificación con Homologación y Apostilla',
          body: 'Gestión de respaldo internacional con opción a homologación académica y apostilla conforme a convenios internacionales vigentes.',
          cta: 'Consultar Homologación y Apostilla',
          img: ASSET_IMAGES.editorial,
        },
      };
      const m = meta[activeView];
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
                  onClick={() => openContact(m.title, 'Adquiere el servicio')}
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
                    Formulario Técnico de Equivalencias
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openContact(m.title, 'Añade alianza comercial para tu negocio')}
                    className="rounded-sm border border-[#56C2D1] px-4 py-2.5 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    Añade alianza comercial
                  </button>
                )}
              </div>
            </div>
            <div className="lg:col-span-5">
              <ImageFrame
                src={m.img}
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
              Software e IT · Activos Digitales
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white">
              Adquirir su Subdominio
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">
              Servicio tecnológico ofrecido por nuestra división de Software e IT: subdominios estratégicos reservados bajo lykkeglobal.com para desplegar tu proyecto, portal o marca comercial.
            </p>
          </div>

          <div className="mt-5 rounded-sm border border-[#E0A324]/60 bg-[#082447]/95 p-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E0A324]" />
              <p className="text-xs leading-relaxed text-sky-100/90">
                <strong className="text-[#E0A324]">Cláusula de Uso Aceptable y Derecho de Revocación:</strong>{' '}
                Lykke Global Studio Professional Training &amp; Services Group LLC se reserva el derecho de suspender o retirar cualquier subdominio asignado por mala utilización, spam, fines no legales que puedan causar problemas o mala imagen al dominio principal (lykkeglobal.com) o por falta de pago.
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
                    Adquirir su Subdominio
                  </button>
                  <button
                    type="button"
                    onClick={() => openContact(`Alianza comercial: ${project.fullDomain}`, 'Añade alianza comercial para tu negocio')}
                    className="rounded-sm border border-[#56C2D1] px-3 py-2 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    Alianza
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
            <h1 className="mt-1 font-serif text-3xl font-semibold text-white">
              Other Commerce
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-sky-100/85">
              Rama divisoria dedicada a iniciativas comerciales internacionales, representación de marcas, líneas especializadas y proyectos empresariales fuera de los catálogos estándar.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              {
                title: 'International Trade & Product Distribution',
                desc: 'Conexión comercial, distribución de mercancías y desarrollo de canales de venta entre América y Europa.',
                cta: 'Adquiere el servicio',
              },
              {
                title: 'Brand Representation & Private Label',
                desc: 'Representación comercial de firmas, productos especializados y desarrollo de marca privada para mercados emergentes.',
                cta: 'Adquiere el servicio',
              },
              {
                title: 'Special Commercial Projects & Sourcing',
                desc: 'Búsqueda de proveedores, negociación B2B y estructuración de operaciones comerciales bajo demanda.',
                cta: 'Comprar',
              },
              {
                title: 'Joint Ventures & New Market Entry',
                desc: 'Co-inversión operativa y apertura estratégica de nuevas unidades de negocio internacionales.',
                cta: 'Añade alianza comercial para tu negocio',
              },
            ].map((item) => (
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
                    onClick={() => openContact(`Alianza Other Commerce — ${item.title}`, 'Añade alianza comercial para tu negocio')}
                    className="rounded-sm border border-[#56C2D1] px-3 py-2 text-xs font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
                  >
                    Alianza comercial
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
              <h1 className="font-serif text-3xl font-semibold text-white">Portales del Grupo</h1>
              <p className="mt-1 text-xs text-sky-100/85">Divisiones y subdominios operativos de Lykke Global Group.</p>
            </div>
            <button
              type="button"
              onClick={() => setIsProjectModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
            >
              <Plus className="h-4 w-4" />
              <span>Añadir Proyecto</span>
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
                  <h2 className="mt-1 font-serif text-xl font-semibold text-white">{project.name[lang]}</h2>
                  <p className="mt-1.5 text-xs text-sky-100/80">{project.tagline[lang]}</p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveSubsiteId(project.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#E0A324] hover:text-white"
                  >
                    <span>Abrir portal</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  {project.id.startsWith('custom-') ? (
                    <button
                      type="button"
                      onClick={() => setCustomProjects((prev) => prev.filter((p) => p.id !== project.id))}
                      aria-label="Eliminar"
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
          onGoHome={() => handleSelectView('home')}
          onSelectPhilosophy={(tab) => handleSelectView('philosophy', tab)}
          onSelectMembers={(cls) => handleSelectView('members', cls)}
          onContact={() =>
            openContact(
              'Información general Lykke Global Group',
              'Contáctanos',
              'Contacta a Lykke Global Group',
              'Completa tus datos de contacto y mensaje para recibir atención personalizada.'
            )
          }
          onOperatorLicense={() =>
            openContact(
              'Adquirir Licencia Operadora para mi País',
              'Licencia Operadora Nacional',
              'Adquiere Licencia Operadora para tu País',
              'Representa y opera el ecosistema educativo, certificador y comercial de Lykke Global Group en tu país con respaldo internacional.'
            )
          }
          onFranchise={() =>
            openContact(
              'Adquirir Franquicia Lykke Global Group',
              'Franquicia Internacional',
              'Adquiere Franquicias Lykke Global',
              'Lleva un modelo probado de formación técnica, certificación de calidad, idiomas y servicios empresariales a tu ciudad.'
            )
          }
          onToggleLeftMobile={() => setLeftDrawerOpen(true)}
          onToggleRightMobile={() => setRightDrawerOpen(true)}
        />

        {/* Dual Side Menus + Compact Center Stage */}
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 gap-0 xl:gap-4 xl:px-4 xl:py-4">
          {/* Desktop LEFT Sidebar Menu */}
          <aside
            aria-label="Menú académico izquierdo"
            className="no-print hidden w-[256px] shrink-0 overflow-y-auto rounded-sm border border-sky-200/20 bg-[#082447]/95 p-3 xl:block xl:max-h-[calc(100vh-5.5rem)] xl:sticky xl:top-20"
          >
            <LeftMenuPanel activeView={activeView} onSelect={handleSelectView} />
          </aside>

          {/* Center Main Content Area */}
          <main className="min-w-0 flex-1 overflow-hidden xl:rounded-sm xl:border xl:border-sky-200/20">
            {renderCenterContent()}
          </main>

          {/* Desktop RIGHT Sidebar Menu */}
          <aside
            aria-label="Menú de divisiones derecho"
            className="no-print hidden w-[256px] shrink-0 overflow-y-auto rounded-sm border border-sky-200/20 bg-[#082447]/95 p-3 xl:block xl:max-h-[calc(100vh-5.5rem)] xl:sticky xl:top-20"
          >
            <RightMenuPanel activeView={activeView} onSelect={handleSelectView} />
          </aside>
        </div>

        {/* Mobile/Tablet Left Drawer */}
        {leftDrawerOpen ? (
          <div className="fixed inset-0 z-50 flex xl:hidden">
            <div className="relative h-full w-[82vw] max-w-[300px] overflow-y-auto bg-[#082447] p-4 shadow-2xl border-r border-sky-200/25">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-[#E0A324]">Menú Izquierdo</span>
                <button type="button" onClick={() => setLeftDrawerOpen(false)} aria-label="Cerrar">
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
              <LeftMenuPanel activeView={activeView} onSelect={handleSelectView} />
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
                <span className="text-xs font-bold text-[#56C2D1]">Menú Derecho</span>
                <button type="button" onClick={() => setRightDrawerOpen(false)} aria-label="Cerrar">
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
              <RightMenuPanel activeView={activeView} onSelect={handleSelectView} />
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
                <p className="text-[11px] text-sky-200/75">
                  © 2026 Lykke Global Group · New Mexico, Estados Unidos de América
                </p>
                <a
                  href={`mailto:${ADMIN_EMAIL}`}
                  className="mt-1 inline-block font-mono text-xs font-medium text-[#56C2D1] hover:text-[#E0A324] transition-colors"
                >
                  {ADMIN_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => handleSelectView('legal')}
                className="inline-flex items-center gap-1 text-sky-200 hover:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#E0A324]" />
                <span>Marco Legal</span>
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
                onClick={() =>
                  openContact('Información general Lykke Global Group', 'Contáctanos')
                }
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2 font-bold text-[#071B33] hover:bg-[#ebb642]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contáctanos</span>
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
