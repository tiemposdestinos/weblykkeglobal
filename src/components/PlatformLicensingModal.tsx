import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { EDU_PORTAL_URL, LIVE_CAMPUS_URL, OFFICIAL_LOGO_URL } from '../data/initialProjects';
import type { Lang } from '../types/lykke';

export interface PlatformLicenseRequest {
  id: string;
  mode: 'join' | 'license';
  plan: string;
  organization: string;
  contactName: string;
  email: string;
  estimatedUsers: string;
  notes: string;
  submittedAt: string;
}

interface PlatformLicensingModalProps {
  isOpen: boolean;
  initialMode?: 'join' | 'license';
  onClose: () => void;
  lang: Lang;
  onSubmit: (req: PlatformLicenseRequest) => void;
}

const COPY = {
  es: {
    title: 'Plataforma Educativa Lykke Global',
    subtitle:
      'Adhiérete con nuestros proyectos educativos o adquiere una licencia y subdominio institucional para tu propia institución u empresa.',
    tabJoin: 'Adherirse a nuestros proyectos',
    tabLicense: 'Adquirir su dominio y licencia',
    liveBtn: 'Abrir campus.lykkeglobalgroup.com',
    eduBtn: 'Abrir edu.lykkeglobalgroup.com',
    plans: [
      {
        id: 'monthly',
        name: 'Plan Mensual Institucional',
        price: '$190 USD / mes',
        desc: 'Subdominio dedicado, aulas virtuales, gestión de cursos y hasta 250 estudiantes activos.',
      },
      {
        id: 'annual',
        name: 'Licencia Anual Corporativa',
        price: '$1,850 USD / año',
        desc: 'Marca propia (white-label), certificados con QR, soporte prioritario y hasta 1,500 estudiantes.',
      },
      {
        id: 'purchase',
        name: 'Adquisición de Licencia Exclusiva',
        price: '$5,900 USD (único)',
        desc: 'Derecho comercial de uso continuo adaptado al logotipo de tu institución, colegio o empresa.',
      },
    ],
    joinTracks: [
      'Estudiante o profesional en capacitación',
      'Instructor o consultor afiliado',
      'Alianza con proyecto educativo existente',
      'Incorporación de nuevo programa técnico',
    ],
    orgLabel: 'Institución, empresa o proyecto',
    nameLabel: 'Nombre completo de contacto',
    emailLabel: 'Correo electrónico',
    usersLabel: 'Estudiantes o usuarios estimados',
    notesLabel: 'Cuéntanos qué deseas implementar o estudiar',
    submit: 'Registrar Solicitud',
    done: 'Tu solicitud quedó registrada. También puedes ingresar ahora mismo a la plataforma educativa en vivo.',
    error: 'Completa tu nombre y un correo electrónico válido.',
    close: 'Cerrar',
  },
  en: {
    title: 'Lykke Global Educational Platform',
    subtitle:
      'Join our own educational projects or acquire a dedicated platform license and subdomain for your school, academy, or company.',
    tabJoin: 'Join our educational projects',
    tabLicense: 'Acquire your domain & license',
    liveBtn: 'Open campus.lykkeglobalgroup.com',
    eduBtn: 'Open edu.lykkeglobalgroup.com',
    plans: [
      {
        id: 'monthly',
        name: 'Monthly Institutional Plan',
        price: '$190 USD / mo',
        desc: 'Dedicated subdomain, virtual classrooms, course builder, and up to 250 active learners.',
      },
      {
        id: 'annual',
        name: 'Annual Corporate License',
        price: '$1,850 USD / yr',
        desc: 'White-label branding, QR certificates, priority onboarding, and up to 1,500 learners.',
      },
      {
        id: 'purchase',
        name: 'Full Exclusive Usage License',
        price: '$5,900 USD (one-time)',
        desc: 'Long-term commercial usage license tailored with your institution or company logo.',
      },
    ],
    joinTracks: [
      'Student or professional learner',
      'Affiliated instructor or advisor',
      'Partner educational project',
      'New technical program proposal',
    ],
    orgLabel: 'Institution, company, or project',
    nameLabel: 'Contact full name',
    emailLabel: 'Email address',
    usersLabel: 'Estimated learners / users',
    notesLabel: 'Tell us what you want to launch or enroll in',
    submit: 'Submit Request',
    done: 'Your request has been logged. You may also open the live educational platform directly.',
    error: 'Please enter a full name and a valid email address.',
    close: 'Close',
  },
  fr: {
    title: 'Plateforme Éducative Lykke Global',
    subtitle: 'Rejoignez nos projets éducatifs ou acquérez une licence et un sous-domaine pour votre institution.',
    tabJoin: 'Rejoindre nos projets',
    tabLicense: 'Acquérir votre sous-domaine',
    liveBtn: 'Ouvrir campus.lykkeglobalgroup.com',
    eduBtn: 'Ouvrir edu.lykkeglobalgroup.com',
    plans: [
      { id: 'monthly', name: 'Plan Mensuel', price: '$190 USD / mois', desc: 'Sous-domaine dédié et jusqu’à 250 apprenants.' },
      { id: 'annual', name: 'Licence Annuelle', price: '$1,850 USD / an', desc: 'Marque blanche, certificats QR et 1 500 apprenants.' },
      { id: 'purchase', name: 'Licence Exclusive', price: '$5,900 USD (unique)', desc: 'Usage commercial pérenne sous votre identité.' },
    ],
    joinTracks: ['Étudiant ou professionnel', 'Formateur affilié', 'Projet partenaire', 'Nouveau programme'],
    orgLabel: 'Institution ou entreprise',
    nameLabel: 'Nom complet',
    emailLabel: 'Courriel',
    usersLabel: 'Nombre estimé d’apprenants',
    notesLabel: 'Détails du projet',
    submit: 'Envoyer la Demande',
    done: 'Demande enregistrée avec succès.',
    error: 'Veuillez saisir un nom et un courriel valide.',
    close: 'Fermer',
  },
  it: {
    title: 'Piattaforma Educativa Lykke Global',
    subtitle: 'Aderisci ai nostri progetti formativi oppure acquisisci una licenza e un sottodominio istituzionale.',
    tabJoin: 'Aderisci ai nostri progetti',
    tabLicense: 'Acquisisci il sottodominio',
    liveBtn: 'Apri campus.lykkeglobalgroup.com',
    eduBtn: 'Apri edu.lykkeglobalgroup.com',
    plans: [
      { id: 'monthly', name: 'Piano Mensile', price: '$190 USD / mese', desc: 'Sottodominio dedicato e fino a 250 studenti.' },
      { id: 'annual', name: 'Licenza Annuale', price: '$1,850 USD / anno', desc: 'White-label, certificati QR e 1.500 studenti.' },
      { id: 'purchase', name: 'Licenza Esclusiva', price: '$5,900 USD (una tantum)', desc: 'Uso commerciale personalizzato con il tuo logo.' },
    ],
    joinTracks: ['Studente o professionista', 'Docente affiliato', 'Progetto partner', 'Nuovo corso tecnico'],
    orgLabel: 'Istituto o azienda',
    nameLabel: 'Nome completo',
    emailLabel: 'Email',
    usersLabel: 'Numero stimato di utenti',
    notesLabel: 'Dettagli della richiesta',
    submit: 'Invia Richiesta',
    done: 'Richiesta registrata correttamente.',
    error: 'Inserisci nome e email valida.',
    close: 'Chiudi',
  },
};

