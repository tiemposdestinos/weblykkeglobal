import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Bitcoin,
  Check,
  Copy,
  CreditCard,
  Globe2,
  Landmark,
  Printer,
  Wallet,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';
import type { Lang } from '../types/lykke';

type PaymentMethod = 'paypal' | 'card' | 'crypto' | 'bank';

export interface PaymentOrder {
  id: string;
  reference: string;
  service: string;
  amountUsd: number;
  method: PaymentMethod;
  cryptoAsset?: 'USDT (TRC20)' | 'USDC (ERC20)' | 'BTC' | 'ETH';
  payerName: string;
  payerEmail: string;
  createdAt: string;
}

interface PaymentsDivisionProps {
  lang: Lang;
  onOpenSubdomain: () => void;
  orders: PaymentOrder[];
  onCreateOrder: (order: PaymentOrder) => void;
}

const COPY = {
  es: {
    kicker: 'División Financiera y Cobros Globales · pagos.lykkeglobal.com',
    title: 'Centro de Pagos Internacionales',
    subtitle:
      'Aceptamos pagos globales para cursos, certificaciones, credenciales, firma electrónica B2, licencias de subdominios y servicios comerciales mediante PayPal, tarjetas de débito y crédito, transferencias bancarias y criptomonedas.',
    methodsTitle: 'Métodos habilitados',
    methods: {
      paypal: { name: 'PayPal', desc: 'Pago instantáneo con cuenta PayPal o saldo internacional.' },
      card: { name: 'Tarjeta de Débito / Crédito', desc: 'Visa, Mastercard, American Express y pagos internacionales.' },
      crypto: { name: 'Criptomonedas', desc: 'USDT (TRC20), USDC (ERC20), Bitcoin (BTC) y Ethereum (ETH).' },
      bank: { name: 'Transferencia y Otros', desc: 'Transferencia bancaria SWIFT / ACH, depósito local o remesa.' },
    },
    formTitle: 'Generar Orden e Instrucciones de Pago',
    serviceLabel: 'Concepto o división',
    services: [
      'Curso técnico o especializado',
      'Estudio de equivalencia y credencial',
      'Firma Electrónica B2 con QR / Avanzada',
      'Acreditación Lykke Global Certification Board',
      'Licencia o compra de subdominio',
      'Servicios editoriales, empaque o consultoría',
    ],
    amountLabel: 'Monto en USD',
    payerName: 'Nombre completo o razón social',
    payerEmail: 'Correo para comprobante',
    cryptoLabel: 'Red / criptomoneda preferida',
    submit: 'Generar Orden con QR',
    receiptTitle: 'Orden de Pago Registrada',
    refLabel: 'Referencia única',
    copyBtn: 'Copiar',
    copied: 'Copiado',
    printBtn: 'Imprimir Orden',
    notice:
      'Esta pantalla genera la orden oficial e instrucciones verificables por QR. Para cobros en vivo con tarjeta o PayPal se vincula tu cuenta comercial sin solicitar ni almacenar datos de tarjeta en esta app.',
    openSub: 'Abrir pagos.lykkeglobal.com',
    errRequired: 'Ingresa un nombre, un correo válido y un monto mayor a 0.',
  },
  en: {
    kicker: 'Global Payments & Treasury Division · pagos.lykkeglobal.com',
    title: 'International Payments Center',
    subtitle:
      'Accept global payments for training, certifications, credentials, B2 electronic signatures, subdomain licenses, and commercial services via PayPal, debit/credit cards, bank wires, and cryptocurrencies.',
    methodsTitle: 'Accepted methods',
    methods: {
      paypal: { name: 'PayPal', desc: 'Instant global checkout via PayPal balance or linked account.' },
      card: { name: 'Debit / Credit Card', desc: 'Visa, Mastercard, American Express, and international cards.' },
      crypto: { name: 'Cryptocurrency', desc: 'USDT (TRC20), USDC (ERC20), Bitcoin (BTC), and Ethereum (ETH).' },
      bank: { name: 'Bank Wire & Other', desc: 'SWIFT / ACH international wire, local deposit, or remittance.' },
    },
    formTitle: 'Generate Payment Order & Instructions',
    serviceLabel: 'Service or division',
    services: [
      'Specialized or technical course',
      'Equivalency study & credential',
      'B2 QR / Advanced Electronic Signature',
      'Lykke Global Certification Board accreditation',
      'Subdomain license or acquisition',
      'Editorial, packaging, or advisory services',
    ],
    amountLabel: 'Amount (USD)',
    payerName: 'Full name or company',
    payerEmail: 'Receipt email address',
    cryptoLabel: 'Preferred network / asset',
    submit: 'Generate QR Payment Order',
    receiptTitle: 'Payment Order Generated',
    refLabel: 'Order reference',
    copyBtn: 'Copy',
    copied: 'Copied',
    printBtn: 'Print Order',
    notice:
      'This screen prepares your official order reference and QR code without collecting or storing sensitive card numbers in the browser. Connect your live merchant keys when ready to capture live funds.',
    openSub: 'Open pagos.lykkeglobal.com',
    errRequired: 'Enter a name, valid email, and an amount above 0.',
  },
  fr: {
    kicker: 'Division Paiements Globaux · pagos.lykkeglobal.com',
    title: 'Centre de Paiements Internationaux',
    subtitle:
      'Payez formations, accréditations, signatures B2 QR, licences de sous-domaines et services via PayPal, carte bancaire, virement ou cryptomonnaies.',
    methodsTitle: 'Moyens acceptés',
    methods: {
      paypal: { name: 'PayPal', desc: 'Paiement instantané avec compte PayPal.' },
      card: { name: 'Carte Débit / Crédit', desc: 'Visa, Mastercard et cartes internationales.' },
      crypto: { name: 'Cryptomonnaies', desc: 'USDT (TRC20), USDC (ERC20), BTC et ETH.' },
      bank: { name: 'Virement & Autres', desc: 'Virement SWIFT / ACH ou transfert local.' },
    },
    formTitle: 'Générer un Ordre de Paiement',
    serviceLabel: 'Service ou division',
    services: [
      'Formation technique ou spécialisée',
      'Étude d’équivalence et accréditation',
      'Signature Électronique B2 QR / Avancée',
      'Certification Lykke Global Certification Board',
      'Licence ou achat de sous-domaine',
      'Services éditoriaux ou conseil',
    ],
    amountLabel: 'Montant (USD)',
    payerName: 'Nom ou entreprise',
    payerEmail: 'Courriel de reçu',
    cryptoLabel: 'Réseau / actif',
    submit: 'Générer l’Ordre QR',
    receiptTitle: 'Ordre de Paiement Créé',
    refLabel: 'Référence',
    copyBtn: 'Copier',
    copied: 'Copié',
    printBtn: 'Imprimer',
    notice: 'Cet écran génère une référence de paiement sécurisée sans stocker de données de carte.',
    openSub: 'Ouvrir pagos.lykkeglobal.com',
    errRequired: 'Saisissez un nom, un courriel valide et un montant > 0.',
  },
  it: {
    kicker: 'Divisione Pagamenti Globali · pagos.lykkeglobal.com',
    title: 'Centro Pagamenti Internazionali',
    subtitle:
      'Paga corsi, certificazioni, firme B2 QR, licenze di sottodomini e servizi tramite PayPal, carte di debito/credito, bonifico e criptovalute.',
    methodsTitle: 'Metodi supportati',
    methods: {
      paypal: { name: 'PayPal', desc: 'Checkout istantaneo tramite conto PayPal.' },
      card: { name: 'Carta di Debito / Credito', desc: 'Visa, Mastercard, American Express e carte internazionali.' },
      crypto: { name: 'Criptovalute', desc: 'USDT (TRC20), USDC (ERC20), BTC ed ETH.' },
      bank: { name: 'Bonifico e Altro', desc: 'Bonifico internazionale SWIFT / ACH o deposito locale.' },
    },
    formTitle: 'Genera Ordine di Pagamento',
    serviceLabel: 'Servizio o divisione',
    services: [
      'Corso tecnico o specializzato',
      'Studio di equivalenza e credenziale',
      'Firma Elettronica B2 QR / Avanzata',
      'Accreditamento Lykke Global Certification Board',
      'Licenza o acquisto sottodominio',
      'Servizi editoriali o consulenza',
    ],
    amountLabel: 'Importo (USD)',
    payerName: 'Nome completo o azienda',
    payerEmail: 'Email per ricevuta',
    cryptoLabel: 'Rete / asset preferito',
    submit: 'Genera Ordine QR',
    receiptTitle: 'Ordine di Pagamento Generato',
    refLabel: 'Riferimento',
    copyBtn: 'Copia',
    copied: 'Copiato',
    printBtn: 'Stampa Ordine',
    notice: 'Questa schermata genera un ordine verificabile con QR senza raccogliere dati della carta.',
    openSub: 'Apri pagos.lykkeglobal.com',
    errRequired: 'Inserisci nome, email valida e importo > 0.',
  },
};

