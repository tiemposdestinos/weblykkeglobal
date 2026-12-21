import { useEffect, useState } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';
import { PORTAL_TEXT } from '../data/localizedCatalog';
import type { Lang } from '../types/lykke';

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  topic: string;
  actionType: string;
  message: string;
  submittedAt: string;
}

interface ContactModalProps {
  isOpen: boolean;
  defaultTopic?: string;
  customTitle?: string;
  customSubtitle?: string;
  actionType?: string;
  onClose: () => void;
  lang: Lang;
  onSubmit: (submission: ContactSubmission) => void;
}

const PRESIDENT_EMAIL = 'president@lykkeglobalgroup.com';
const ADMIN_EMAIL = 'admin@lykkeglobalgroup.com';

const COPY = {
  es: {
    title: 'Contacta a Lykke Global Group',
    subtitle: 'Completa tus datos de contacto y nuestro equipo ejecutivo atenderá tu solicitud.',
    name: 'Nombre completo o empresa',
    email: 'Correo electrónico (para respuesta)',
    phone: 'Teléfono',
    whatsapp: 'WhatsApp',
    address: 'Dirección completa (ciudad, país y dirección)',
    topic: 'División o asunto',
    message: 'Mensaje o detalles de tu solicitud',
    messagePlaceholder: 'Indica qué curso, servicio, certificación, licencia o alianza comercial te interesa...',
    submit: 'Registrar y Enviar Solicitud',
    cancel: 'Cancelar',
    doneTitle: 'Solicitud lista para envío',
    doneBody:
      'Tu información quedó registrada correctamente. Pulsa el botón de abajo para abrir tu gestor de correo con el mensaje prellenado listo para enviar.',
    openMailBtn: 'Enviar ahora por correo electrónico',
    err: 'Por favor completa nombre, correo válido, teléfono o WhatsApp, dirección y mensaje.',
  },
  en: {
    title: 'Contact Lykke Global Group',
    subtitle: 'Complete your contact information and our executive team will respond.',
    name: 'Full name or company',
    email: 'Reply email address',
    phone: 'Phone number',
    whatsapp: 'WhatsApp',
    address: 'Full address (street, city, country)',
    topic: 'Division or subject',
    message: 'Message or request details',
    messagePlaceholder: 'Tell us which course, service, certification, license, or partnership you need...',
    submit: 'Submit Request',
    cancel: 'Cancel',
    doneTitle: 'Request ready to send',
    doneBody:
      'Your request has been saved. Click below to open your email app with the full message pre-filled and ready to dispatch.',
    openMailBtn: 'Open email app to send',
    err: 'Please fill in your name, a valid email, phone/WhatsApp, address, and message.',
  },
  fr: {
    title: 'Contacter Lykke Global Group',
    subtitle: 'Renseignez vos coordonnées afin que notre équipe vous réponde.',
    name: 'Nom complet ou entreprise',
    email: 'Courriel de réponse',
    phone: 'Téléphone',
    whatsapp: 'WhatsApp',
    address: 'Adresse complète (ville, pays)',
    topic: 'Division ou objet',
    message: 'Message',
    messagePlaceholder: 'Décrivez votre demande...',
    submit: 'Envoyer la Demande',
    cancel: 'Annuler',
    doneTitle: 'Demande prête à être envoyée',
    doneBody: 'Vos informations sont enregistrées. Cliquez ci-dessous pour envoyer via votre messagerie.',
    openMailBtn: 'Envoyer par e-mail',
    err: 'Veuillez remplir tous les champs obligatoires.',
  },
  it: {
    title: 'Contatta Lykke Global Group',
    subtitle: 'Compila i tuoi recapiti per ricevere risposta dal nostro team esecutivo.',
    name: 'Nome completo o azienda',
    email: 'Email di risposta',
    phone: 'Telefono',
    whatsapp: 'WhatsApp',
    address: 'Indirizzo completo (città, paese)',
    topic: 'Divisione o oggetto',
    message: 'Messaggio',
    messagePlaceholder: 'Descrivi la tua richiesta...',
    submit: 'Invia Richiesta',
    cancel: 'Annulla',
    doneTitle: 'Richiesta pronta per l’invio',
    doneBody: 'I tuoi dati sono stati registrati. Clicca qui sotto per aprire il tuo client email.',
    openMailBtn: 'Invia via email',
    err: 'Compila tutti i campi obbligatori.',
  },
};

