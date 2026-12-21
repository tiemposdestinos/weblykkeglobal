import { useState } from 'react';
import { AlertTriangle, Check, X } from 'lucide-react';
import type { Lang, ProjectSubdomain, SubdomainInquiry } from '../types/lykke';

interface SubdomainInquiryModalProps {
  project: ProjectSubdomain | null;
  onClose: () => void;
  lang: Lang;
  onSubmitInquiry: (inquiry: SubdomainInquiry) => void;
}

const COPY = {
  es: {
    title: 'Adquirir su Subdominio',
    fullName: 'Nombre completo',
    email: 'Correo electrónico',
    org: 'Empresa o firma',
    intent: 'Modalidad de adquisición',
    purchase: 'Adquisición de licencia exclusiva del subdominio',
    annual: 'Plan de uso comercial anual',
    partnership: 'Alianza operativa con el grupo',
    offer: 'Oferta o presupuesto estimado (USD)',
    msg: 'Uso previsto del subdominio',
    policyTitle: 'Cláusula de Uso Aceptable y Derecho de Revocación',
    policyText:
      'Lykke Global Professional Studio Training & Services Group LLC se reserva el derecho de suspender o retirar el subdominio asignado por mala utilización, envío de spam, fines ilegales o no autorizados que puedan causar problemas o mala imagen al dominio principal (lykkeglobal.com) o al grupo empresarial, así como por falta de pago.',
    acceptPolicy: 'Acepto las condiciones de uso aceptable y derecho de revocación.',
    submit: 'Solicitar Adquisición',
    done: 'Tu solicitud para adquirir el subdominio fue registrada. La administración de Lykke Global revisará tu propuesta.',
    error: 'Completa nombre, correo válido y acepta las condiciones de uso.',
  },
  en: {
    title: 'Acquire Your Subdomain',
    fullName: 'Full name',
    email: 'Email address',
    org: 'Company or firm',
    intent: 'Acquisition modality',
    purchase: 'Exclusive subdomain license acquisition',
    annual: 'Annual commercial usage plan',
    partnership: 'Group operational partnership',
    offer: 'Estimated offer or budget (USD)',
    msg: 'Intended use of the subdomain',
    policyTitle: 'Acceptable Use & Revocation Notice',
    policyText:
      'Lykke Global Professional Studio Training & Services Group LLC reserves the right to suspend or revoke any assigned subdomain for misuse, spam, illegal or unlawful purposes that may cause issues or damage the reputation of the main domain (lykkeglobal.com) or the corporate group, or for non-payment.',
    acceptPolicy: 'I accept the acceptable use policy and revocation rights.',
    submit: 'Submit Acquisition Request',
    done: 'Your subdomain acquisition request has been saved for review by Lykke Global management.',
    error: 'Enter your full name, a valid email, and accept the usage terms.',
  },
  fr: {
    title: 'Acquérir votre Sous-domaine',
    fullName: 'Nom complet',
    email: 'Courriel',
    org: 'Entreprise',
    intent: 'Modalité d’acquisition',
    purchase: 'Acquisition de licence exclusive du sous-domaine',
    annual: 'Plan d’usage commercial annuel',
    partnership: 'Partenariat opérationnel',
    offer: 'Offre estimée (USD)',
    msg: 'Utilisation prévue du sous-domaine',
    policyTitle: 'Clause d’Utilisation Acceptable et Révocation',
    policyText:
      'Lykke Global Professional Studio Training & Services Group LLC se réserve le droit de retirer tout sous-domaine attribué en cas de mauvaise utilisation, spam, usage illégal portant atteinte à l’image du domaine principal (lykkeglobal.com) ou en cas de non-paiement.',
    acceptPolicy: 'J’accepte les conditions d’utilisation et le droit de révocation.',
    submit: 'Demander l’Acquisition',
    done: 'Votre demande d’acquisition a été enregistrée.',
    error: 'Veuillez saisir un nom, un courriel valide et accepter les conditions.',
  },
  it: {
    title: 'Acquisisci il tuo Sottodominio',
    fullName: 'Nome completo',
    email: 'Email',
    org: 'Azienda',
    intent: 'Modalità di acquisizione',
    purchase: 'Acquisizione licenza esclusiva del sottodominio',
    annual: 'Piano d’uso commerciale annuale',
    partnership: 'Partnership operativa',
    offer: 'Offerta stimata (USD)',
    msg: 'Uso previsto del sottodominio',
    policyTitle: 'Clausola di Uso Accettabile e Revoca',
    policyText:
      'Lykke Global Professional Studio Training & Services Group LLC si riserva il diritto di rimuovere il sottodominio assegnato in caso di uso improprio, spam, scopi illegali o lesivi dell’immagine del dominio principale (lykkeglobal.com), nonché per mancato pagamento.',
    acceptPolicy: 'Accetto le condizioni di utilizzo e il diritto di revoca.',
    submit: 'Richiedi Acquisizione',
    done: 'La tua richiesta di acquisizione è stata salvata.',
    error: 'Inserisci nome, email valida e accetta le condizioni.',
  },
};

