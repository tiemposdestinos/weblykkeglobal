import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  CheckCircle2,
  Plus,
  Printer,
  QrCode,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { INITIAL_CERTIFICATIONS, OFFICIAL_LOGO_URL } from '../data/initialProjects';
import type { Lang, SignatureRecord } from '../types/lykke';
import { CertificationSeal } from './CertificationSeal';

export interface CredentialRecord {
  code: string;
  holderName: string;
  program: string;
  category: 'academic' | 'vocational' | 'equivalency' | 'signature' | 'corporate';
  level: string;
  country: string;
  issuedAt: string;
  validUntil: string;
  apostille: string;
  homologation: string;
  status: 'Verificada · Activa' | 'En Revisión';
  isCustom?: boolean;
}

export const INITIAL_CREDENTIALS: CredentialRecord[] = [
  {
    code: 'LG-CRED-2026-8841',
    holderName: 'Ana Lucía Herrera Méndez',
    program: 'Especialización Técnica en Gestión Comercial y Comercio Exterior',
    category: 'equivalency',
    level: 'Nivel Medio y Ejecutivo',
    country: 'Guatemala',
    issuedAt: '2026-01-18',
    validUntil: '2030-01-18',
    apostille: 'Opción Apostilla Disponible',
    homologation: 'Equivalencia Evaluada',
    status: 'Verificada · Activa',
  },
  {
    code: 'LG-CRED-2026-9012',
    holderName: 'Carlos Eduardo Morales Pérez',
    program: 'Certificación Vocacional en Panadería y Cocina Profesional',
    category: 'vocational',
    level: 'Especialidad Técnica',
    country: 'México',
    issuedAt: '2026-02-09',
    validUntil: '2029-02-09',
    apostille: 'Con Apostilla Internacional',
    homologation: 'Credencial Privada Sec. 1.2(q)',
    status: 'Verificada · Activa',
  },
  {
    code: 'LG-CRED-2026-9104',
    holderName: 'Sofía Valentina Rossi',
    program: 'Acreditación Multilingüe Ejecutiva (ES · EN · FR · IT)',
    category: 'academic',
    level: 'Ejecutivo Internacional',
    country: 'Italia',
    issuedAt: '2026-03-02',
    validUntil: '2029-03-02',
    apostille: 'Opción Apostilla Disponible',
    homologation: 'Respaldo Internacional',
    status: 'Verificada · Activa',
  },
];

interface CredentialVerifierProps {
  lang: Lang;
  initialQuery?: string;
  customCredentials: CredentialRecord[];
  signatures: SignatureRecord[];
  onAddCredential: (cred: CredentialRecord) => void;
  onRemoveCredential: (code: string) => void;
}