export function PlatformLicensingModal({
  isOpen,
  initialMode = 'license',
  onClose,
  lang,
  onSubmit,
}: PlatformLicensingModalProps) {
  const c = COPY[lang];
  const [mode, setMode] = useState<'join' | 'license'>(initialMode);
  const [selectedPlan, setSelectedPlan] = useState(c.plans[1].name);
  const [joinTrack, setJoinTrack] = useState(c.joinTracks[0]);
  const [organization, setOrganization] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [estimatedUsers, setEstimatedUsers] = useState('100');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(c.error);
      return;
    }
    onSubmit({
      id: `plt-${Date.now()}`,
      mode,
      plan: mode === 'license' ? selectedPlan : joinTrack,
      organization: organization.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      estimatedUsers,
      notes: notes.trim(),
      submittedAt: new Date().toISOString().slice(0, 10),
    });
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setContactName('');
    setOrganization('');
    setEmail('');
    setNotes('');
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
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-[#D2E4F0] bg-white text-[#0B1F3A] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div className="flex items-center gap-4">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Lykke Global LLC"
              className="hidden h-10 w-auto object-contain sm:block"
            />
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">{c.title}</h2>
              <p className="mt-0.5 text-xs text-slate-600">{c.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={c.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1 rounded-sm bg-[#EEF6FC] p-1 border border-[#D2E4F0]">
              <button
                type="button"
                onClick={() => setMode('join')}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'join' ? 'bg-[#0B4F7A] text-white' : 'text-[#0B1F3A] hover:bg-white'
                }`}
              >
                {c.tabJoin}
              </button>
              <button
                type="button"
                onClick={() => setMode('license')}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  mode === 'license' ? 'bg-[#0B4F7A] text-white' : 'text-[#0B1F3A] hover:bg-white'
                }`}
              >
                {c.tabLicense}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={LIVE_CAMPUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-3.5 py-1.5 text-xs font-bold text-[#071B33] hover:bg-[#ebb642] transition-colors"
              >
                <span>{c.liveBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={EDU_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#0B7C8C] px-3.5 py-1.5 text-xs font-semibold text-[#0B7C8C] hover:bg-[#0B7C8C] hover:text-white transition-colors"
              >
                <span>{c.eduBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                <Check className="h-6 w-6" />
              </div>
              <p className="mt-4 max-w-md mx-auto text-sm text-[#0B1F3A]">{c.done}</p>
              <p className="mt-2 font-mono text-xs text-[#0B4F7A]">
                president@lykkeglobalgroup.com · admin@lykkeglobalgroup.com
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={LIVE_CAMPUS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#E0A324] px-5 py-2.5 text-sm font-bold text-[#071B33] hover:bg-[#ebb642]"
                >
                  <span>{c.liveBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={EDU_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#0B4F7A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B7C8C]"
                >
                  <span>{c.eduBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-sm border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  OK
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === 'license' ? (
                <div className="grid gap-3 md:grid-cols-3">
                  {c.plans.map((p) => {
                    const active = selectedPlan === p.name;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPlan(p.name)}
                        className={`rounded-sm border p-4 text-left transition-colors ${
                          active
                            ? 'border-[#0B7C8C] bg-[#EEF6FC]'
                            : 'border-slate-200 bg-white hover:border-[#0B4F7A]/50'
                        }`}
                      >
                        <p className="font-mono text-sm font-semibold text-[#0B4F7A] tabular-nums">
                          {p.price}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#0B1F3A]">{p.name}</p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{p.desc}</p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {c.joinTracks.map((trk) => (
                    <button
                      key={trk}
                      type="button"
                      onClick={() => setJoinTrack(trk)}
                      className={`rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                        joinTrack === trk
                          ? 'border-[#0B4F7A] bg-[#0B4F7A] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#0B7C8C]'
                      }`}
                    >
                      {trk}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.nameLabel} *</label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.emailLabel} *</label>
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
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.orgLabel}</label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.usersLabel}</label>
                  <input
                    type="number"
                    min={1}
                    value={estimatedUsers}
                    onChange={(e) => setEstimatedUsers(e.target.value)}
                    className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#0B7C8C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.notesLabel}</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B7C8C] focus:outline-none"
                />
              </div>

              {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}

              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="submit"
                  className="rounded-sm bg-[#0B4F7A] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0B7C8C]"
                >
                  {c.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
