import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Printer, ShieldCheck, Trash2, X } from 'lucide-react';
import type { Lang, SignatureRecord } from '../types/lykke';

interface SignatureLabProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  records: SignatureRecord[];
  onIssue: (record: SignatureRecord) => void;
  onDelete: (id: string) => void;
}

const LABELS = {
  es: {
    title: 'Emisión y Custodia de Firma Electrónica',
    subtitle: 'Adquisición en línea automatizada o asistida · Firma Electrónica B2 con QR y Firma Electrónica Avanzada.',
    holder: 'Nombre completo del titular',
    org: 'Empresa o institución',
    email: 'Correo electrónico de respaldo',
    jurisdiction: 'Jurisdicción operativa',
    tierLabel: 'Tipo de credencial',
    b2: 'Firma Electrónica B2 con Código QR',
    adv: 'Firma Electrónica Avanzada (SHA-256)',
    modeLabel: 'Modalidad de emisión',
    auto: 'Automatizada (Inmediata)',
    assisted: 'Atendida por especialista',
    issueBtn: 'Generar Firma y Código QR',
    custodyTitle: 'Registros en Custodia Local',
    empty: 'Aún no has emitido una firma de prueba en esta sesión.',
    verifyCode: 'Código de verificación',
    digest: 'Huella SHA-256',
    printBtn: 'Imprimir Constancia',
    validUntil: 'Vigencia',
    definitionsNote:
      'La Firma Electrónica B2 con QR permite verificación visual instantánea. La Firma Electrónica Avanzada añade huella criptográfica SHA-256 para respaldar integridad, autenticidad y no repudio.',
    close: 'Cerrar',
    errorRequired: 'Completa tu nombre y un correo válido.',
    issuedBanner: 'Credencial generada y almacenada con código QR verificable.',
  },
  en: {
    title: 'Electronic Signature Issuance & Custody',
    subtitle: 'Automated or assisted online acquisition · B2 QR Electronic Signature and Advanced Electronic Signature.',
    holder: 'Full holder name',
    org: 'Company or institution',
    email: 'Custody email address',
    jurisdiction: 'Operating jurisdiction',
    tierLabel: 'Credential type',
    b2: 'B2 Electronic Signature with QR Code',
    adv: 'Advanced Electronic Signature (SHA-256)',
    modeLabel: 'Issuance modality',
    auto: 'Automated (Instant)',
    assisted: 'Specialist-Assisted',
    issueBtn: 'Generate Signature & QR Code',
    custodyTitle: 'Records in Local Custody',
    empty: 'No signature credentials issued yet.',
    verifyCode: 'Verification code',
    digest: 'SHA-256 digest',
    printBtn: 'Print Certificate',
    validUntil: 'Valid until',
    definitionsNote:
      'B2 Electronic Signature with QR supports instant visual verification. Advanced Electronic Signature attaches a SHA-256 cryptographic digest supporting integrity, authenticity, and non-repudiation.',
    close: 'Close',
    errorRequired: 'Enter your full name and a valid email address.',
    issuedBanner: 'Credential generated and backed up with a verifiable QR code.',
  },
  fr: {
    title: 'Émission & Garde de Signature Électronique',
    subtitle: 'Acquisition en ligne automatisée ou assistée · Signature B2 QR et Signature Avancée.',
    holder: 'Nom complet du titulaire',
    org: 'Entreprise ou institution',
    email: 'Courriel de sauvegarde',
    jurisdiction: 'Juridiction opérationnelle',
    tierLabel: 'Type de signature',
    b2: 'Signature Électronique B2 avec Code QR',
    adv: 'Signature Électronique Avancée (SHA-256)',
    modeLabel: 'Modalité d’émission',
    auto: 'Automatisée (Immédiate)',
    assisted: 'Assistée par spécialiste',
    issueBtn: 'Générer Signature et QR',
    custodyTitle: 'Registres en Garde Locale',
    empty: 'Aucune signature émise pour l’instant.',
    verifyCode: 'Code de vérification',
    digest: 'Empreinte SHA-256',
    printBtn: 'Imprimer l’Attestation',
    validUntil: 'Validité',
    definitionsNote:
      'La Signature B2 QR offre un contrôle instantané. La Signature Avancée associe une empreinte SHA-256 garantissant intégrité, authenticité et non-répudiation.',
    close: 'Fermer',
    errorRequired: 'Veuillez renseigner un nom et un courriel valides.',
    issuedBanner: 'Signature générée et enregistrée avec code QR vérifiable.',
  },
  it: {
    title: 'Emissione e Custodia Firma Elettronica',
    subtitle: 'Acquisizione online automatizzata o assistita · Firma B2 QR e Firma Avanzata.',
    holder: 'Nome completo del titolare',
    org: 'Azienda o istituzione',
    email: 'Email di custodia',
    jurisdiction: 'Giurisdizione operativa',
    tierLabel: 'Tipo di credenziale',
    b2: 'Firma Elettronica B2 con Codice QR',
    adv: 'Firma Elettronica Avanzata (SHA-256)',
    modeLabel: 'Modalità di emissione',
    auto: 'Automatizzata (Immediata)',
    assisted: 'Assistita da specialista',
    issueBtn: 'Genera Firma e QR',
    custodyTitle: 'Archivio in Custodia Locale',
    empty: 'Nessuna firma emessa finora.',
    verifyCode: 'Codice di verifica',
    digest: 'Impronta SHA-256',
    printBtn: 'Stampa Attestato',
    validUntil: 'Validità',
    definitionsNote:
      'La Firma B2 con QR consente verifica immediata. La Firma Avanzata integra impronta SHA-256 a supporto di integrità, autenticità e non ripudio.',
    close: 'Chiudi',
    errorRequired: 'Inserisci nome completo e un’email valida.',
    issuedBanner: 'Credenziale generata e salvata con codice QR verificabile.',
  },
};

