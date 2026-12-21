import { useState } from 'react';
import { X } from 'lucide-react';
import type { Lang, ProjectCategory, ProjectStatus, ProjectSubdomain } from '../types/lykke';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  onAdd: (project: ProjectSubdomain) => void;
}

const COPY = {
  es: {
    title: 'Añadir Proyecto o Subdominio',
    subtitle: 'Crea un nuevo subsitio independiente o publica un subdominio reservado para venta o licencia.',
    nameLabel: 'Nombre del proyecto',
    slugLabel: 'Subdominio deseado',
    categoryLabel: 'Área / categoría',
    statusLabel: 'Estado del subdominio',
    active: 'Activo',
    development: 'En desarrollo',
    forSale: 'En venta',
    descLabel: 'Descripción del proyecto',
    externalLabel: 'URL externa opcional (si ya existe en otro dominio)',
    priceLabel: 'Precio de licencia exclusiva (USD)',
    leaseLabel: 'Plan anual de referencia (USD)',
    attributionLabel: 'Indicar explícitamente que pertenece a Lykke Global Group LLC (New Mexico, EEUU)',
    saveBtn: 'Registrar Subdominio',
    cancel: 'Cancelar',
    errRequired: 'Indica el nombre del proyecto y un subdominio válido (solo letras, números o guiones).',
  },
  en: {
    title: 'Add Project or Subdomain',
    subtitle: 'Launch a new independent sub-site or list a reserved subdomain for commercial sale or lease.',
    nameLabel: 'Project name',
    slugLabel: 'Desired subdomain',
    categoryLabel: 'Category',
    statusLabel: 'Subdomain status',
    active: 'Active',
    development: 'In development',
    forSale: 'For sale',
    descLabel: 'Project description',
    externalLabel: 'Optional external URL (if already deployed elsewhere)',
    priceLabel: 'Exclusive license price (USD)',
    leaseLabel: 'Monthly lease (USD)',
    attributionLabel: 'Explicitly indicate ownership by Lykke Global Group LLC (New Mexico, USA)',
    saveBtn: 'Register Subdomain',
    cancel: 'Cancel',
    errRequired: 'Enter a project name and a valid subdomain slug (letters, numbers, hyphens).',
  },
  fr: {
    title: 'Ajouter un Projet ou Sous-domaine',
    subtitle: 'Créez un nouveau sous-site indépendant ou mettez un sous-domaine en vente.',
    nameLabel: 'Nom du projet',
    slugLabel: 'Sous-domaine souhaité',
    categoryLabel: 'Catégorie',
    statusLabel: 'Statut',
    active: 'Actif',
    development: 'En développement',
    forSale: 'À vendre',
    descLabel: 'Description du projet',
    externalLabel: 'URL externe optionnelle',
    priceLabel: 'Prix licence exclusive (USD)',
    leaseLabel: 'Bail mensuel (USD)',
    attributionLabel: 'Indiquer l’appartenance à Lykke Global Group LLC (New Mexico, USA)',
    saveBtn: 'Enregistrer',
    cancel: 'Annuler',
    errRequired: 'Veuillez saisir un nom et un sous-domaine valide.',
  },
  it: {
    title: 'Aggiungi Progetto o Sottodominio',
    subtitle: 'Crea un nuovo sottosito indipendente o pubblica un sottodominio in vendita.',
    nameLabel: 'Nome del progetto',
    slugLabel: 'Sottodominio desiderato',
    categoryLabel: 'Categoria',
    statusLabel: 'Stato',
    active: 'Attivo',
    development: 'In sviluppo',
    forSale: 'In vendita',
    descLabel: 'Descrizione del progetto',
    externalLabel: 'URL esterno opzionale',
    priceLabel: 'Prezzo licenza esclusiva (USD)',
    leaseLabel: 'Canone mensile (USD)',
    attributionLabel: 'Indicare espressamente la proprietà di Lykke Global Group LLC (New Mexico, USA)',
    saveBtn: 'Registra',
    cancel: 'Annulla',
    errRequired: 'Inserisci un nome progetto e uno slug valido.',
  },
};

