export type Lang = 'es' | 'en' | 'fr' | 'it';

export type ProjectStatus = 'active' | 'for_sale' | 'development';

export type ProjectCategory =
  | 'education'
  | 'languages'
  | 'signature'
  | 'certification'
  | 'editorial'
  | 'trade'
  | 'tourism'
  | 'marketplace';

export type LocalizedText = Record<Lang, string>;

export interface ProjectSubdomain {
  id: string;
  subdomain: string;
  fullDomain: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  category: ProjectCategory;
  status: ProjectStatus;
  showHoldingAttribution: boolean;
  externalUrl?: string;
  priceUsd?: number;
  leaseMonthlyUsd?: number;
  clauseRef?: string;
  imageUrl?: string;
  highlights: Record<Lang, string[]>;
  ctaLabel: LocalizedText;
  isCoreDivision?: boolean;
  createdAt: string;
}

export interface SignatureRecord {
  id: string;
  holderName: string;
  organization: string;
  email: string;
  tier: 'B2_QR' | 'ADVANCED_EA';
  issuanceMode: 'automated' | 'assisted';
  jurisdiction: string;
  hash: string;
  issuedAt: string;
  expiresAt: string;
  verificationCode: string;
}

export interface EquivalencyRequest {
  id: string;
  fullName: string;
  email: string;
  country: string;
  sector: string;
  level: 'operational' | 'middle' | 'executive' | 'specialized';
  yearsExperience: string;
  unfinishedStudies: string;
  wantsApostille: boolean;
  wantsHomologation: boolean;
  submittedAt: string;
}

export interface CertificationRecord {
  code: string;
  companyName: string;
  country: string;
  sector: string;
  standard: string;
  issuedDate: string;
  validUntil: string;
  status: 'Active' | 'In Review';
}

export interface SubdomainInquiry {
  id: string;
  subdomain: string;
  fullName: string;
  email: string;
  organization: string;
  intent: 'purchase' | 'lease' | 'partnership';
  offerUsd: string;
  message: string;
  submittedAt: string;
}