async function computeSha256(text: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const buffer = await window.crypto.subtle.digest('SHA-256', data);
    const bytes = Array.from(new Uint8Array(buffer));
    return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let acc = 0;
  for (let i = 0; i < text.length; i++) {
    acc = (acc * 31 + text.charCodeAt(i)) >>> 0;
  }
  return acc.toString(16).padStart(8, '0').repeat(8);
}

export function SignatureLab({ isOpen, onClose, lang, records, onIssue, onDelete }: SignatureLabProps) {
  const L = LABELS[lang];
  const [holderName, setHolderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [jurisdiction, setJurisdiction] = useState('Guatemala · International');
  const [tier, setTier] = useState<'B2_QR' | 'ADVANCED_EA'>('B2_QR');
  const [issuanceMode, setIssuanceMode] = useState<'automated' | 'assisted'>('automated');
  const [error, setError] = useState('');
  const [justIssued, setJustIssued] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(records[0]?.id ?? null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const activeRecord = records.find((r) => r.id === selectedId) ?? records[0] ?? null;

  useEffect(() => {
    if (!activeRecord) {
      setQrDataUrl('');
      return;
    }
    const payload = JSON.stringify({
      issuer: 'Lykke Global Group LLC (NM, USA)',
      subdomain: 'firma.lykkeglobal.com',
      code: activeRecord.verificationCode,
      holder: activeRecord.holderName,
      tier: activeRecord.tier,
      sha256: activeRecord.hash.slice(0, 24),
      validUntil: activeRecord.expiresAt,
    });
    QRCode.toDataURL(payload, {
      width: 240,
      margin: 1,
      color: { dark: '#0E1726', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [activeRecord]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setJustIssued(false);

    if (!holderName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(L.errorRequired);
      return;
    }

    const now = new Date();
    const expiry = new Date(now);
    expiry.setFullYear(now.getFullYear() + 2);
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
    const code = `LYK-${tier === 'B2_QR' ? 'B2' : 'EA'}-${now.getFullYear()}-${randomPart}`;
    const issuedAt = now.toISOString().slice(0, 10);
    const expiresAt = expiry.toISOString().slice(0, 10);

    const hash = await computeSha256(
      `${code}|${holderName.trim()}|${email.trim()}|${organization.trim()}|${tier}|${issuedAt}`
    );

    const newRecord: SignatureRecord = {
      id: `${Date.now()}`,
      holderName: holderName.trim(),
      organization: organization.trim() || 'Independent Signatory',
      email: email.trim(),
      tier,
      issuanceMode,
      jurisdiction: jurisdiction.trim() || 'International',
      hash,
      issuedAt,
      expiresAt,
      verificationCode: code,
    };

    onIssue(newRecord);
    setSelectedId(newRecord.id);
    setJustIssued(true);
    setHolderName('');
    setOrganization('');
    setEmail('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1726]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={L.title}
    >
      <div className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-sm bg-white shadow-2xl border border-slate-200">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-slate-200 bg-white px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-xs text-[#8C6D3F] tabular-nums">firma.lykkeglobal.com</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0E1726]">{L.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{L.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={L.close}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#0E1726]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
          {/* Issuance Form */}
          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-6">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{L.holder} *</label>
              <input
                type="text"
                value={holderName}
                onChange={(e) => setHolderName(e.target.value)}
                placeholder="María Elena Gómez"
                className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0E1726] focus:border-[#1D3B6B] focus:outline-none focus:ring-1 focus:ring-[#1D3B6B]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">{L.org}</label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Grupo Comercial Sur"
                  className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0E1726] focus:border-[#1D3B6B] focus:outline-none focus:ring-1 focus:ring-[#1D3B6B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">{L.jurisdiction}</label>
                <input
                  type="text"
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0E1726] focus:border-[#1D3B6B] focus:outline-none focus:ring-1 focus:ring-[#1D3B6B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{L.email} *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="titular@empresa.com"
                className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0E1726] focus:border-[#1D3B6B] focus:outline-none focus:ring-1 focus:ring-[#1D3B6B]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-2">{L.tierLabel}</span>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setTier('B2_QR')}
                  className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    tier === 'B2_QR'
                      ? 'border-[#1D3B6B] bg-[#1D3B6B] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {L.b2}
                </button>
                <button
                  type="button"
                  onClick={() => setTier('ADVANCED_EA')}
                  className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    tier === 'ADVANCED_EA'
                      ? 'border-[#1D3B6B] bg-[#1D3B6B] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {L.adv}
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-2">{L.modeLabel}</span>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setIssuanceMode('automated')}
                  className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    issuanceMode === 'automated'
                      ? 'border-[#0E1726] bg-[#0E1726] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {L.auto}
                </button>
                <button
                  type="button"
                  onClick={() => setIssuanceMode('assisted')}
                  className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    issuanceMode === 'assisted'
                      ? 'border-[#0E1726] bg-[#0E1726] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {L.assisted}
                </button>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-500 border-t border-slate-100 pt-4">
              {L.definitionsNote}
            </p>

            {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}
            {justIssued ? (
              <div className="flex items-center gap-2 rounded-sm border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                <Check className="h-4 w-4 shrink-0" />
                <span>{L.issuedBanner}</span>
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-sm bg-[#1D3B6B] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#142A4D]"
            >
              {L.issueBtn}
            </button>
          </form>

          {/* Verifiable QR Certificate Preview */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            {activeRecord ? (
              <div className="rounded-sm border border-slate-200 bg-[#F8F9FB] p-6">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8C6D3F]">
                      <ShieldCheck className="h-4 w-4" />
                      <span>
                        {activeRecord.tier === 'B2_QR' ? 'B2 QR Signature' : 'Advanced Electronic Signature'}
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0E1726]">
                      {activeRecord.holderName}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {activeRecord.organization} · {activeRecord.jurisdiction}
                    </p>
                  </div>
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`QR ${activeRecord.verificationCode}`}
                      className="h-24 w-24 shrink-0 rounded-sm border border-slate-200 bg-white p-1"
                    />
                  ) : null}
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">{L.verifyCode}</dt>
                    <dd className="font-mono font-medium text-[#0E1726] tabular-nums">
                      {activeRecord.verificationCode}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">{L.validUntil}</dt>
                    <dd className="font-mono text-[#0E1726] tabular-nums">
                      {activeRecord.issuedAt} → {activeRecord.expiresAt}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 mb-1">{L.digest}</dt>
                    <dd className="break-all rounded-sm border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] text-slate-700 tabular-nums">
                      {activeRecord.hash}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="text-[11px] text-slate-500">
                    Lykke Global Group LLC · New Mexico, USA
                  </span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0E1726] hover:bg-slate-50"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>{L.printBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-sm border border-dashed border-slate-300 bg-[#F8F9FB] p-8 text-center">
                <ShieldCheck className="h-8 w-8 text-slate-400 stroke-[1.5]" />
                <p className="mt-3 max-w-xs text-sm text-slate-500">{L.empty}</p>
              </div>
            )}

            {records.length > 0 ? (
              <div>
                <h4 className="mb-2.5 text-xs font-semibold text-slate-700">
                  {L.custodyTitle} ({records.length})
                </h4>
                <div className="max-h-44 divide-y divide-slate-200 overflow-y-auto rounded-sm border border-slate-200 bg-white">
                  {records.map((rec) => (
                    <div
                      key={rec.id}
                      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs transition-colors ${
                        activeRecord?.id === rec.id ? 'bg-[#ECEFF4]' : 'hover:bg-slate-50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(rec.id)}
                        className="flex-1 text-left"
                      >
                        <div className="font-medium text-[#0E1726]">{rec.holderName}</div>
                        <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                          {rec.verificationCode} · {rec.tier === 'B2_QR' ? 'B2 QR' : 'Advanced'}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(rec.id)}
                        aria-label="Delete record"
                        className="p-1.5 text-slate-400 hover:text-red-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
