import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  ChevronDown,
  Compass,
  Globe2,
  Menu,
  PanelRightOpen,
  Quote,
  Store,
  Target,
  Users,
} from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../data/initialProjects';
import { PORTAL_TEXT } from '../data/localizedCatalog';
import type { Lang } from '../types/lykke';
import type { PhilosophyTab } from './InstitutionalPhilosophyView';
import type { MemberClass } from './MembersView';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onGoHome: () => void;
  onSelectPhilosophy: (tab: PhilosophyTab) => void;
  onSelectMembers: (cls: MemberClass) => void;
  onContact: () => void;
  onOperatorLicense: () => void;
  onFranchise: () => void;
  onToggleLeftMobile: () => void;
  onToggleRightMobile: () => void;
}

export function Header({
  lang,
  onChangeLang,
  onGoHome,
  onSelectPhilosophy,
  onSelectMembers,
  onContact,
  onOperatorLicense,
  onFranchise,
  onToggleLeftMobile,
  onToggleRightMobile,
}: HeaderProps) {
  const tx = PORTAL_TEXT[lang];
  const [philOpen, setPhilOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(false);
  const philRef = useRef<HTMLDivElement>(null);
  const membersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (philRef.current && !philRef.current.contains(e.target as Node)) {
        setPhilOpen(false);
      }
      if (membersRef.current && !membersRef.current.contains(e.target as Node)) {
        setMembersOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhilOpen(false);
        setMembersOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const choosePhil = (tab: PhilosophyTab) => {
    setPhilOpen(false);
    onSelectPhilosophy(tab);
  };

  const chooseMember = (cls: MemberClass) => {
    setMembersOpen(false);
    onSelectMembers(cls);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-sky-200/20 bg-[#071F3D]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 lg:px-6">
        {/* Left: Official Logo + Exact Commercial Name & Legal Subtitle */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A324] rounded-sm"
        >
          <span className="inline-flex shrink-0 items-center rounded-sm bg-white px-2.5 py-1 shadow-sm">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Lykke Global Group"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block font-serif text-lg font-bold tracking-tight text-white leading-tight">
              Lykke Global Group
            </span>
            <span className="block truncate text-[10px] font-medium text-[#56C2D1] max-w-[240px] xl:max-w-[330px]">
              {tx.brandSub}
            </span>
          </span>
        </button>

        {/* Right: Primary Action Buttons + Always-Accessible Language Switcher */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Rector, Misión y Visión Dropdown */}
          <div className="relative" ref={philRef}>
            <button
              type="button"
              onClick={() => {
                setMembersOpen(false);
                setPhilOpen((prev) => !prev);
              }}
              aria-expanded={philOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap sm:text-xs ${
                philOpen
                  ? 'border-[#E0A324] bg-[#12427A] text-white'
                  : 'border-[#E0A324]/60 bg-[#0B315E] text-[#E0A324] hover:border-[#E0A324] hover:bg-[#12427A] hover:text-white'
              }`}
            >
              <Quote className="h-3.5 w-3.5 shrink-0" />
              <span>{tx.rectorBtn}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${philOpen ? 'rotate-180' : ''}`} />
            </button>

            {philOpen ? (
              <div
                role="menu"
                aria-label={tx.rectorBtn}
                className="absolute left-0 sm:left-auto sm:right-0 top-[calc(100%+8px)] z-50 w-72 rounded-sm border border-[#E0A324]/50 bg-[#082447] p-1.5 shadow-2xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => choosePhil('rector')}
                  className="flex w-full items-start gap-2.5 rounded-sm px-3 py-2 text-left text-xs text-sky-100 hover:bg-[#12427A] hover:text-white"
                >
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#E0A324]" />
                  <span>
                    <span className="block font-semibold text-white">{tx.rectorTitle}</span>
                    <span className="block text-[11px] text-sky-200/80">{tx.rectorHint}</span>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => choosePhil('mission')}
                  className="flex w-full items-start gap-2.5 rounded-sm px-3 py-2 text-left text-xs text-sky-100 hover:bg-[#12427A] hover:text-white"
                >
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#56C2D1]" />
                  <span>
                    <span className="block font-semibold text-white">{tx.missionTitle}</span>
                    <span className="block text-[11px] text-sky-200/80">{tx.missionHint}</span>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => choosePhil('vision')}
                  className="flex w-full items-start gap-2.5 rounded-sm px-3 py-2 text-left text-xs text-sky-100 hover:bg-[#12427A] hover:text-white"
                >
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#E0A324]" />
                  <span>
                    <span className="block font-semibold text-white">{tx.visionTitle}</span>
                    <span className="block text-[11px] text-sky-200/80">{tx.visionHint}</span>
                  </span>
                </button>
              </div>
            ) : null}
          </div>

          {/* Ser Member · Socios Dropdown right beside Licencia Operadora */}
          <div className="relative" ref={membersRef}>
            <button
              type="button"
              onClick={() => {
                setPhilOpen(false);
                setMembersOpen((prev) => !prev);
              }}
              aria-expanded={membersOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap sm:text-xs ${
                membersOpen
                  ? 'border-[#56C2D1] bg-[#12427A] text-white'
                  : 'border-[#56C2D1]/70 bg-[#0B315E] text-[#56C2D1] hover:bg-[#56C2D1] hover:text-[#071B33]'
              }`}
            >
              <Users className="h-3.5 w-3.5 shrink-0" />
              <span>{tx.membersBtn}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${membersOpen ? 'rotate-180' : ''}`} />
            </button>

            {membersOpen ? (
              <div
                role="menu"
                aria-label={tx.membersBtn}
                className="absolute left-0 sm:left-auto sm:right-0 top-[calc(100%+8px)] z-50 w-64 rounded-sm border border-[#56C2D1]/60 bg-[#082447] p-1.5 shadow-2xl"
              >
                {[
                  { id: 'b' as MemberClass, label: tx.memberB, hint: tx.memberBHint },
                  { id: 'c' as MemberClass, label: tx.memberC, hint: tx.memberCHint },
                  { id: 'd' as MemberClass, label: tx.memberD, hint: tx.memberDHint },
                  { id: 'other' as MemberClass, label: tx.memberOther, hint: tx.memberOtherHint },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitem"
                    onClick={() => chooseMember(opt.id)}
                    className="flex w-full flex-col items-start rounded-sm px-3 py-2 text-left text-xs text-sky-100 hover:bg-[#12427A] hover:text-white"
                  >
                    <span className="font-semibold text-white">{opt.label}</span>
                    <span className="text-[11px] text-sky-200/80">{opt.hint}</span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onOperatorLicense}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#56C2D1]/70 bg-[#0B315E] px-2.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#56C2D1] hover:text-[#071B33] whitespace-nowrap sm:text-xs"
          >
            <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#56C2D1]" />
            <span>{tx.operatorBtn}</span>
          </button>

          <button
            type="button"
            onClick={onFranchise}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/35 bg-[#0B315E] px-2.5 py-2 text-[11px] font-semibold text-white transition-colors hover:border-[#E0A324] hover:text-[#E0A324] whitespace-nowrap sm:text-xs"
          >
            <Store className="h-3.5 w-3.5 shrink-0 text-[#E0A324]" />
            <span>{tx.franchiseBtn}</span>
          </button>

          <button
            type="button"
            onClick={onContact}
            className="inline-flex items-center justify-center rounded-sm bg-[#E0A324] px-3.5 py-2 text-[11px] font-bold text-[#071B33] transition-colors hover:bg-[#ebb642] whitespace-nowrap sm:text-xs"
          >
            {tx.contactBtn}
          </button>

          {/* Compact global language selector */}
          <div
            className="flex items-center gap-0.5 rounded-sm border border-sky-200/25 bg-[#05182F] p-0.5"
            role="group"
            aria-label="Language"
          >
            {(['es', 'en', 'fr', 'it'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                aria-pressed={lang === code}
                className={`rounded-sm px-2 py-1 text-[10px] font-bold uppercase transition-colors ${
                  lang === code
                    ? 'bg-[#E0A324] text-[#071B33]'
                    : 'text-sky-100/85 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Quick Triggers for Left & Right Side Menus */}
      <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#09274C] px-4 py-2 xl:hidden">
        <button
          type="button"
          onClick={onToggleLeftMobile}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-sky-200/25 bg-[#0D3463] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#E0A324]"
        >
          <Menu className="h-3.5 w-3.5 text-[#E0A324]" />
          <span>{tx.mobileLeft}</span>
        </button>
        <button
          type="button"
          onClick={onToggleRightMobile}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-sky-200/25 bg-[#0D3463] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#56C2D1]"
        >
          <Building2 className="h-3.5 w-3.5 text-[#56C2D1]" />
          <span>{tx.mobileRight}</span>
          <PanelRightOpen className="h-3.5 w-3.5 text-[#56C2D1]" />
        </button>
      </div>
    </header>
  );
}