const COPY = {
  es: {
    kicker: 'Motor de Búsqueda y Validación · verify.lykkeglobal.com',
    title: 'Verificador Internacional de Credenciales y Códigos QR',
    subtitle:
      'Consulta en línea diplomas, certificados de competencias, equivalencias, sellos Lykke Global Certification Board y Firmas Electrónicas B2 ingresando el código, el nombre del titular o pegando los datos leídos de un código QR.',
    placeholder: 'Ej. LG-CRED-2026-8841, LGCB-2026-0148, nombre o texto del QR...',
    searchBtn: 'Verificar',
    quickSamples: 'Consultas de ejemplo:',
    registerBtn: 'Registrar nueva credencial',
    hideRegister: 'Ocultar formulario',
    noResults:
      'No encontramos un registro con ese criterio. Verifica el código o prueba con LG-CRED-2026-8841, LGCB-2026-0148 o un nombre registrado.',
    verifiedLabel: 'Credencial verificada en el registro oficial',
    codeLabel: 'Código único',
    holderLabel: 'Titular / Organización',
    programLabel: 'Programa / Estándar',
    levelLabel: 'Nivel / Tipo',
    countryLabel: 'Jurisdicción / País',
    validityLabel: 'Emisión y Vigencia',
    apostilleLabel: 'Apostilla',
    homologationLabel: 'Respaldo / Homologación',
    printBtn: 'Imprimir verificación',
    qrNote: 'Escanea este código QR para abrir el enlace directo de verificación.',
    formTitle: 'Emitir y registrar credencial en el buscador',
    fCode: 'Código de credencial (auto si lo dejas vacío)',
    fHolder: 'Nombre completo del titular *',
    fProgram: 'Diploma, curso o certificación *',
    fLevel: 'Nivel o categoría',
    fCountry: 'País',
    fApostille: 'Estado de apostilla',
    fSave: 'Publicar en el buscador',
    removeBtn: 'Eliminar',
    localNote:
      'Nota: las credenciales emitidas en esta sesión se guardan localmente en tu navegador. Podemos conectar este verificador a una base de datos en la nube para consultas públicas desde cualquier dispositivo.',
  },
  en: {
    kicker: 'Registry & Verification Engine · verify.lykkeglobal.com',
    title: 'International Credential & QR Verification Portal',
    subtitle:
      'Verify Lykke Global diplomas, competency credentials, equivalencies, Certification Board seals, and B2 electronic signatures by code, holder name, or pasted QR payload.',
    placeholder: 'e.g. LG-CRED-2026-8841, LGCB-2026-0148, name, or QR text...',
    searchBtn: 'Verify',
    quickSamples: 'Sample queries:',
    registerBtn: 'Register new credential',
    hideRegister: 'Hide form',
    noResults:
      'No matching record found. Try LG-CRED-2026-8841, LGCB-2026-0148, or a registered holder name.',
    verifiedLabel: 'Credential verified in registry',
    codeLabel: 'Unique code',
    holderLabel: 'Holder / Organization',
    programLabel: 'Program / Standard',
    levelLabel: 'Level / Type',
    countryLabel: 'Jurisdiction / Country',
    validityLabel: 'Issued & Valid Until',
    apostilleLabel: 'Apostille',
    homologationLabel: 'Backing / Equivalency',
    printBtn: 'Print verification sheet',
    qrNote: 'Scan this QR code to open the direct verification link.',
    formTitle: 'Issue & register a credential in the verifier',
    fCode: 'Credential code (auto if blank)',
    fHolder: 'Full holder name *',
    fProgram: 'Diploma, course, or certification *',
    fLevel: 'Level or category',
    fCountry: 'Country',
    fApostille: 'Apostille status',
    fSave: 'Publish to verifier',
    removeBtn: 'Remove',
    localNote:
      'Note: credentials registered in this session are stored locally in your browser. We can connect a cloud database anytime for global multi-device lookup.',
  },
  fr: {
    kicker: 'Moteur de Vérification · verify.lykkeglobal.com',
    title: 'Vérification Internationale des Accréditations & QR',
    subtitle:
      'Vérifiez les diplômes, certificats de compétences, sceaux LGCB et signatures B2 par code, nom du titulaire ou contenu QR.',
    placeholder: 'Ex. LG-CRED-2026-8841, LGCB-2026-0148, nom ou QR...',
    searchBtn: 'Vérifier',
    quickSamples: 'Exemples :',
    registerBtn: 'Enregistrer une accréditation',
    hideRegister: 'Masquer',
    noResults: 'Aucun résultat trouvé. Essayez LG-CRED-2026-8841 ou LGCB-2026-0148.',
    verifiedLabel: 'Accréditation vérifiée',
    codeLabel: 'Code unique',
    holderLabel: 'Titulaire',
    programLabel: 'Programme / Norme',
    levelLabel: 'Niveau',
    countryLabel: 'Pays',
    validityLabel: 'Émission et validité',
    apostilleLabel: 'Apostille',
    homologationLabel: 'Appui / Équivalence',
    printBtn: 'Imprimer la fiche',
    qrNote: 'Scannez ce QR pour ouvrir directement la vérification.',
    formTitle: 'Émettre une accréditation dans le moteur',
    fCode: 'Code (auto si vide)',
    fHolder: 'Nom complet *',
    fProgram: 'Diplôme ou certification *',
    fLevel: 'Niveau',
    fCountry: 'Pays',
    fApostille: 'Apostille',
    fSave: 'Publier',
    removeBtn: 'Supprimer',
    localNote: 'Les nouveaux enregistrements sont conservés localement dans le navigateur.',
  },
  it: {
    kicker: 'Motore di Verifica · verify.lykkeglobal.com',
    title: 'Verifica Internazionale di Credenziali e Codici QR',
    subtitle:
      'Verifica online diplomi, certificati di competenza, sigilli LGCB e firme elettroniche B2 tramite codice, nome o testo QR.',
    placeholder: 'Es. LG-CRED-2026-8841, LGCB-2026-0148, nome o QR...',
    searchBtn: 'Verifica',
    quickSamples: 'Esempi:',
    registerBtn: 'Registra credenziale',
    hideRegister: 'Nascondi',
    noResults: 'Nessun record trovato. Prova LG-CRED-2026-8841 o LGCB-2026-0148.',
    verifiedLabel: 'Credenziale verificata',
    codeLabel: 'Codice univoco',
    holderLabel: 'Titolare',
    programLabel: 'Programma / Standard',
    levelLabel: 'Livello',
    countryLabel: 'Paese',
    validityLabel: 'Emissione e validità',
    apostilleLabel: 'Apostilla',
    homologationLabel: 'Supporto / Equivalenza',
    printBtn: 'Stampa verifica',
    qrNote: 'Scansiona questo QR per aprire il link diretto di verifica.',
    formTitle: 'Registra una nuova credenziale nel motore',
    fCode: 'Codice (auto se vuoto)',
    fHolder: 'Nome completo *',
    fProgram: 'Diploma o certificazione *',
    fLevel: 'Livello',
    fCountry: 'Paese',
    fApostille: 'Apostilla',
    fSave: 'Pubblica',
    removeBtn: 'Rimuovi',
    localNote: 'Le credenziali aggiunte restano salvate localmente nel browser.',
  },
};