export function SubdomainInquiryModal({
  project,
  onClose,
  lang,
  onSubmitInquiry,
}: SubdomainInquiryModalProps) {
  const c = COPY[lang];
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [intent, setIntent] = useState<SubdomainInquiry['intent']>('purchase');
  const [offerUsd, setOfferUsd] = useState(project?.priceUsd ? String(project.priceUsd) : '');
  const [message, setMessage] = useState('');
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!project) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !acceptedPolicy) {
      setError(c.error);
      return;
    }
    onSubmitInquiry({
      id: `inq-${Date.now()}`,
      subdomain: project.fullDomain,
      fullName: fullName.trim(),
      email: email.trim(),
      organization: organization.trim(),
      intent,
      offerUsd: offerUsd.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString().slice(0, 10),
    });
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setAcceptedPolicy(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06162A]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-sm border border-slate-200 bg-white shadow-2xl text-[#0B1F3A]">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <p className="font-mono text-xs text-[#8C6D3F]">{project.fullDomain}</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0E1726]">{c.title}</h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
              <Check className="h-6 w-6" />
            </div>
            <p className="mt-4 text-sm text-[#0E1726]">{c.done}</p>
            <p className="mt-2 font-mono text-xs text-[#0B4F7A]">
              president@lykkeglobalgroup.com · admin@lykkeglobalgroup.com
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-sm bg-[#0B4F7A] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0B7C8C]"
              >
                OK
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.fullName} *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.email} *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.org}</label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.offer}</label>
                <input
                  type="number"
                  value={offerUsd}
                  onChange={(e) => setOfferUsd(e.target.value)}
                  placeholder={project.priceUsd ? String(project.priceUsd) : '4500'}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.intent}</label>
              <select
                value={intent}
                onChange={(e) => setIntent(e.target.value as SubdomainInquiry['intent'])}
                className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
              >
                <option value="purchase">{c.purchase}</option>
                <option value="lease">{c.annual}</option>
                <option value="partnership">{c.partnership}</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.msg}</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
              />
            </div>

            {/* Acceptable Use & Subdomain Revocation Policy */}
            <div className="rounded-sm border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold text-amber-900">{c.policyTitle}</p>
                  <p className="mt-1 leading-relaxed text-amber-900/90">{c.policyText}</p>
                </div>
              </div>
              <label className="mt-3 flex items-start gap-2 cursor-pointer font-medium">
                <input
                  type="checkbox"
                  checked={acceptedPolicy}
                  onChange={(e) => setAcceptedPolicy(e.target.checked)}
                  className="mt-0.5 accent-[#0B4F7A]"
                />
                <span>{c.acceptPolicy}</span>
              </label>
            </div>

            {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                type="submit"
                className="rounded-sm bg-[#E0A324] px-5 py-2.5 text-sm font-semibold text-[#071B33] hover:bg-[#ebb642]"
              >
                {c.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
