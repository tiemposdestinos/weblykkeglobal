import { useState } from 'react';
import {
  ArrowUpRight,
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
import { EDU_PORTAL_URL, LIVE_CAMPUS_URL } from '../data/initialProjects';
import { LOCALIZED_COURSES, LOCALIZED_DIVISIONS, PORTAL_TEXT } from '../data/localizedCatalog';
import type { Lang } from '../types/lykke';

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
  lang: Lang;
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

export function LeftMenuPanel({ lang, activeView, onSelect }: MenuProps) {
  const tx = PORTAL_TEXT[lang];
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
        {tx.leftHeading}
      </p>

      <button type="button" onClick={() => onSelect('home')} className={itemCls(activeView === 'home')}>
        <Home className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>{tx.homeLabel}</span>
      </button>

      <div className="space-y-1 pt-0.5">
        <a
          href={LIVE_CAMPUS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-between gap-2 rounded-sm bg-[#E0A324] px-2.5 py-2 text-left text-[11px] font-bold text-[#071B33] hover:bg-[#ebb642]"
        >
          <span className="truncate">campus.lykkeglobalgroup.com</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
        <a
          href={EDU_PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-between gap-2 rounded-sm border border-[#56C2D1]/60 bg-[#0B305C] px-2.5 py-1.5 text-left text-[11px] font-semibold text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]"
        >
          <span className="truncate">edu.lykkeglobalgroup.com</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>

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
            <span>{tx.sigMainBtn}</span>
          </span>
          {sigOpen ? <ChevronDown className="h-3.5 w-3.5 shrink-0" /> : <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
        </button>
        {sigOpen ? (
          <div className="mt-1 space-y-0.5 pl-1.5">
            {[
              { id: 'tech', label: tx.sigSubTech },
              { id: 'b2', label: tx.sigSubB2 },
              { id: 'qr', label: tx.sigSubQr },
              { id: 'adv', label: tx.sigSubAdv },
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
        <span>{tx.bizSchool}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('language-academy')}
        className={itemCls(activeView === 'language-academy')}
      >
        <Languages className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
        <span>{tx.langAcademy}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('intensive-courses')}
        className={itemCls(activeView === 'intensive-courses')}
      >
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>{tx.intensive}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('equivalency')}
        className={itemCls(activeView === 'equivalency')}
      >
        <Layers className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
        <span>{tx.equivalency}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('finish-education')}
        className={itemCls(activeView === 'finish-education')}
      >
        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>{tx.finishEdu}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('acquire-credential')}
        className={itemCls(activeView === 'acquire-credential')}
      >
        <Award className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>{tx.acquireCred}</span>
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
          <span>{tx.autoCoursesBtn}</span>
          {autoOpen ? <ChevronDown className="h-3.5 w-3.5 text-[#E0A324]" /> : <ChevronRight className="h-3.5 w-3.5 text-[#E0A324]" />}
        </button>
        {autoOpen ? (
          <div className="ml-3 mt-1 space-y-0.5 border-l border-[#E0A324]/40 pl-2">
            {LOCALIZED_COURSES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelect('automated-courses', c.id)}
                className="flex w-full items-center justify-between gap-1 rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
              >
                <span className="truncate">{c.title[lang]}</span>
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
        <span>{tx.intlCert}</span>
      </button>

      <button
        type="button"
        onClick={() => onSelect('apostille-certification')}
        className={itemCls(activeView === 'apostille-certification')}
      >
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
        <span>{tx.apostilleCert}</span>
      </button>
    </div>
  );
}

export function RightMenuPanel({ lang, activeView, onSelect }: MenuProps) {
  const tx = PORTAL_TEXT[lang];
  const [qualityOpen, setQualityOpen] = useState(true);
  const [langCertOpen, setLangCertOpen] = useState(true);
  const [softwareItOpen, setSoftwareItOpen] = useState(true);

  const softwareDiv = LOCALIZED_DIVISIONS.find((d) => d.id === 'software_project');
  const allianceDiv = LOCALIZED_DIVISIONS.find((d) => d.id === 'software_alliances');
  const itDiv = LOCALIZED_DIVISIONS.find((d) => d.id === 'it');
  const nonTechDivisions = LOCALIZED_DIVISIONS.filter(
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
        {tx.rightHeading}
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
              { sub: 'buy', label: tx.veritasBuy },
              { sub: 'eval', label: tx.veritasEval },
              { sub: 'guide', label: tx.veritasGuide },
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
              {tx.veritasLangEur}
            </button>
            <button
              type="button"
              onClick={() => onSelect('veritas-languages')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              {tx.veritasLangEng}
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
            <span>{tx.softwareIt}</span>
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
              {softwareDiv?.shortLabel[lang]}
            </button>
            <button
              type="button"
              onClick={() => onSelect('division:software_alliances')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              {allianceDiv?.shortLabel[lang]}
            </button>
            <button
              type="button"
              onClick={() => onSelect('division:it')}
              className="block w-full rounded-sm px-2 py-1 text-left text-[11px] text-sky-100/85 hover:bg-[#0D3463] hover:text-white"
            >
              {itDiv?.shortLabel[lang]}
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
              {tx.subdomainsLabel}
            </button>
          </div>
        ) : null}
      </div>

      {/* Remaining Enterprise Divisions */}
      <div className="my-2 border-t border-white/10 pt-2 space-y-0.5">
        {nonTechDivisions.map((div) =>
          div.id === 'platform_licensing' ? (
            <div key={div.id} className="space-y-0.5 rounded-sm border border-[#E0A324]/35 bg-[#0A2B52] p-1">
              <button
                type="button"
                onClick={() => onSelect(`division:${div.id}`)}
                className={itemCls(activeView === `division:${div.id}`)}
              >
                {DIVISION_ICON_MAP(div.id)}
                <span>{div.shortLabel[lang]}</span>
              </button>
              <a
                href={LIVE_CAMPUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between rounded-sm bg-[#E0A324] px-2 py-1 text-[10px] font-bold text-[#071B33] hover:bg-[#ebb642]"
              >
                <span className="truncate">campus.lykkeglobalgroup.com</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            </div>
          ) : (
            <button
              key={div.id}
              type="button"
              onClick={() => onSelect(`division:${div.id}`)}
              className={itemCls(activeView === `division:${div.id}`)}
            >
              {DIVISION_ICON_MAP(div.id)}
              <span>{div.shortLabel[lang]}</span>
            </button>
          )
        )}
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
          <span>{tx.verifyLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect('payments')}
          className={itemCls(activeView === 'payments')}
        >
          <Globe className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
          <span>{tx.paymentsLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect('group-properties')}
          className={itemCls(activeView === 'group-properties')}
        >
          <Building2 className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
          <span>{tx.portalsLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect('legal')}
          className={itemCls(activeView === 'legal')}
        >
          <Scale className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
          <span>{tx.legalLabel}</span>
        </button>
      </div>
    </div>
  );
}