export function ProjectModal({ isOpen, onClose, lang, onAdd }: ProjectModalProps) {
  const c = COPY[lang];
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('education');
  const [status, setStatus] = useState<ProjectStatus>('active');
  const [description, setDescription] = useState('');
  const [externalUrl, setExternalUrl] = useState('');
  const [priceUsd, setPriceUsd] = useState('4500');
  const [leaseUsd, setLeaseUsd] = useState('250');
  const [showHoldingAttribution, setShowHoldingAttribution] = useState(true);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const cleanSlug = (value: string) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9-]/g, '')
      .slice(0, 32);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const safeSlug = cleanSlug(slug);
    if (!name.trim() || !safeSlug) {
      setError(c.errRequired);
      return;
    }

    const localizedDesc =
      description.trim() ||
      (status === 'for_sale'
        ? `Subdominio ${safeSlug}.lykkeglobal.com reservado para adquisición comercial o licencia.`
        : `Proyecto independiente desplegado en ${safeSlug}.lykkeglobal.com.`);

    const newProject: ProjectSubdomain = {
      id: `custom-${Date.now()}`,
      subdomain: safeSlug,
      fullDomain: `${safeSlug}.lykkeglobal.com`,
      name: { es: name.trim(), en: name.trim(), fr: name.trim(), it: name.trim() },
      tagline: {
        es: localizedDesc.slice(0, 120),
        en: localizedDesc.slice(0, 120),
        fr: localizedDesc.slice(0, 120),
        it: localizedDesc.slice(0, 120),
      },
      description: {
        es: localizedDesc,
        en: localizedDesc,
        fr: localizedDesc,
        it: localizedDesc,
      },
      category,
      status,
      showHoldingAttribution,
      externalUrl: externalUrl.trim() || undefined,
      priceUsd: status === 'for_sale' ? Number(priceUsd) || 3500 : undefined,
      leaseMonthlyUsd: status === 'for_sale' ? Number(leaseUsd) || 250 : undefined,
      highlights: {
        es: [`Subdominio asignado: ${safeSlug}.lykkeglobal.com`, showHoldingAttribution ? 'Respaldado por Lykke Global Group LLC (New Mexico, EEUU)' : 'Disponible para marca independiente'],
        en: [`Assigned subdomain: ${safeSlug}.lykkeglobal.com`, showHoldingAttribution ? 'Backed by Lykke Global Group LLC (New Mexico, USA)' : 'Available for independent branding'],
        fr: [`Sous-domaine : ${safeSlug}.lykkeglobal.com`, showHoldingAttribution ? 'Soutenu par Lykke Global Group LLC' : 'Disponible pour marque indépendante'],
        it: [`Sottodominio: ${safeSlug}.lykkeglobal.com`, showHoldingAttribution ? 'Supportato da Lykke Global Group LLC' : 'Disponibile per brand indipendente'],
      },
      ctaLabel: {
        es: status === 'for_sale' ? 'Consultar Precio' : 'Entrar al Subsitio',
        en: status === 'for_sale' ? 'Inquire Now' : 'Launch Sub-Site',
        fr: status === 'for_sale' ? 'Demander une Offre' : 'Ouvrir',
        it: status === 'for_sale' ? 'Richiedi Offerta' : 'Apri',
      },
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onAdd(newProject);
    setName('');
    setSlug('');
    setDescription('');
    setExternalUrl('');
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
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.nameLabel} *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!slug) setSlug(cleanSlug(e.target.value.split(' ')[0] ?? ''));
              }}
              placeholder="Ej. Lykke Culinary Institute"
              className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none focus:ring-1 focus:ring-[#1D3B6B]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.slugLabel} *</label>
            <div className="flex items-center overflow-hidden rounded-sm border border-slate-300 focus-within:border-[#1D3B6B] focus-within:ring-1 focus-within:ring-[#1D3B6B]">
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(cleanSlug(e.target.value))}
                placeholder="culinary"
                className="w-full px-3.5 py-2.5 font-mono text-sm text-[#0E1726] focus:outline-none"
              />
              <span className="border-l border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-xs text-slate-500 whitespace-nowrap">
                .lykkeglobal.com
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.categoryLabel}</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
              >
                <option value="education">Education &amp; Training</option>
                <option value="languages">Languages</option>
                <option value="signature">Electronic Signature</option>
                <option value="certification">Certification Board</option>
                <option value="editorial">Editorial &amp; Media</option>
                <option value="trade">Trade &amp; Labeling</option>
                <option value="tourism">Tourism &amp; Brokerage</option>
                <option value="marketplace">Marketplace Asset</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.statusLabel}</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
              >
                <option value="active">{c.active}</option>
                <option value="development">{c.development}</option>
                <option value="for_sale">{c.forSale}</option>
              </select>
            </div>
          </div>

          {status === 'for_sale' ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.priceLabel}</label>
                <input
                  type="number"
                  min={100}
                  value={priceUsd}
                  onChange={(e) => setPriceUsd(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#1D3B6B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.leaseLabel}</label>
                <input
                  type="number"
                  min={25}
                  value={leaseUsd}
                  onChange={(e) => setLeaseUsd(e.target.value)}
                  className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-[#1D3B6B] focus:outline-none"
                />
              </div>
            </div>
          ) : null}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.descLabel}</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none focus:ring-1 focus:ring-[#1D3B6B]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">{c.externalLabel}</label>
            <input
              type="url"
              value={externalUrl}
              onChange={(e) => setExternalUrl(e.target.value)}
              placeholder="https://"
              className="w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1D3B6B] focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2.5 rounded-sm border border-slate-200 bg-[#F8F9FB] p-3 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showHoldingAttribution}
              onChange={(e) => setShowHoldingAttribution(e.target.checked)}
              className="mt-0.5 accent-[#1D3B6B]"
            />
            <span>{c.attributionLabel}</span>
          </label>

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
              className="rounded-sm bg-[#0E1726] px-5 py-2 text-sm font-medium text-white hover:bg-[#1D3B6B]"
            >
              {c.saveBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
