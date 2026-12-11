import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface ArchiveModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (project: ProjectItem) => void;
  onOpenFullDetail: (project: ProjectItem) => void;
}

export const ArchiveModal: React.FC<ArchiveModalProps> = ({
  project,
  onClose,
  onInquireSimilar,
  onOpenFullDetail,
}) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const gallery = useMemo(() => {
    if (!project) return [];
    if (project.images && project.images.length > 0) return project.images;
    return project.imageUrl ? [project.imageUrl] : [];
  }, [project]);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const displayProject: ProjectItem = {
    ...project,
    imageUrl: gallery[activeImageIdx] ?? project.imageUrl,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-[#161616] bg-white text-[#161616]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DADAD7] px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#555555]">
            <span>ARCHIVE {project.indexNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="아카이브 팝업 닫기"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#DADAD7] text-[#161616] cursor-pointer transition-colors hover:border-[#161616] hover:bg-[#161616] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b border-[#DADAD7] bg-[#F5F5F2] p-6 lg:col-span-7 lg:border-r lg:border-b-0">
            <ProjectVisual project={displayProject} aspectClass="aspect-[4/3]" />

            {gallery.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {gallery.map((url, idx) => (
                    <button
                      key={`${url}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`border p-0.5 cursor-pointer ${
                        activeImageIdx === idx
                          ? 'border-[#161616] ring-1 ring-[#161616]'
                          : 'border-[#DADAD7] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={url}
                        alt={`${project.title} ${idx + 1}`}
                        className="h-10 w-14 object-cover"
                      />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="이전 이미지"
                    onClick={() =>
                      setActiveImageIdx(
                        (prev) => (prev - 1 + gallery.length) % gallery.length
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#DADAD7] bg-white cursor-pointer hover:border-[#161616]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="다음 이미지"
                    onClick={() =>
                      setActiveImageIdx((prev) => (prev + 1) % gallery.length)
                    }
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#DADAD7] bg-white cursor-pointer hover:border-[#161616]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs text-[#555555]">
                {project.client} · {project.sector}
              </p>
              <h3
                id="archive-modal-title"
                className="mt-2 text-xl font-semibold leading-snug text-[#161616]"
              >
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#555555]">
                {project.summary}
              </p>

              <div className="mt-6 space-y-3 border-t border-[#DADAD7] pt-5 text-xs">
                <div>
                  <span className="block text-[#888884]">수행 범위</span>
                  <span className="mt-1 block text-[#161616]">
                    {project.scope.join(' · ')}
                  </span>
                </div>
                <div>
                  <span className="block text-[#888884]">제작 및 인쇄 사양</span>
                  <span className="mt-1 block text-[#161616]">
                    {project.productionSpecs}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2.5 border-t border-[#DADAD7] pt-6">
              <button
                type="button"
                onClick={() => onInquireSimilar(project)}
                className="inline-flex w-full items-center justify-center gap-1.5 bg-[#161616] px-4 py-3 text-xs font-medium tracking-[0.05em] text-white cursor-pointer transition-colors hover:bg-[#333333]"
              >
                <span>유사 프로젝트 문의하기</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenFullDetail(project)}
                className="inline-flex w-full items-center justify-center border border-[#DADAD7] bg-white px-4 py-2.5 text-xs font-medium text-[#161616] cursor-pointer transition-colors hover:border-[#161616]"
              >
                상세 케이스 스터디 보기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