export function ContactModal({
  isOpen,
  defaultTopic,
  customTitle,
  customSubtitle,
  actionType = 'Consulta General',
  onClose,
  lang,
  onSubmit,
}: ContactModalProps) {
  const c = COPY[lang];
  const tx = PORTAL_TEXT[lang];
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [topic, setTopic] = useState(defaultTopic || tx.defaultContactTopic);
  const [message, setMessage] = useState('');
  const [lastPayload, setLastPayload] = useState<ContactSubmission | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTopic(defaultTopic || tx.defaultContactTopic);
      setLastPayload(null);
      setError('');
    }
  }, [isOpen, defaultTopic, tx.defaultContactTopic]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      (!phone.trim() && !whatsapp.trim()) ||
      !address.trim() ||
      !message.trim()
    ) {
      setError(c.err);
      return;
    }

    const submission: ContactSubmission = {
      id: `cnt-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      address: address.trim(),
      topic: topic.trim(),
      actionType,
      message: message.trim(),
      submittedAt: new Date().toISOString().slice(0, 10),
    };

    onSubmit(submission);
    setLastPayload(submission);
    setError('');
    setFullName('');
    setEmail('');
    setPhone('');
    setWhatsapp('');
    setAddress('');
    setMessage('');
  };

  const buildMailtoHref = (data: ContactSubmission, target: string, cc: string) => {
    const subject = encodeURIComponent(`[Lykke Global · ${data.actionType}] ${data.topic}`);
    const body = encodeURIComponent(
      `Solicitud recibida desde lykkeglobal.com\n\n` +
        `Tipo de solicitud: ${data.actionType}\n` +
        `Asunto / División: ${data.topic}\n` +
        `Nombre / Empresa: ${data.fullName}\n` +
        `Correo de respuesta: ${data.email}\n` +
        `Teléfono: ${data.phone || 'N/A'}\n` +
        `WhatsApp: ${data.whatsapp || 'N/A'}\n` +
        `Dirección: ${data.address}\n\n` +
        `Mensaje:\n${data.message}\n`
    );
    return `mailto:${target}?cc=${cc}&subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06162A]/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={customTitle || c.title}
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#D2E4F0] bg-white text-[#0B1F3A] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Lykke Global Group"
              className="hidden h-9 w-auto object-contain sm:block"
            />
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#0B1F3A] sm:text-2xl">
                {customTitle || c.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">{customSubtitle || c.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={c.cancel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Official Institutional Emails Bar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-slate-200 bg-[#EEF6FC] px-6 py-2.5 text-[11px] text-[#0B1F3A]">
          <span className="font-semibold text-[#0B4F7A]">{tx.officialEmails}</span>
          <a
            href={`mailto:${PRESIDENT_EMAIL}`}
            className="font-mono font-semibold text-[#0B4F7A] underline underline-offset-2 hover:text-[#0B7C8C]"
          >
            {PRESIDENT_EMAIL}
          </a>
          <span className="text-slate-400">·</span>
          <a
            href={`mailto:${ADMIN_EMAIL}`}
            className="font-mono font-semibold text-[#0B4F7A] underline underline-offset-2 hover:text-[#0B7C8C]"
          >
            {ADMIN_EMAIL}
          </a>
        </div>

        {lastPayload ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0B1F3A]">{c.doneTitle}</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{c.doneBody}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <a
                href={buildMailtoHref(lastPayload, ADMIN_EMAIL, PRESIDENT_EMAIL)}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-4 py-2.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642]"
              >
                <span>{ADMIN_EMAIL}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={buildMailtoHref(lastPayload, PRESIDENT_EMAIL, ADMIN_EMAIL)}
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#0B4F7A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B7C8C]"
              >
                <span>{PRESIDENT_EMAIL}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm border border-slate-300 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {c.cancel}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 p-6">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">{c.topic}</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-sm border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-[#0B1F3A] focus:border-[#0B7C8C] focus:outline-none"
              />
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{c.name} *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{c.email} *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{c.phone} *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 ..."
                  className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{c.whatsapp} *</label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+1 / +502 ..."
                  className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">{c.address} *</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={tx.addressPlaceholder}
                className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">{c.message} *</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={c.messagePlaceholder}
                className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm focus:border-[#0B7C8C] focus:outline-none"
              />
            </div>

            {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}

            <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {c.cancel}
              </button>
              <button
                type="submit"
                className="rounded-sm bg-[#E0A324] px-6 py-2 text-sm font-semibold text-[#071B33] hover:bg-[#ebb642]"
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