export function PaymentsDivision({
  lang,
  onOpenSubdomain,
  orders,
  onCreateOrder,
}: PaymentsDivisionProps) {
  const c = COPY[lang];
  const [method, setMethod] = useState<PaymentMethod>('paypal');
  const [cryptoAsset, setCryptoAsset] = useState<'USDT (TRC20)' | 'USDC (ERC20)' | 'BTC' | 'ETH'>('USDT (TRC20)');
  const [service, setService] = useState(c.services[0]);
  const [amountUsd, setAmountUsd] = useState('150');
  const [payerName, setPayerName] = useState('');
  const [payerEmail, setPayerEmail] = useState('');
  const [error, setError] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);
  const [activeOrder, setActiveOrder] = useState<PaymentOrder | null>(orders[0] ?? null);
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    setService(c.services[0]);
  }, [lang]);

  useEffect(() => {
    if (!activeOrder) {
      setQrDataUrl('');
      return;
    }
    const payload = JSON.stringify({
      entity: 'Lykke Global Group LLC (NM, USA)',
      portal: 'pagos.lykkeglobal.com',
      ref: activeOrder.reference,
      amountUsd: activeOrder.amountUsd,
      method: activeOrder.method,
      crypto: activeOrder.cryptoAsset,
      service: activeOrder.service,
    });
    QRCode.toDataURL(payload, {
      width: 220,
      margin: 1,
      color: { dark: '#0B1F3A', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [activeOrder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amountUsd);
    if (!payerName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payerEmail.trim()) || !numericAmount || numericAmount <= 0) {
      setError(c.errRequired);
      return;
    }
    setError('');
    const random = Math.random().toString(36).slice(2, 7).toUpperCase();
    const order: PaymentOrder = {
      id: `pay-${Date.now()}`,
      reference: `LYK-PAY-${new Date().getFullYear()}-${random}`,
      service,
      amountUsd: numericAmount,
      method,
      cryptoAsset: method === 'crypto' ? cryptoAsset : undefined,
      payerName: payerName.trim(),
      payerEmail: payerEmail.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onCreateOrder(order);
    setActiveOrder(order);
    setPayerName('');
    setPayerEmail('');
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 1800);
    });
  };

  const methodCards: Array<{
    key: PaymentMethod;
    icon: typeof Wallet;
    name: string;
    desc: string;
  }> = [
    { key: 'paypal', icon: Wallet, name: c.methods.paypal.name, desc: c.methods.paypal.desc },
    { key: 'card', icon: CreditCard, name: c.methods.card.name, desc: c.methods.card.desc },
    { key: 'crypto', icon: Bitcoin, name: c.methods.crypto.name, desc: c.methods.crypto.desc },
    { key: 'bank', icon: Landmark, name: c.methods.bank.name, desc: c.methods.bank.desc },
  ];

  return (
    <section id="payments" className="blue-cerulean-section border-t border-sky-200/15 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#E0A324]">{c.kicker}</p>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-white lg:text-[42px] leading-tight">
              {c.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-sky-100/90">{c.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onOpenSubdomain}
            className="inline-flex items-center gap-2 rounded-sm border border-sky-200/40 bg-[#0A2B52] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#E0A324] hover:text-[#E0A324] transition-colors whitespace-nowrap shrink-0"
          >
            <Globe2 className="h-3.5 w-3.5" />
            <span>{c.openSub}</span>
          </button>
        </div>

        {/* 4 Payment Channel Selectors */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methodCards.map(({ key, icon: Icon, name, desc }) => {
            const active = method === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMethod(key)}
                className={`flex flex-col items-start rounded-sm border p-5 text-left transition-all duration-150 ${
                  active
                    ? 'border-[#E0A324] bg-[#082447] text-white shadow-md'
                    : 'border-sky-200/20 bg-[#0C305B]/80 text-white hover:border-sky-200/50'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'text-[#E0A324]' : 'text-[#56C2D1]'}`} />
                <h3 className="mt-3 font-serif text-xl font-semibold text-white">{name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-sky-100/80">{desc}</p>
              </button>
            );
          })}
        </div>

        {/* Order Builder + QR Instruction Card */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-sm border border-sky-200/20 bg-[#0A274A]/90 p-6 text-white sm:p-8 lg:col-span-7"
          >
            <h3 className="font-serif text-2xl font-semibold text-white">{c.formTitle}</h3>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-sky-100">{c.serviceLabel}</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2.5 text-sm text-[#0B1F3A] focus:border-[#E0A324] focus:outline-none"
                >
                  {c.services.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-sky-100">{c.amountLabel}</label>
                <input
                  type="number"
                  min={1}
                  step="0.01"
                  value={amountUsd}
                  onChange={(e) => setAmountUsd(e.target.value)}
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3 py-2.5 font-mono text-sm tabular-nums text-[#0B1F3A] focus:border-[#E0A324] focus:outline-none"
                />
              </div>
            </div>

            {method === 'crypto' ? (
              <div>
                <label className="mb-1.5 block text-xs font-medium text-sky-100">{c.cryptoLabel}</label>
                <div className="flex flex-wrap gap-2">
                  {(['USDT (TRC20)', 'USDC (ERC20)', 'BTC', 'ETH'] as const).map((asset) => (
                    <button
                      key={asset}
                      type="button"
                      onClick={() => setCryptoAsset(asset)}
                      className={`rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors ${
                        cryptoAsset === asset
                          ? 'border-[#E0A324] bg-[#E0A324] text-[#071B33] font-semibold'
                          : 'border-sky-200/30 bg-[#0D3360] text-sky-100 hover:border-sky-200/60'
                      }`}
                    >
                      {asset}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-sky-100">{c.payerName} *</label>
                <input
                  type="text"
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="Nombre o empresa"
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#E0A324] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-sky-100">{c.payerEmail} *</label>
                <input
                  type="email"
                  value={payerEmail}
                  onChange={(e) => setPayerEmail(e.target.value)}
                  placeholder="correo@empresa.com"
                  className="w-full rounded-sm border border-sky-200/30 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#E0A324] focus:outline-none"
                />
              </div>
            </div>

            {error ? <p className="text-xs font-medium text-amber-300">{error}</p> : null}

            <p className="text-xs leading-relaxed text-sky-200/80">{c.notice}</p>

            <button
              type="submit"
              className="w-full rounded-sm bg-[#E0A324] px-5 py-3 text-sm font-semibold text-[#071B33] transition-colors hover:bg-[#ebb642]"
            >
              {c.submit}
            </button>
          </form>

          {/* Active Payment Order Card */}
          <div className="flex flex-col justify-between rounded-sm border border-[#D2E4F0] bg-white p-6 sm:p-8 lg:col-span-5">
            {activeOrder ? (
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-[#E4F0F8] pb-4">
                  <div>
                    <img
                      src={OFFICIAL_LOGO_URL}
                      alt="Lykke Global LLC"
                      className="logo-blend h-9 w-auto object-contain"
                    />
                    <p className="mt-2 text-xs font-semibold text-[#0B7C8C]">{c.receiptTitle}</p>
                  </div>
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={activeOrder.reference}
                      className="h-24 w-24 shrink-0 rounded-sm border border-[#D2E4F0] bg-white p-1"
                    />
                  ) : null}
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">{c.refLabel}</dt>
                    <dd className="flex items-center gap-2 font-mono font-medium text-[#0B1F3A] tabular-nums">
                      <span>{activeOrder.reference}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(activeOrder.reference)}
                        className="inline-flex items-center gap-1 rounded-sm border border-[#D2E4F0] px-1.5 py-0.5 text-[10px] text-[#0B4F7A] hover:bg-[#EEF6FC]"
                      >
                        {copiedRef ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copiedRef ? c.copied : c.copyBtn}
                      </button>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500">{c.serviceLabel}</dt>
                    <dd className="text-right font-medium text-[#0B1F3A]">{activeOrder.service}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500">Total</dt>
                    <dd className="font-mono text-lg font-semibold text-[#0B4F7A] tabular-nums">
                      ${activeOrder.amountUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500">Method</dt>
                    <dd className="font-medium text-[#0B1F3A] uppercase">
                      {activeOrder.method}
                      {activeOrder.cryptoAsset ? ` · ${activeOrder.cryptoAsset}` : ''}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500">Payer</dt>
                    <dd className="text-right text-slate-700">{activeOrder.payerName}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#E4F0F8] pt-4">
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {activeOrder.createdAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#0B4F7A] px-3 py-1.5 text-xs font-medium text-[#0B4F7A] hover:bg-[#0B4F7A] hover:text-white transition-colors"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>{c.printBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center py-10">
                <img
                  src={OFFICIAL_LOGO_URL}
                  alt="Lykke Global LLC"
                  className="logo-blend h-12 w-auto object-contain opacity-90"
                />
                <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-500">
                  PayPal · Visa / Mastercard · USDT / USDC / BTC / ETH · SWIFT / ACH
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
