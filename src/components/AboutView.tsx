import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ClientLogoItem, ClientSector } from '../types';
import { CLIENT_SECTORS } from '../data/initialData';
import { ClientLogos } from './ClientLogos';

interface AboutViewProps {
  clientLogos: ClientLogoItem[];
  onOpenInquiry: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  clientLogos,
  onOpenInquiry,
}) => {
  const [selectedSector, setSelectedSector] = useState<'ALL' | ClientSector>('ALL');

  const filteredLogos = useMemo(() => {
    if (selectedSector === 'ALL') return clientLogos;
    return clientLogos.filter((logo) => logo.sector === selectedSector);
  }, [clientLogos, selectedSector]);

  return (
    <main className="bg-white text-[#161616]">
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="font-mono-tabular text-xs tracking-[0.08em] text-[#666666]">
            ABOUT STUDIO · GEUNGJIGYONG®
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#161616] text-balance">
            기업과 기관의 시각 커뮤니케이션을 전담하는 전문 디자인 파트너.
          </h1>
          <p className="mt-7 max-w-2xl text-[15px] leading-[1.8] text-[#555555]">
            긍지굥은 단순한 그래픽 제작 외주 스튜디오가 아닙니다. 프로젝트의 배경과
            정책적·비즈니스 목적을 먼저 이해하고, 기획에서 편집·브랜드·전시 디자인, 그리고
            인쇄 및 현장 감리까지 전 과정을 일관되게 관리하는 시각디자인 전문 기업입니다.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F7F5] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold text-[#161616]">핵심 역량 및 인증</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                공공기관 및 기업 실무자가 안심하고 프로젝트를 위임할 수 있는 객관적 기준을
                갖추고 있습니다.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2 lg:col-span-8">
              <div>
                <p className="font-mono-tabular text-xs text-[#888884]">01 · SENIOR LEAD</p>
                <h3 className="mt-2.5 text-lg font-semibold text-[#161616]">
                  10년 이상 시니어 디자이너 전담
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#555555]">
                  프로젝트 규모와 무관하게 경력 10년 이상의 책임 디자이너가 초기 미팅부터
                  최종 납품까지 직접 참여해 흔들림 없는 완성도를 보장합니다.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xs text-[#888884]">02 · CERTIFICATION</p>
                <h3 className="mt-2.5 text-lg font-semibold text-[#161616]">
                  여성기업 확인서 및 공공 입찰 역량
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#555555]">
                  공식 여성기업 인증과 공공기관 과업지시서·행정 서류 대응 경험을 바탕으로
                  수의계약 및 경쟁입찰 프로젝트 전반을 매끄럽게 수행합니다.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xs text-[#888884]">03 · SUPERVISION</p>
                <h3 className="mt-2.5 text-lg font-semibold text-[#161616]">
                  인쇄·후가공 직영 감리 시스템
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#555555]">
                  종이 물성 제안, 컬러 교정, 박·형압·사철 제본 테스트, 인쇄소 기장 감리를
                  통해 화면과 실물 결과물 사이의 오차를 최소화합니다.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xs text-[#888884]">04 · PROCESS</p>
                <h3 className="mt-2.5 text-lg font-semibold text-[#161616]">
                  완성도 중심의 단계별 검수 체계
                </h3>
                <p className="mt-2.5 text-sm leading-[1.75] text-[#555555]">
                  협의된 디자인 방향 내 충분한 피드백 수렴과 3차 교정·교열 체크리스트를
                  적용해 오탈자와 제작 사고를 사전에 차단합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cooperation Sectors Filter & Full Horizontal Client Logo Wall */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-[#EAEAE6] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-tabular text-xs text-[#666666]">
                OUR CLIENTS &amp; PARTNERS
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#161616] sm:text-3xl">
                주요 협력 분야 및 고객사
              </h2>
            </div>

            <span className="font-mono-tabular text-xs text-[#666666]">
              {filteredLogos.length} CLIENTS
            </span>
          </div>

          {/* Interactive Sector Filter Bar */}
          <div
            role="tablist"
            aria-label="협력 산업군 필터"
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#EAEAE6] pb-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSector === 'ALL'}
              onClick={() => setSelectedSector('ALL')}
              className={`relative pb-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedSector === 'ALL'
                  ? 'text-[#161616]'
                  : 'text-[#888884] hover:text-[#161616]'
              }`}
            >
              전체
              {selectedSector === 'ALL' && (
                <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-[#161616]" />
              )}
            </button>

            {CLIENT_SECTORS.map((sec) => {
              const sectorName = sec.name as ClientSector;
              const isActive = selectedSector === sectorName;
              return (
                <button
                  key={sec.name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() =>
                    setSelectedSector(isActive ? 'ALL' : sectorName)
                  }
                  className={`relative pb-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#161616]'
                      : 'text-[#888884] hover:text-[#161616]'
                  }`}
                >
                  {sec.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-[#161616]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-12">
            {filteredLogos.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-sm text-[#555555]">
                  선택하신 산업군({selectedSector})에 등록된 고객사 로고가 없습니다.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedSector('ALL')}
                  className="mt-4 border-b border-[#161616] pb-0.5 text-xs font-medium text-[#161616] cursor-pointer"
                >
                  전체 고객사 보기
                </button>
              </div>
            ) : (
              <ClientLogos
                logos={filteredLogos}
                columnsClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                showSector
              />
            )}
          </div>

          <div className="mt-16 bg-[#111111] p-9 text-white sm:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-xl font-semibold">
                  기관·기업 소개서 및 실적 포트폴리오 자료가 필요하신가요?
                </p>
                <p className="mt-2 text-sm text-[#C8C8C4]">
                  입찰 제안 및 내부 검토용 스튜디오 소개서와 견적 기준을 빠르게 전달해
                  드립니다.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-semibold text-[#111111] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#EAEAE6] self-start lg:self-auto"
              >
                <span>프로젝트 및 제안서 문의하기</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
