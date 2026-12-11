import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';
import { ClientLogoItem, PageView, ProjectCategory, ProjectItem } from '../types';
import { CLIENT_SECTORS, SERVICES } from '../data/initialData';
import { ProjectVisual } from './ProjectVisual';
import { ClientLogos } from './ClientLogos';

interface HomeViewProps {
  projects: ProjectItem[];
  clientLogos: ClientLogoItem[];
  onNavigate: (page: PageView) => void;
  onSelectWorkDetail: (project: ProjectItem) => void;
  onFilterWorksByService: (category: ProjectCategory) => void;
  onOpenInquiry: (presetType?: string) => void;
}

const ARCHIVE_FILTERS: { label: string; value: 'ALL' | ProjectCategory }[] = [
  { label: 'ALL', value: 'ALL' },
  { label: 'EDITORIAL', value: 'EDITORIAL' },
  { label: 'GRAPHIC', value: 'GRAPHIC' },
  { label: 'BRAND', value: 'BRAND' },
  { label: 'EVENT', value: 'EVENT' },
  { label: 'PRINT', value: 'PRINT' },
];

const PROCESS_STEPS = [
  {
    step: '01',
    en: 'Consultation',
    ko: '프로젝트 상담',
    desc: '의뢰 목적, 작업 범위, 일정 및 제작 사양을 정밀하게 협의합니다.',
    offsetClass: 'lg:mt-0',
  },
  {
    step: '02',
    en: 'Direction',
    ko: '디자인 방향 설정',
    desc: '원고와 레퍼런스를 분석해 매체에 맞는 시각 콘셉트와 그리드를 수립합니다.',
    offsetClass: 'lg:mt-12',
  },
  {
    step: '03',
    en: 'Design',
    ko: '디자인 개발',
    desc: '시안 제작과 체계적인 피드백 반영으로 완성도를 정교하게 끌어올립니다.',
    offsetClass: 'lg:mt-4',
  },
  {
    step: '04',
    en: 'Production',
    ko: '최종 컨펌 및 제작',
    desc: '지류 선정, 후가공 테스트, 인쇄소 현장 감리를 직접 진행합니다.',
    offsetClass: 'lg:mt-16',
  },
  {
    step: '05',
    en: 'Delivery',
    ko: '검수 및 납품',
    desc: '전수 품질 검수 후 약속된 일정과 장소에 맞춰 안전하게 납품합니다.',
    offsetClass: 'lg:mt-8',
  },
];

const WHY_PILLARS = [
  {
    num: '01',
    en: 'Professional Expertise',
    ko: '10년 이상 시니어 디자이너 전담',
    desc: '경력 10년 이상의 전문 디자이너가 프로젝트 기획부터 직접 참여하여 공공기관과 기업의 목적, 매체 특성에 부합하는 완성도 높은 시각 언어를 구현합니다.',
  },
  {
    num: '02',
    en: 'Responsible Communication',
    ko: '체계적 소통과 완성도 중심 수정',
    desc: '실무 담당자의 업무 부담을 줄이는 명확한 일정 관리와 문서화된 피드백 반영 프로세스를 통해 협의된 방향 내에서 최상의 결과물을 도출합니다.',
  },
  {
    num: '03',
    en: 'One-stop Solution',
    ko: '디자인부터 인쇄·감리·납품까지 통합 관리',
    desc: '단순 파일 납품에 그치지 않고 종이 물성 제안, 박·형압 후가공, 오프셋 인쇄 현장 감리, 최종 검수 및 배본까지 원스톱으로 책임집니다.',
  },
  {
    num: '04',
    en: 'Reliable Partnership',
    ko: '공공·기업 프로젝트에 검증된 여성기업 파트너',
    desc: '여성기업 확인서를 보유한 전문 스튜디오로서 공공기관, 지자체, 대기업 및 협회의 행정 절차와 납품 기준에 맞춘 안정적인 협업 환경을 제공합니다.',
  },
];

const ARCHIVE_ASPECTS = [
  'aspect-[3/4]',
  'aspect-[4/3]',
  'aspect-[1/1]',
  'aspect-[4/5]',
  'aspect-[16/11]',
  'aspect-[3/4]',
  'aspect-[4/3]',
  'aspect-[4/5]',
];

