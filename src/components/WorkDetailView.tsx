import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface WorkDetailViewProps {
  project: ProjectItem;
  relatedProjects: ProjectItem[];
  onBackToWorks: () => void;
  onSelectWorkDetail: (project: ProjectItem) => void;
  onInquireSimilar: (project: ProjectItem) => void;
}

export const WorkDetailView: React.FC<WorkDetailViewProps> = ({
  project,
  relatedProjects,
  onBackToWorks,
  onSelectWorkDetail,
  onInquireSimilar,
}) => {
  return (
    <main className="bg-white text-[#161616]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-14 lg:py-20">
        <button
          type="button"
          onClick={onBackToWorks}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.04em] text-[#555555] cursor-pointer hover:text-[#161616]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO ARCHIVE</span>
        </button>

        {/* Header */}
        <div className="mt-10 pb-12">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#666666]">
            <span>CASE {project.indexNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="mt-4 max-w-4xl text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.14] tracking-[-0.025em] text-[#161616] text-balance">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555555]">
            {project.summary}
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-[#EAEAE6] pt-7 lg:grid-cols-4">
            <div>
              <span className="block font-mono-tabular text-[11px] text-[#888884]">
                CLIENT
              </span>
              <span className="mt-1.5 block text-sm font-medium text-[#161616]">
                {project.client}
              </span>
            </div>
            <div>
              <span className="block font-mono-tabular text-[11px] text-[#888884]">
                SECTOR
              </span>
              <span className="mt-1.5 block text-sm font-medium text-[#161616]">
                {project.sector}
              </span>
            </div>
            <div>
              <span className="block font-mono-tabular text-[11px] text-[#888884]">
                DISCIPLINE
              </span>
              <span className="mt-1.5 block text-sm font-medium text-[#161616]">
                {project.categoryLabel}
              </span>
            </div>
            <div>
              <span className="block font-mono-tabular text-[11px] text-[#888884]">
                YEAR
              </span>
              <span className="mt-1.5 block font-mono-tabular text-sm font-medium text-[#161616]">
                {project.year}
              </span>
            </div>
          </div>
        </div>

        {/* Borderless Wide Hero Visual */}
        <div className="mt-4">
          <ProjectVisual project={project} aspectClass="aspect-[16/9]" />
        </div>

        {/* Additional Ordered Project Images */}
        {project.images && project.images.length > 1 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {project.images.slice(1).map((imgUrl, idx) => (
              <div key={`${imgUrl}-${idx}`} className="overflow-hidden bg-[#F4F4F1]">
                <img
                  src={imgUrl}
                  alt={`${project.title} 추가 이미지 ${idx + 2}`}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Narrative & Specs */}
        <div className="mt-20 grid grid-cols-1 gap-16 pb-20 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <div>
              <p className="font-mono-tabular text-xs text-[#888884]">
                01 · PROJECT PURPOSE
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#161616]">프로젝트 목적</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#555555]">
                {project.purpose}
              </p>
            </div>

            <div>
              <p className="font-mono-tabular text-xs text-[#888884]">
                02 · DESIGN DIRECTION
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#161616]">디자인 방향성</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#555555]">
                {project.direction}
              </p>
            </div>

            <div>
              <p className="font-mono-tabular text-xs text-[#888884]">
                03 · PROJECT OUTCOME
              </p>
              <h2 className="mt-2 text-xl font-bold text-[#161616]">수행 결과 및 성과</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#161616]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <div className="bg-[#F7F7F5] p-8">
              <p className="font-mono-tabular text-xs text-[#888884]">
                DELIVERABLES &amp; SPECS
              </p>
              <h3 className="mt-2 text-base font-bold text-[#161616]">수행 범위</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#161616]">
                {project.scope.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>

              <h3 className="mt-8 text-base font-bold text-[#161616]">
                인쇄 및 제작 사양
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                {project.productionSpecs}
              </p>

              <button
                type="button"
                onClick={() => onInquireSimilar(project)}
                className="mt-9 flex w-full items-center justify-center gap-2 bg-[#161616] px-5 py-3.5 text-xs font-medium tracking-[0.06em] text-white cursor-pointer transition-colors hover:bg-[#333333]"
              >
                <span>유사 프로젝트 문의하기</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-[11px] text-[#666666]">
                클릭 시 프로젝트명과 분야가 문의 양식에 자동 입력됩니다.
              </p>
            </div>
          </div>
        </div>

        {/* Related Works */}
        {relatedProjects.length > 0 && (
          <div className="border-t border-[#EAEAE6] pt-16">
            <div className="flex items-center justify-between pb-8">
              <h2 className="text-lg font-bold text-[#161616]">다른 주요 프로젝트</h2>
              <button
                type="button"
                onClick={onBackToWorks}
                className="border-b border-[#161616] pb-0.5 text-xs font-medium text-[#161616] cursor-pointer"
              >
                전체 보기
              </button>
            </div>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {relatedProjects.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectWorkDetail(rel)}
                  className="group block text-left cursor-pointer"
                >
                  <ProjectVisual project={rel} aspectClass="aspect-[4/3]" />
                  <p className="mt-3.5 text-[11px] font-mono-tabular text-[#777773]">
                    {rel.indexNumber} · {rel.categoryLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#161616] group-hover:underline underline-offset-4">
                    {rel.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
