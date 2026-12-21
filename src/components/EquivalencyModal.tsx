import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { EquivalencyRequest, Lang } from '../types/lykke';

interface EquivalencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  onSubmitRequest: (req: EquivalencyRequest) => void;
}

const COPY = {
  es: {
    title: 'Estudio de Equivalencias y Credencial',
    subtitle: 'Envía el resumen de tu experiencia y estudios no finalizados para análisis técnico preliminar.',
    fullName: 'Nombre completo',
    email: 'Correo electrónico',
    country: 'País de residencia',
    sector: 'Rama productiva, comercial o industrial',
    level: 'Nivel al que optas',
    years: 'Años de experiencia práctica',
    studies: 'Resumen de estudios no finalizados y conocimientos adquiridos',
    apostille: 'Me interesa opción con apostilla internacional',
    homologation: 'Me interesa opción a título homologado',
    submit: 'Enviar para Evaluación',
    done: 'Tu solicitud fue registrada. Nuestro comité académico revisará los antecedentes enviados.',
    error: 'Completa nombre, correo válido y sector.',
  },
  en: {
    title: 'Equivalency Review & Credential Request',
    subtitle: 'Share your work experience and unfinished studies for preliminary technical analysis.',
    fullName: 'Full name',
    email: 'Email address',
    country: 'Country of residence',
    sector: 'Productive, commercial, or industrial sector',
    level: 'Target credential level',
    years: 'Years of practical experience',
    studies: 'Summary of unfinished studies and acquired knowledge',
    apostille: 'Include international apostille option',
    homologation: 'Include homologated title pathway option',
    submit: 'Submit for Evaluation',
    done: 'Your request has been logged. Our evaluation committee will review your background.',
    error: 'Enter full name, valid email, and sector.',
  },
  fr: {
    title: 'Étude d’Équivalence & Accréditation',
    subtitle: 'Présentez votre expérience et vos études inachevées pour une évaluation préliminaire.',
    fullName: 'Nom complet',
    email: 'Adresse e-mail',
    country: 'Pays de résidence',
    sector: 'Secteur productif, commercial ou industriel',
    level: 'Niveau visé',
    years: 'Années d’expérience pratique',
    studies: 'Résumé des études inachevées et compétences acquises',
    apostille: 'Option apostille internationale',
    homologation: 'Option titre homologué',
    submit: 'Envoyer la Demande',
    done: 'Votre demande a bien été enregistrée.',
    error: 'Renseignez le nom, un courriel valide et le secteur.',
  },
  it: {
    title: 'Studio di Equivalenza e Credenziale',
    subtitle: 'Condividi la tua esperienza e gli studi non completati per una valutazione preliminare.',
    fullName: 'Nome completo',
    email: 'Email',
    country: 'Paese di residenza',
    sector: 'Settore produttivo, commerciale o industriale',
    level: 'Livello richiesto',
    years: 'Anni di esperienza pratica',
    studies: 'Riepilogo degli studi non conclusi e competenze acquisite',
    apostille: 'Opzione apostilla internazionale',
    homologation: 'Opzione titolo omologato',
    submit: 'Invia Richiesta',
    done: 'Richiesta registrata correttamente.',
    error: 'Inserisci nome, email valida e settore.',
  },
};

export function EquivalencyModal({ isOpen, onClose, lang, onSubmitRequest }: EquivalencyModalProps) {
  const c = COPY[lang];
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [sector, setSector] = useState('');
  const [level, setLevel] = useState<EquivalencyRequest['level']>('middle');
  const [yearsExperience, setYearsExperience] = useState('5');
  const [unfinishedStudies, setUnfinishedStudies] = useState('');
  const [wantsApostille, setWantsApostille] = useState(true);
  const [wantsHomologation, setWantsHomologation] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !sector.trim()) {
      setError(c.error);
      return;
    }
    onSubmitRequest({
      id: `eq-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      country: country.trim() || 'International',
      sector: sector.trim(),
      level,
      yearsExperience,
      unfinishedStudies: unfinishedStudies.trim(),
      wantsApostille,
      wantsHomologation,
      submittedAt: new Date().toISOString().slice(0, 10),
    });
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setCountry('');
    setSector('');
    setUnfinishedStudies('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1726]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-sm border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#0E1726]">{c.title}</h2>
            <p className="mt-1 text-xs text-slate-600">{c.subtitle}</p>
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
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Check className="h-6 w-6" />
            </div>
            <p className="mt-4 text-sm font-medium text-[#0E1726]">{c.done}</p>
            <p className="mt-2 font-mono text-xs text-[#0B4F7A]">
              president@lykkeglobalgroup.com · admin@lykkeglobalgroup.com
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 rounded-sm bg-[#0E1726] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1D3B6B]"
            >
              OK
            </button>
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
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.email} *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.country}</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Guatemala"
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.years}</label>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={yearsExperience}
                  onChange={(e) => setYearsExperience(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#1D3B6B] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.sector} *</label>
                <input
                  type="text"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  placeholder="Industria, Comercio, Culinaria..."
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.level}</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as EquivalencyRequest['level'])}
                  className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
                >
                  <option value="operational">Operativo / Oficios</option>
                  <option value="middle">Nivel Medio / Supervisión</option>
                  <option value="executive">Nivel Ejecutivo / Liderazgo</option>
                  <option value="specialized">Especialización Técnica</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.studies}</label>
              <textarea
                rows={3}
                value={unfinishedStudies}
                onChange={(e) => setUnfinishedStudies(e.target.value)}
                className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
              />
            </div>

            <div className="space-y-2 rounded-sm border border-slate-200 bg-[#F8F9FB] p-3.5 text-xs text-slate-700">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={wantsHomologation}
                  onChange={(e) => setWantsHomologation(e.target.checked)}
                  className="accent-[#1D3B6B]"
                />
                <span>{c.homologation}</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={wantsApostille}
                  onChange={(e) => setWantsApostille(e.target.checked)}
                  className="accent-[#1D3B6B]"
                />
                <span>{c.apostille}</span>
              </label>
            </div>

            {error ? <p className="text-xs font-medium text-red-700">{error}</p> : null}

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                type="submit"
                className="rounded-sm bg-[#1D3B6B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#142A4D]"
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
