import { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronRight,
  Cpu,
  FileSignature,
  Globe,
  GraduationCap,
  Home,
  Languages,
  Layers,
  Megaphone,
  Package,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
  Users,
} from 'lucide-react';
import { ENTERPRISE_DIVISIONS, PAID_AUTOMATED_COURSES } from '../data/lykkeCatalog';

export type PortalView =
  | 'home'
  | 'business-school'
  | 'language-academy'
  | 'intensive-courses'
  | 'equivalency'
  | 'finish-education'
  | 'electronic-signature'
  | 'acquire-credential'
  | 'automated-courses'
  | 'intl-certification'
  | 'apostille-certification'
  | 'veritas-quality'
  | 'veritas-languages'
  | 'subdomains'
  | 'verify'
  | 'payments'
  | 'other-commerce'
  | 'group-properties'
  | 'legal'
  | 'philosophy'
  | 'members'
  | `division:${string}`;

interface MenuProps {
  activeView: PortalView;
  onSelect: (view: PortalView, extraParam?: string) => void;
}

const DIVISION_ICON_MAP = (id: string) => {
  switch (id) {
    case 'platform_licensing':
      return <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />;
    case 'editorial':
      return <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />;
    case 'marketing':
      return <Megaphone className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />;
    case 'religious':
    case 'essentials':
      return <Package className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />;
    case 'outsourcing':
    case 'third_party':
      return <Users className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />;
    default:
      return <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />;
  }
};

export function LeftMenuPanel({ activeView, onSelect }: MenuProps) {
  const [sigOpen, setSigOpen] = useState(true);
  const [autoOpen, setAutoOpen] = useState(true);

  const itemCls = (active: boolean) =>
    `flex w-full items-center gap-2 rounded-sm px-2.5 py-2 text-left text-[12px] font-medium transition-colors ${
      active
        ? 'bg-[#12427A] text-white border-l-2 border-[#E0A324]'
        : 'text-sky-100/90 hover:bg-[#0D3463] hover:text-white'
    }`;

  return (
    <div className="space-y-1 text-xs">
      <p className="mb-2 border-b border-white/10 pb-1.5 px-2 text-[11px] font-bold uppercase tracking-wider text-[#E0A324]">
        Academia y Formación
      </p>

      <button type="button" onClick={() => onSelect('home')} className={itemCls(activeView === 'home')}>
        <Home className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>Inicio · Lykke Global</span>
      </button>

      {/* Prominent, highly visible Electronic Signature button with 4 submenus */}
      <div className="my-1.5 rounded-sm border border-[#E0A324]/60 bg-[#0B305C] p-1">
        <button
          type="button"
          onClick={() => {
            setSigOpen((prev) => !prev);
            onSelect('electronic-signature', 'tech');
          }}
          className="flex w-full items-center justify-between rounded-sm bg-[#E0A324] px-2.5 py-2 text-left text-[12px] font-bold text-[#071B33] hover:bg-[#ebb642]"
        >
          <span className="flex items-center gap-1.5">
            <FileSignature className="h-3.5 w-3.5 shrink-0" />
            <span>Adquiere tu Firma Electrónica</span>
          </span>
          {sigOpen ? <ChevronDown className="h-3.5 w-3.5 shrink-0" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
        </button>
        {sigOpen ? (
          <div className="mt-1 space-y-0.5 pl-1.5">
            {[
              { id: 'tech', label: 'Explicación técnica, respaldo y validez internacional' },
              { id: 'b2', label: 'Adquirir Firma Electrónica B2' },
              { id: 'qr', label: 'Adquirir Firma Electrónica con QR' },
              { id: 'adv', label: 'Adquirir Firma Electrónica Avanzada' },
            ].map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => onSelect('electronic-signature', sub.id)}
                className="block w-full rounded-sm px-2 py-1.5 text-left text-[11px] leading-snug text-sky-100 hover:bg-[#12427A] hover:text-white"
              >
                • {sub.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <button
        type="button"
        onClick={() => onSelect('business-school')}
        className={itemCls(activeView === 'business-school')}
      >
        <Building2 className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
        <span>Escuela de Negocios Lykke Global</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('language-academy')}
        className={itemCls(activeView === 'language-academy')}
      >
        <Languages className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
        <span>Academia de Lenguas Lykke Global</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('intensive-courses')}
        className={itemCls(activeView === 'intensive-courses')}
      >
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>Cursos Intensivos y Súper Intensivo</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('equivalency')}
        className={itemCls(activeView === 'equivalency')}
      >
        <Layers className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
        <span>Adherirse y Equivalencias</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('finish-education')}
        className={itemCls(activeView === 'finish-education')}
      >
        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>Termina tu Formación y Profesionalización Empresarial</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('acquire-credential')}
        className={itemCls(activeView === 'acquire-credential')}
      >
        <Award className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>Adquiere tu Credencial</span>
      </button>

      {/* Expandable: Automated PAID Courses ($50 - $100 USD) */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => {
            setAutoOpen((prev) => !prev);
            onSelect('automated-courses');
          }}
          className="flex w-full items-center justify-between rounded-sm bg-[#103868] px-2.5 py-2 text-left text-[12px] font-semibold text-white hover:bg-[#154A8A]"
        >
          <span>Cursos Automatizados (desde $50 / $100)</span>
          {autoOpen ? <ChevronDown className="h-3.5 w-3.5 text-[#E0A324]" /> : <ChevronRight className="h-3.5 w-3.5 text-[#E0A324]" />}
        </button>
        {autoOpen ? (
          <div className="ml-3 mt-1 space-y-0.5 border-l border-[#E0A324]/40 pl-2">
            {PAID_AUTOMATED_COURSES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelect('automated-courses', c.id)}
                className="flex w-full items-center justify-between gap-1 rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
              >
                <span className="truncate">{c.title}</span>
                <span className="shrink-0 font-mono text-[10px] font-bold text-[#E0A324]">
                  ${c.priceUsd}
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <button
        type="button"
        onClick={() => onSelect('intl-certification')}
        className={itemCls(activeView === 'intl-certification')}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
        <span>Certificación Internacional</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('apostille-certification')}
        className={itemCls(activeView === 'apostille-certification')}
      >
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>Certificación con Homologación y Apostilla</span>
      </button>
    </div>
  );
}

