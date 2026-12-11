import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface WorksViewProps {
  projects: ProjectItem[];
  initialFilter: 'ALL' | ProjectCategory;
  onSelectWorkDetail: (project: ProjectItem) => void;
  onOpenInquiry: () => void;
}

const FILTER_TABS: { label: string; value: 'ALL' | ProjectCategory }[] = [
  { label: 'ALL', value: 'ALL' },
  { label: 'EDITORIAL', value: 'EDITORIAL' },
  { label: 'GRAPHIC', value: 'GRAPHIC' },
  { label: 'BRAND', value: 'BRAND' },
  { label: 'EVENT', value: 'EVENT' },
  { label: 'PRINT', value: 'PRINT' },
];

const MASONRY_RATIOS = [
  'aspect-[3/4]',
  'aspect-[4/3]',
  'aspect-[16/11]',
  'aspect-[4/5]',
  'aspect-[1/1]',
  'aspect-[3/4]',
];

export const WorksView: React.FC<WorksViewProps> = ({
  projects,
  initialFilter,
  onSelectWorkDetail,
  onOpenInquiry,
}) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | ProjectCategory>(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = activeFilter === 'ALL' || p.category === activeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.sector.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [projects, activeFilter, searchQuery]);

  return (
    <main className="bg-white text-[#161616]">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
                ARCHIVE · PORTFOLIO DIRECTORY
              </p>
              <h1 className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-[-0.03em] text-[#161616]">
                Archive.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#555555]">
                긍지굥이 수행한 전체 프로젝트 아카이브입니다. 작업물을 클릭하면 프로젝트의
                목적, 디자인 방향성, 인쇄·제작 사양이 담긴 상세 페이지로 이동합니다.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-[#888884]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="프로젝트명, 기관명 검색"
                className="w-full border-b border-[#DADAD7] bg-transparent py-2.5 pl-6 text-xs text-[#161616] placeholder:text-[#888884] focus:border-[#161616] focus:outline-none"
              />
            </div>
          </div>

          {/* Minimal Typographic Filter Strip */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAEAE6] pb-4">
            <div className="flex flex-wrap items-center gap-6">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    className={`relative pb-1 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isActive
                        ? 'text-[#161616]'
                        : 'text-[#888884] hover:text-[#161616]'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-[#161616]" />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="font-mono-tabular text-xs text-[#666666]">
              {filteredProjects.length} PROJECTS
            </span>
          </div>

          {/* Free-form Asymmetric Masonry Grid — Clicking opens full Case Study Detail View */}
          {filteredProjects.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-sm text-[#555555]">
                선택하신 조건에 해당하는 프로젝트가 없습니다.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('ALL');
                  setSearchQuery('');
                }}
                className="mt-5 border-b border-[#161616] pb-1 text-xs font-medium text-[#161616] cursor-pointer"
              >
                전체 보기
              </button>
            </div>
          ) : (
            <div className="mt-14 columns-1 gap-x-10 space-y-16 md:columns-2 lg:columns-3">
              {filteredProjects.map((project, idx) => (
                <article key={project.id} className="break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => onSelectWorkDetail(project)}
                    className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161616]"
                  >
                    <ProjectVisual
                      project={project}
                      aspectClass={MASONRY_RATIOS[idx % MASONRY_RATIOS.length]}
                    />
                    <div className="mt-4 flex items-baseline justify-between gap-2 text-[11px] font-mono-tabular text-[#777773]">
                      <span>
                        {project.indexNumber} · {project.categoryLabel}
                      </span>
                      <span>{project.year}</span>
                    </div>
                    <h2 className="mt-1 text-base font-semibold text-[#161616] group-hover:underline underline-offset-4">
                      {project.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#666666]">
                      {project.client} · {project.sector}
                    </p>
                  </button>
                </article>
              ))}
            </div>
          )}

          <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-[#EAEAE6] pt-12 sm:flex-row sm:items-center">
            <div>
              <p className="text-lg font-semibold text-[#161616]">
                유사한 분야의 프로젝트 레퍼런스나 견적이 필요하신가요?
              </p>
              <p className="mt-1 text-sm text-[#555555]">
                과업 범위와 수량을 알려주시면 맞춤형 포트폴리오와 견적서를 회신드립니다.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-1.5 bg-[#161616] px-6 py-3.5 text-xs font-medium text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#333333]"
            >
              <span>프로젝트 문의하기</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