export const HomeView: React.FC<HomeViewProps> = ({
  projects,
  clientLogos,
  onNavigate,
  onSelectWorkDetail,
  onFilterWorksByService,
  onOpenInquiry,
}) => {
  const [archiveFilter, setArchiveFilter] = useState<'ALL' | ProjectCategory>('ALL');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showKakaoInfo, setShowKakaoInfo] = useState(false);

  const heroVisuals = useMemo(() => {
    const withImages = projects.filter((p) => Boolean(p.imageUrl));
    return withImages.length >= 2 ? withImages : projects;
  }, [projects]);

  const primaryHeroWork = heroVisuals[0];
  const secondaryHeroWork = heroVisuals[1] || heroVisuals[0];
  const tertiaryHeroWork = heroVisuals[4] || heroVisuals[2] || heroVisuals[0];

  const filteredArchive = useMemo(() => {
    return archiveFilter === 'ALL'
      ? projects
      : projects.filter((p) => p.category === archiveFilter);
  }, [projects, archiveFilter]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('contact@geungjigyong.co.kr');
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <main className="bg-white text-[#161616]">
      {/* TOP HERO VISUAL */}
      <section className="pt-10 pb-24 sm:pt-14 sm:pb-32 lg:pt-16 lg:pb-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 text-[11px] font-mono-tabular tracking-[0.08em] text-[#666666]">
            <span>GEUNGJIGYONG DESIGN STUDIO · SEOUL</span>
            <span>VISUAL COMMUNICATION · EDITORIAL · BRAND · EXHIBITION · PRINT</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-5 flex flex-col justify-between">
              <h1 className="font-display text-[clamp(2.4rem,4.6vw,4.35rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#161616] text-balance">
                Beyond Design,
                <br />
                Towards Value.
              </h1>

              <p className="mt-6 text-lg font-medium leading-snug text-[#161616] sm:text-xl">
                목적을 이해하고, 전문성으로 완성하는 디자인.
              </p>

              <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-[#555555]">
                기업과 공공기관의 가치를 효과적인 시각 언어로 구현합니다. 기획부터
                편집·브랜드·전시 디자인, 인쇄·제작 감리까지 전 과정을 함께합니다.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onOpenInquiry()}
                  className="inline-flex items-center gap-2 bg-[#161616] px-6 py-3.5 text-xs font-medium tracking-[0.06em] text-white cursor-pointer transition-colors duration-150 hover:bg-[#333333]"
                >
                  <span>프로젝트 문의하기</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#archive-section"
                  className="inline-flex items-center gap-1.5 border-b border-[#161616] pb-1 text-xs font-medium tracking-[0.06em] text-[#161616] cursor-pointer transition-opacity hover:opacity-60"
                >
                  <span>ARCHIVE EXPLORE</span>
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {tertiaryHeroWork && (
                <div className="mt-14 hidden lg:block w-[74%]">
                  <button
                    type="button"
                    onClick={() => onSelectWorkDetail(tertiaryHeroWork)}
                    className="group block w-full text-left cursor-pointer"
                  >
                    <ProjectVisual
                      project={tertiaryHeroWork}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="mt-2.5 flex items-baseline justify-between gap-3">
                      <span className="text-xs font-medium text-[#161616] group-hover:underline underline-offset-4">
                        {tertiaryHeroWork.title}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#777773]">
                        {tertiaryHeroWork.year}
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end">
                {primaryHeroWork && (
                  <div className="sm:col-span-8">
                    <button
                      type="button"
                      onClick={() => onSelectWorkDetail(primaryHeroWork)}
                      className="group block w-full text-left cursor-pointer"
                    >
                      <ProjectVisual
                        project={primaryHeroWork}
                        aspectClass="aspect-[4/5]"
                      />
                      <div className="mt-3 flex items-baseline justify-between gap-3">
                        <span className="text-xs font-medium text-[#161616] group-hover:underline underline-offset-4">
                          {primaryHeroWork.title}
                        </span>
                        <span className="font-mono-tabular text-[11px] text-[#777773]">
                          {primaryHeroWork.categoryLabel}
                        </span>
                      </div>
                    </button>
                  </div>
                )}

                {secondaryHeroWork && (
                  <div className="sm:col-span-4 sm:pb-12">
                    <button
                      type="button"
                      onClick={() => onSelectWorkDetail(secondaryHeroWork)}
                      className="group block w-full text-left cursor-pointer"
                    >
                      <ProjectVisual
                        project={secondaryHeroWork}
                        aspectClass="aspect-[3/4]"
                      />
                      <p className="mt-3 text-xs font-medium text-[#161616] group-hover:underline underline-offset-4">
                        {secondaryHeroWork.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#666666]">
                        {secondaryHeroWork.client}
                      </p>
                    </button>

                    <div className="mt-10 hidden sm:block space-y-1.5 text-[11px] text-[#666666]">
                      <p>10년+ 시니어 디자이너 전담</p>
                      <p>여성기업 확인서 보유</p>
                      <p>디자인·인쇄 원스톱 감리</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 01. ARCHIVE (Unified algorithm: clicking opens WorkDetailView directly) */}
      <section id="archive-section" className="border-t border-[#EAEAE6] py-24 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
                01 · ARCHIVE
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.02em] text-[#161616] sm:text-4xl">
                Archive.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              {ARCHIVE_FILTERS.map((tab) => {
                const active = archiveFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setArchiveFilter(tab.value)}
                    className={`relative pb-1 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'text-[#161616]'
                        : 'text-[#888884] hover:text-[#161616]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-[#161616]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="columns-1 gap-x-10 space-y-16 sm:columns-2 lg:columns-3">
            {filteredArchive.map((item, idx) => (
              <div key={item.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => onSelectWorkDetail(item)}
                  className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
                >
                  <ProjectVisual
                    project={item}
                    aspectClass={ARCHIVE_ASPECTS[idx % ARCHIVE_ASPECTS.length]}
                  />
                  <div className="mt-3.5 flex items-baseline justify-between gap-3">
                    <p className="text-sm font-medium text-[#161616] group-hover:underline underline-offset-4">
                      {item.title}
                    </p>
                    <span className="font-mono-tabular text-[11px] text-[#777773] shrink-0">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#666666]">
                    {item.client} · {item.categoryLabel}
                  </p>
                </button>
              </div>
            ))}
          </div>

          <div className="mt-20 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="inline-flex items-center gap-2 border-b border-[#161616] pb-1 text-xs font-medium tracking-[0.08em] text-[#161616] cursor-pointer hover:opacity-60"
            >
              <span>ALL ARCHIVE ({projects.length})</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 02. WHY GEUNGJIGYONG */}
      <section className="bg-[#F7F7F5] py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
                  02 · WHY GEUNGJIGYONG
                </p>
                <h2 className="mt-4 text-2xl font-bold leading-[1.3] tracking-[-0.02em] text-[#161616] sm:text-4xl text-balance">
                  좋은 디자인은 기본,
                  <br />
                  신뢰할 수 있는 과정까지.
                </h2>
                <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-[#555555]">
                  공공기관과 기업의 프로젝트는 감각적인 시안만으로 완성되지 않습니다.
                  명확한 커뮤니케이션, 일정 준수, 그리고 인쇄·제작 현장의 완성도까지
                  책임지는 체계가 결과의 차이를 만듭니다.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="mt-10 inline-flex items-center gap-1.5 border-b border-[#161616] pb-1 text-xs font-medium tracking-[0.06em] text-[#161616] cursor-pointer hover:opacity-60"
                >
                  <span>스튜디오 역량 자세히 보기</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-16 lg:col-span-6 lg:col-start-7">
              {WHY_PILLARS.map((item) => (
                <div key={item.num} className="group">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tabular text-xs text-[#888884]">
                      {item.num}
                    </span>
                    <span className="font-display text-xs font-medium tracking-[0.06em] text-[#666666] uppercase">
                      {item.en}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-semibold text-[#161616]">
                    {item.ko}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-[#555555]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03. OUR CLIENTS */}
      <section className="py-24 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
                03 · OUR CLIENTS
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-snug tracking-[-0.02em] text-[#161616] sm:text-3xl text-balance">
                다양한 기관과 기업이
                <br />
                긍지굥과 함께합니다.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-[#555555]">
                중앙부처 산하기관, 지방자치단체, 문화예술기관부터 대기업 및 글로벌
                파트너까지 각 분야의 기준에 맞춘 시각 커뮤니케이션을 수행합니다.
              </p>

              <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-[#555555]">
                {CLIENT_SECTORS.map((sec) => (
                  <span key={sec.name} className="text-[#161616]">
                    {sec.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ClientLogos logos={clientLogos.slice(0, 8)} />

              <div className="mt-14 flex flex-wrap gap-12 border-t border-[#EAEAE6] pt-10">
                <div>
                  <p className="font-display font-mono-tabular text-3xl font-bold text-[#161616]">
                    10+ Yrs
                  </p>
                  <p className="mt-1.5 text-xs text-[#666666]">시니어 디자이너 경력</p>
                </div>
                <div>
                  <p className="font-display font-mono-tabular text-3xl font-bold text-[#161616]">
                    9 Sectors
                  </p>
                  <p className="mt-1.5 text-xs text-[#666666]">공공·기업 수행 산업군</p>
                </div>
                <div>
                  <p className="font-display font-mono-tabular text-3xl font-bold text-[#161616]">
                    One-Stop
                  </p>
                  <p className="mt-1.5 text-xs text-[#666666]">디자인·인쇄·납품 직영</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04. WHAT WE DO */}
      <section className="border-t border-[#EAEAE6] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
                04 · WHAT WE DO
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#161616] sm:text-3xl">
                전문 분야별 디자인 및 제작 서비스
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('service')}
              className="inline-flex items-center gap-1.5 border-b border-[#161616] pb-1 text-xs font-medium tracking-[0.06em] text-[#161616] cursor-pointer hover:opacity-60 self-start sm:self-auto"
            >
              <span>SERVICE DETAIL</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-[#EAEAE6]">
            {SERVICES.map((srv) => (
              <button
                key={srv.number}
                type="button"
                onClick={() => onFilterWorksByService(srv.categoryFilter)}
                className="group grid w-full grid-cols-1 items-baseline gap-4 py-8 text-left cursor-pointer transition-all duration-200 hover:pl-3 lg:grid-cols-12"
              >
                <div className="flex items-baseline gap-6 lg:col-span-5">
                  <span className="font-mono-tabular text-xs text-[#888884]">
                    {srv.number}
                  </span>
                  <div>
                    <p className="font-display text-xl font-bold tracking-[-0.01em] text-[#161616] sm:text-2xl">
                      {srv.titleEn}
                    </p>
                    <p className="mt-1 text-xs text-[#666666]">{srv.titleKo}</p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm text-[#161616]">{srv.items.join(' · ')}</p>
                  <p className="mt-1.5 text-xs text-[#666666]">{srv.description}</p>
                </div>

                <div className="flex items-center justify-end lg:col-span-2">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#161616] opacity-70 transition-opacity group-hover:opacity-100">
                    <span>아카이브 보기</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <button
              type="button"
              onClick={() => onOpenInquiry('인쇄 및 제작')}
              className="inline-flex items-center gap-2 bg-[#161616] px-6 py-3.5 text-xs font-medium tracking-[0.05em] text-white cursor-pointer transition-colors hover:bg-[#333333]"
            >
              <span>디자인 및 제작 견적 문의</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 05. OUR PROCESS */}
      <section className="bg-[#F7F7F5] py-24 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="max-w-xl">
            <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
              05 · OUR PROCESS
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-[#161616] sm:text-3xl">
              체계적인 과정으로 완성되는 디자인.
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className={`border-t border-[#161616] pt-5 ${item.offsetClass}`}
              >
                <span className="font-mono-tabular text-xs text-[#666666]">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-lg font-bold text-[#161616]">
                  {item.en}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#555555]">
                  {item.ko}
                </p>
                <p className="mt-4 text-xs leading-[1.7] text-[#555555]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06. CONTACT CONVERSION */}
      <section className="bg-[#111111] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#A0A09C]">
                06 · HAVE A PROJECT IN MIND?
              </p>
              <h2 className="font-display mt-4 text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white text-balance">
                Let&apos;s create
                <br />
                something meaningful.
              </h2>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.75] text-[#C8C8C4]">
                당신의 다음 프로젝트, 긍지굥과 함께하세요. 구체적인 기획이나 인쇄 사양이
                정해지지 않았더라도 목적과 일정에 맞춰 가장 합리적인 솔루션을 제안해
                드립니다.
              </p>
            </div>

            <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center gap-2 bg-white px-7 py-4 text-xs font-semibold tracking-[0.06em] text-[#111111] cursor-pointer transition-colors hover:bg-[#EAEAE6]"
              >
                <span>새로운 프로젝트 시작하기</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#C8C8C4]">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 cursor-pointer hover:text-white underline underline-offset-4"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>이메일 복사 완료</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>contact@geungjigyong.co.kr</span>
                    </>
                  )}
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setShowKakaoInfo((prev) => !prev)}
                  className="cursor-pointer hover:text-white underline underline-offset-4"
                >
                  카카오톡 채널 상담
                </button>
              </div>

              {showKakaoInfo && (
                <p className="text-xs text-[#C8C8C4]">
                  카카오톡 채널: <strong className="text-white">@긍지굥디자인</strong> (평일
                  09:30–18:30)
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
