export type PageView =
  | 'home'
  | 'about'
  | 'works'
  | 'work-detail'
  | 'service'
  | 'contact'
  | 'admin';

export type ProjectCategory =
  | 'EDITORIAL'
  | 'GRAPHIC'
  | 'BRAND'
  | 'EVENT'
  | 'PRINT';

export type ClientSector =
  | '공공기관'
  | '지방자치단체'
  | '대기업'
  | '교육기관'
  | '협회·재단'
  | '일반기업'
  | '의료기관'
  | '문화예술기관'
  | '글로벌 기업';

export interface ProjectItem {
  id: string;
  indexNumber: string;
  title: string;
  titleEn: string;
  client: string;
  sector: ClientSector;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  featured: boolean;
  imageUrl: string;
  images?: string[];
  fallbackPattern: 'editorial' | 'grid' | 'poster' | 'monolith' | 'print';
  summary: string;
  purpose: string;
  direction: string;
  scope: string[];
  productionSpecs: string;
  outcome: string;
}

export interface ServiceItem {
  number: string;
  titleEn: string;
  titleKo: string;
  categoryFilter: ProjectCategory;
  items: string[];
  description: string;
  deliverables: string;
}

export interface InquiryDraft {
  projectType: string;
  referenceProject?: string;
}

export interface InquiryRecord {
  id: string;
  createdAt: string;
  projectType: string;
  organization: string;
  contactName: string;
  contactInfo: string;
  budget: string;
  deadline: string;
  details: string;
  attachedFiles: string[];
  referenceProject?: string;
  status: '접수됨' | '상담중' | '완료';
}

export type ClientLogoShape =
  | 'square'
  | 'circle'
  | 'bars'
  | 'diamond'
  | 'grid'
  | 'cross'
  | 'frame'
  | 'triangle';

export interface ClientLogoItem {
  id: string;
  name: string;
  nameEn: string;
  sector: ClientSector;
  logoImageUrl?: string;
  shape: ClientLogoShape;
}

