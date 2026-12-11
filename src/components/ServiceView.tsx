import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/initialData';
import { ProjectCategory } from '../types';

interface ServiceViewProps {
  onFilterWorksByService: (category: ProjectCategory) => void;
  onOpenInquiry: (presetType?: string) => void;
}

export const ServiceView: React.FC<ServiceViewProps> = ({
  onFilterWorksByService,
  onOpenInquiry,
}) => {
  return (
    <main className="bg-white text-[#161616]">
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
            SERVICE &amp; PRODUCTION
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#161616] text-balance">
            기획부터 시각디자인, 인쇄 감리 및 납품까지 통합 솔루션을 제공합니다.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-[#555555]">
            각 서비스 영역을 선택하면 해당 분야의 실제 포트폴리오를 바로 확인하실 수
            있습니다.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="divide-y divide-[#EAEAE6] border-t border-[#EAEAE6]">
            {SERVICES.map((srv) => (
              <div
                key={srv.number}
                className="grid grid-cols-1 gap-8 py-14 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono-tabular text-xs text-[#888884]">
                    {srv.number}
                  </span>
                  <h2 className="font-display mt-2 text-2xl font-bold text-[#161616]">
                    {srv.titleEn}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#555555]">
                    {srv.titleKo}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-[15px] leading-[1.75] text-[#161616]">
                    {srv.description}
                  </p>
                  <div className="mt-6 space-y-3 text-xs">
                    <div>
                      <span className="text-[#888884]">주요 제작 품목 — </span>
                      <span className="font-medium text-[#161616]">
                        {srv.items.join(' · ')}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#888884]">산출물 — </span>
                      <span className="text-[#555555]">{srv.deliverables}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-start gap-3 lg:col-span-3 lg:items-end">
                  <button
                    type="button"
                    onClick={() => onFilterWorksByService(srv.categoryFilter)}
                    className="inline-flex items-center gap-1.5 border-b border-[#161616] pb-1 text-xs font-medium text-[#161616] cursor-pointer hover:opacity-60"
                  >
                    <span>해당 분야 포트폴리오</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(srv.titleKo)}
                    className="mt-2 inline-flex items-center gap-1.5 bg-[#161616] px-5 py-3 text-xs font-medium text-white cursor-pointer transition-colors hover:bg-[#333333]"
                  >
                    <span>견적 문의하기</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