export function RightMenuPanel({ activeView, onSelect }: MenuProps) {
  const [qualityOpen, setQualityOpen] = useState(true);
  const [langCertOpen, setLangCertOpen] = useState(true);
  const [softwareItOpen, setSoftwareItOpen] = useState(true);

  const nonTechDivisions = ENTERPRISE_DIVISIONS.filter(
    (d) => d.id !== 'software_project' && d.id !== 'software_alliances' && d.id !== 'it'
  );

  const itemCls = (active: boolean) =>
    `flex w-full items-center gap-2 rounded-sm px-2.5 py-2 text-left text-[12px] font-medium transition-colors ${
      active
        ? 'bg-[#12427A] text-white border-r-2 border-[#E0A324]'
        : 'text-sky-100/90 hover:bg-[#0D3463] hover:text-white'
    }`;

  return (
    <div className="space-y-1 text-xs">
      <p className="mb-2 border-b border-white/10 pb-1.5 px-2 text-[11px] font-bold uppercase tracking-wider text-[#E0A324]">
        Divisiones Empresariales
      </p>

      {/* Veritas Quality Board */}
      <div>
        <button
          type="button"
          onClick={() => {
            setQualityOpen((prev) => !prev);
            onSelect('veritas-quality');
          }}
          className="flex w-full items-center justify-between rounded-sm bg-[#103868] px-2.5 py-2 text-left text-[12px] font-semibold text-white hover:bg-[#154A8A]"
        >
          <span className="flex items-center gap-2">
            <Award className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
            <span>Lykke Veritas International Board</span>
          </span>
          {qualityOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
        </button>
        {qualityOpen ? (
          <div className="ml-4 mt-0.5 space-y-0.5 border-l border-[#E0A324]/40 pl-2">
            {[
              { sub: 'buy', label: 'Comprar certificación de calidad' },
              { sub: 'eval', label: 'Inicia proceso de evaluación' },
              { sub: 'guide', label: 'Proceso básico internacional' },
            ].map((item) => (
              <button
                key={item.sub}
                type="button"
                onClick={() => onSelect('veritas-quality', item.sub)}
                className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Veritas Languages System */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => {
            setLangCertOpen((prev) => !prev);
            onSelect('veritas-languages');
          }}
          className="flex w-full items-center justify-between rounded-sm bg-[#103868] px-2.5 py-2 text-left text-[12px] font-semibold text-white hover:bg-[#154A8A]"
        >
          <span className="flex items-center gap-2">
            <Languages className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
            <span>Lykke Veritas Lengues Sistem</span>
          </span>
          {langCertOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
        </button>
        {langCertOpen ? (
          <div className="ml-4 mt-0.5 space-y-0.5 border-l border-[#56C2D1]/40 pl-2">
            <button
              type="button"
              onClick={() => onSelect('veritas-languages')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              Sistema Europeo A1–C2 ($150 / $200)
            </button>
            <button
              type="button"
              onClick={() => onSelect('veritas-languages')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              Certificado Veritas Inglés Sistem
            </button>
          </div>
        ) : null}
      </div>

      {/* Grouped Software e IT Button with Subdomains Submenu inside */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => setSoftwareItOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-sm bg-[#103868] px-2.5 py-2 text-left text-[12px] font-semibold text-white hover:bg-[#154A8A]"
        >
          <span className="flex items-center gap-2">
            <Cpu className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
            <span>Software e IT</span>
          </span>
          {softwareItOpen ? <ChevronDown className="h-3.5 w-3.5 text-[#E0A324]" /> : <ChevronRight className="h-3.5 w-3.5 text-[#E0A324]" />}
        </button>
        {softwareItOpen ? (
          <div className="ml-4 mt-0.5 space-y-0.5 border-l border-[#56C2D1]/40 pl-2">
            <button
              type="button"
              onClick={() => onSelect('division:software_project')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              Proyecto Software
            </button>
            <button
              type="button"
              onClick={() => onSelect('division:software_alliances')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              Alianzas de Software
            </button>
            <button
              type="button"
              onClick={() => onSelect('division:it')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              División de IT Lykke Global
            </button>
            <button
              type="button"
              onClick={() => onSelect('subdomains')}
              className={`block w-full rounded-sm px-2 py-1 text-left text-[11px] font-semibold ${
                activeView === 'subdomains'
                  ? 'bg-[#12427A] text-[#E0A324]'
                  : 'text-[#E0A324] hover:bg-[#0D3463] hover:text-white'
              }`}
            >
              Adquirir su Subdominio
            </button>
          </div>
        ) : null}
      </div>

      {/* Remaining Enterprise Divisions */}
      <div className="my-2 border-t border-white/10 pt-2 space-y-0.5">
        {nonTechDivisions.map((div) => (
          <button
            key={div.id}
            type="button"
            onClick={() => onSelect(`division:${div.id}`)}
            className={itemCls(activeView === `division:${div.id}`)}
          >
            {DIVISION_ICON_MAP(div.id)}
            <span>{div.shortLabel}</span>
          </button>
        ))}
      </div>

      <div className="my-2 border-t border-white/10 pt-2 space-y-0.5">
        <button
          type="button"
          onClick={() => onSelect('other-commerce')}
          className={itemCls(activeView === 'other-commerce')}
        >
          <Tag className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
          <span>Other Commerce</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect('verify')}
          className={itemCls(activeView === 'verify')}
        >
          <Search className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
          <span>Verificar Credencial / QR</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect('payments')}
          className={itemCls(activeView === 'payments')}
        >
          <Globe className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
          <span>Pagos Internacionales</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect('group-properties')}
          className={itemCls(activeView === 'group-properties')}
        >
          <Building2 className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
          <span>Portales del Grupo</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect('legal')}
          className={itemCls(activeView === 'legal')}
        >
          <Scale className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
          <span>Marco Legal (New Mexico, EE. UU.)</span>
        </button>
      </div>
    </div>
  );
}