function normalizeQuery(input: string): string {
  const trimmed = input.trim();
  if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
    try {
      const parsed = JSON.parse(trimmed) as { code?: string; ref?: string };
      if (parsed.code) return parsed.code.trim().toLowerCase();
      if (parsed.ref) return parsed.ref.trim().toLowerCase();
    } catch {
      // fall through to raw search
    }
  }
  return trimmed.toLowerCase();
}

export function CredentialVerifier({
  lang,
  initialQuery = 'LG-CRED-2026-8841',
  customCredentials,
  signatures,
  onAddCredential,
  onRemoveCredential,
}: CredentialVerifierProps) {
  const c = COPY[lang];
  const [query, setQuery] = useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery);
  const [showRegister, setShowRegister] = useState(false);
  const [qrUrl, setQrUrl] = useState('');

  // Admin register form state
  const [fCode, setFCode] = useState('');
  const [fHolder, setFHolder] = useState('');
  const [fProgram, setFProgram] = useState('');
  const [fLevel, setFLevel] = useState('Especialización Técnica');
  const [fCountry, setFCountry] = useState('Guatemala');
  const [fApostille, setFApostille] = useState('Opción Apostilla Disponible');

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      setSubmittedQuery(initialQuery);
    }
  }, [initialQuery]);

  // Unified searchable index across credentials, LGCB board certificates, and live B2 signatures
  const unifiedIndex: CredentialRecord[] = useMemo(() => {
    const corpAsCreds: CredentialRecord[] = INITIAL_CERTIFICATIONS.map((cert) => ({
      code: cert.code,
      holderName: cert.companyName,
      program: cert.standard,
      category: 'corporate',
      level: cert.sector,
      country: cert.country,
      issuedAt: cert.issuedDate,
      validUntil: cert.validUntil,
      apostille: 'No aplica (Sello Empresarial)',
      homologation: 'Lykke Global Certification Board',
      status: 'Verificada · Activa',
    }));

    const sigAsCreds: CredentialRecord[] = signatures.map((sig) => ({
      code: sig.verificationCode,
      holderName: sig.holderName,
      program:
        sig.tier === 'B2_QR'
          ? 'Firma Electrónica B2 con Código QR'
          : 'Firma Electrónica Avanzada (SHA-256)',
      category: 'signature',
      level: sig.organization,
      country: sig.jurisdiction,
      issuedAt: sig.issuedAt,
      validUntil: sig.expiresAt,
      apostille: 'Verificación Criptográfica',
      homologation: `SHA-256: ${sig.hash.slice(0, 16)}…`,
      status: 'Verificada · Activa',
    }));

    return [...customCredentials, ...sigAsCreds, ...INITIAL_CREDENTIALS, ...corpAsCreds];
  }, [customCredentials, signatures]);

  const matches = useMemo(() => {
    const needle = normalizeQuery(submittedQuery);
    if (!needle) return unifiedIndex.slice(0, 1);
    return unifiedIndex.filter(
      (item) =>
        item.code.toLowerCase().includes(needle) ||
        item.holderName.toLowerCase().includes(needle) ||
        item.program.toLowerCase().includes(needle)
    );
  }, [submittedQuery, unifiedIndex]);

  const primaryMatch = matches[0] ?? null;

  useEffect(() => {
    if (!primaryMatch) {
      setQrUrl('');
      return;
    }
    const baseUrl =
      typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : 'https://verify.lykkeglobal.com';
    const verifyLink = `${baseUrl}?verify=${encodeURIComponent(primaryMatch.code)}#verify-credentials`;

    QRCode.toDataURL(verifyLink, {
      width: 220,
      margin: 1,
      color: { dark: '#0B1F3A', light: '#FFFFFF' },
    })
      .then(setQrUrl)
      .catch(() => setQrUrl(''));
  }, [primaryMatch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fHolder.trim() || !fProgram.trim()) return;
    const now = new Date();
    const exp = new Date(now);
    exp.setFullYear(now.getFullYear() + 3);
    const code =
      fCode.trim().toUpperCase() ||
      `LG-CRED-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCred: CredentialRecord = {
      code,
      holderName: fHolder.trim(),
      program: fProgram.trim(),
      category: 'academic',
      level: fLevel.trim() || 'Especialización',
      country: fCountry.trim() || 'International',
      issuedAt: now.toISOString().slice(0, 10),
      validUntil: exp.toISOString().slice(0, 10),
      apostille: fApostille.trim() || 'Opción Apostilla Disponible',
      homologation: 'Lykke Global Group LLC · New Mexico, EEUU',
      status: 'Verificada · Activa',
      isCustom: true,
    };
    onAddCredential(newCred);
    setQuery(code);
    setSubmittedQuery(code);
    setFCode('');
    setFHolder('');
    setFProgram('');
    setShowRegister(false);
  };

  return (
    <section
      id="verify-credentials"
      className="blue-cobalt-section border-t border-sky-200/15 py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E0A324]">
              <QrCode className="h-4 w-4" />
              <span>{c.kicker}</span>
            </div>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-white lg:text-[42px] leading-tight">
              {c.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-sky-100/90">{c.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowRegister((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E0A324] bg-[#082447] px-4 py-2.5 text-xs font-semibold text-[#E0A324] transition-colors hover:bg-[#E0A324] hover:text-[#071B33] whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{showRegister ? c.hideRegister : c.registerBtn}</span>
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={c.placeholder}
                className="w-full rounded-sm border border-sky-200/30 bg-white py-3.5 pl-12 pr-4 font-mono text-sm text-[#0B1F3A] shadow-sm focus:border-[#E0A324] focus:outline-none focus:ring-2 focus:ring-[#E0A324]/40"
              />
            </div>
            <button
              type="submit"
              className="rounded-sm bg-[#E0A324] px-8 py-3.5 text-sm font-semibold text-[#071B33] transition-colors hover:bg-[#ebb642] whitespace-nowrap"
            >
              {c.searchBtn}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-sky-200">
            <span>{c.quickSamples}</span>
            {['LG-CRED-2026-8841', 'LG-CRED-2026-9012', 'LGCB-2026-0148', 'Sofía'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setQuery(sample);
                  setSubmittedQuery(sample);
                }}
                className="rounded-sm border border-sky-200/25 bg-[#082447]/70 px-2.5 py-1 font-mono text-[11px] text-sky-100 hover:border-[#E0A324] hover:text-white"
              >
                {sample}
              </button>
            ))}
          </div>
        </form>

        {/* Optional Admin Registration Form */}
        {showRegister ? (
          <form
            onSubmit={handleRegisterSubmit}
            className="mt-8 space-y-4 rounded-sm border border-[#E0A324]/40 bg-[#082447]/90 p-6 sm:p-8"
          >
            <h3 className="font-serif text-2xl font-semibold text-white">{c.formTitle}</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs text-sky-200">{c.fCode}</label>
                <input
                  type="text"
                  value={fCode}
                  onChange={(e) => setFCode(e.target.value)}
                  placeholder="LG-CRED-2026-XXXX"
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2 font-mono text-xs text-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-sky-200">{c.fHolder}</label>
                <input
                  type="text"
                  required
                  value={fHolder}
                  onChange={(e) => setFHolder(e.target.value)}
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2 text-xs text-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-sky-200">{c.fCountry}</label>
                <input
                  type="text"
                  value={fCountry}
                  onChange={(e) => setFCountry(e.target.value)}
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2 text-xs text-[#0B1F3A] focus:outline-none"
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs text-sky-200">{c.fProgram}</label>
                <input
                  type="text"
                  required
                  value={fProgram}
                  onChange={(e) => setFProgram(e.target.value)}
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2 text-xs text-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-sky-200">{c.fLevel}</label>
                <input
                  type="text"
                  value={fLevel}
                  onChange={(e) => setFLevel(e.target.value)}
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2 text-xs text-[#0B1F3A] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-sky-200">{c.fApostille}</label>
                <input
                  type="text"
                  value={fApostille}
                  onChange={(e) => setFApostille(e.target.value)}
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2 text-xs text-[#0B1F3A] focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-[11px] text-sky-200/80">{c.localNote}</p>
              <button
                type="submit"
                className="rounded-sm bg-[#18A5B5] px-5 py-2.5 text-xs font-semibold text-[#071B33] hover:bg-[#3cb9c7]"
              >
                {c.fSave}
              </button>
            </div>
          </form>
        ) : null}

        {/* Verified Result Display */}
        <div className="mt-10">
          {primaryMatch ? (
            <div className="rounded-sm border-2 border-[#E0A324]/70 bg-white p-6 text-[#0B1F3A] shadow-xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src={OFFICIAL_LOGO_URL}
                    alt="Lykke Global LLC"
                    className="h-11 w-auto object-contain"
                  />
                  <div className="hidden h-8 w-px bg-slate-200 sm:block" />
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0B7C8C]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{c.verifiedLabel}</span>
                  </div>
                </div>
                <CertificationSeal size={74} className="shrink-0" />
              </div>

              <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
                <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{c.codeLabel}</dt>
                    <dd className="mt-0.5 font-mono text-base font-semibold text-[#0B4F7A] tabular-nums">
                      {primaryMatch.code}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{c.countryLabel}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">
                      {primaryMatch.country}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] font-medium text-slate-500">{c.holderLabel}</dt>
                    <dd className="mt-0.5 font-serif text-3xl font-semibold text-[#0B1F3A]">
                      {primaryMatch.holderName}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[11px] font-medium text-slate-500">{c.programLabel}</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[#0B4F7A]">
                      {primaryMatch.program}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{c.levelLabel}</dt>
                    <dd className="mt-0.5 text-xs font-medium text-slate-700">{primaryMatch.level}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{c.validityLabel}</dt>
                    <dd className="mt-0.5 font-mono text-xs font-medium text-slate-700 tabular-nums">
                      {primaryMatch.issuedAt} → {primaryMatch.validUntil}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{c.apostilleLabel}</dt>
                    <dd className="mt-0.5 text-xs font-medium text-slate-700">{primaryMatch.apostille}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium text-slate-500">{c.homologationLabel}</dt>
                    <dd className="mt-0.5 text-xs font-medium text-slate-700">
                      {primaryMatch.homologation}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col items-center justify-center rounded-sm border border-slate-200 bg-[#F5FAFE] p-5 text-center lg:col-span-4">
                  {qrUrl ? (
                    <img
                      src={qrUrl}
                      alt={`QR ${primaryMatch.code}`}
                      className="h-36 w-36 rounded-sm border border-slate-200 bg-white p-1.5"
                    />
                  ) : null}
                  <p className="mt-3 text-[11px] leading-relaxed text-slate-600">{c.qrNote}</p>
                  <div className="no-print mt-4 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#0B4F7A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B7C8C]"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      <span>{c.printBtn}</span>
                    </button>
                    {primaryMatch.isCustom ? (
                      <button
                        type="button"
                        onClick={() => onRemoveCredential(primaryMatch.code)}
                        aria-label={c.removeBtn}
                        className="inline-flex items-center justify-center rounded-sm border border-red-200 bg-white px-2.5 py-2 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>

              {matches.length > 1 ? (
                <div className="no-print mt-6 border-t border-slate-200 pt-4">
                  <p className="mb-2 text-xs font-semibold text-slate-500">
                    Otros resultados ({matches.length - 1}):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matches.slice(1, 6).map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setQuery(item.code);
                          setSubmittedQuery(item.code);
                        }}
                        className="rounded-sm border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-[#0B1F3A] hover:border-[#0B7C8C]"
                      >
                        <span className="font-mono font-semibold text-[#0B4F7A]">{item.code}</span> ·{' '}
                        {item.holderName}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-sky-200/35 bg-[#082447]/60 p-10 text-center">
              <ShieldCheck className="h-8 w-8 text-[#E0A324]" />
              <p className="mt-3 max-w-lg text-sm text-sky-100">{c.noResults}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
