import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInquiry }) => {
  return (
    <>
      <footer className="border-t border-[#DADAD7] bg-[#F5F5F2] pb-20 sm:pb-12">
        <div className="mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 lg:px-12 lg:pt-16">
          <div className="grid grid-cols-1 gap-10 border-b border-[#DADAD7] pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-lg font-bold tracking-[-0.02em] text-[#161616]">
                GEUNGJIGYONG®
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#555555]">
                기업과 공공기관의 목적을 이해하고, 디자인부터 인쇄·제작 감리까지 책임지는
                시각디자인 전문 스튜디오 긍지굥입니다.
              </p>
              <p className="mt-4 text-xs text-[#555555]">
                여성기업 확인서 보유 · 공공기관 입찰 및 납품 전문
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium tracking-[0.06em] text-[#888884]">
                NAVIGATION
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#161616]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="cursor-pointer hover:underline underline-offset-4"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="cursor-pointer hover:underline underline-offset-4"
                  >
                    About Studio
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('works')}
                    className="cursor-pointer hover:underline underline-offset-4"
                  >
                    Archive
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('service')}
                    className="cursor-pointer hover:underline underline-offset-4"
                  >
                    Service & Print
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="cursor-pointer hover:underline underline-offset-4"
                  >
                    Project Inquiry
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-medium tracking-[0.06em] text-[#888884]">
                STUDIO CONTACT
              </p>
              <div className="mt-4 space-y-2 text-sm text-[#161616]">
                <p>서울특별시 마포구 성미산로 112, 3F</p>
                <p className="font-mono-tabular">contact@geungjigyong.co.kr</p>
                <p className="font-mono-tabular">02-6241-0815 (평일 09:30 – 18:30)</p>
              </div>
              <div className="mt-5 flex items-center gap-5 text-xs">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="inline-flex items-center gap-1 font-medium text-[#161616] underline underline-offset-4 cursor-pointer"
                >
                  <span>견적 및 상담 신청</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="text-[#555555] hover:text-[#161616] underline underline-offset-4 cursor-pointer"
                >
                  Admin Console
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-[#555555] sm:flex-row sm:items-center">
            <p className="font-mono-tabular">
              © 2026 GEUNGJIGYONG DESIGN STUDIO. ALL RIGHTS RESERVED.
            </p>
            <p>Visual Communication · Editorial · Brand · Exhibition · Print</p>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed Inquiry Bar (<= 52px, under 15% mobile viewport height) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#161616] bg-[#161616] text-white sm:hidden">
        <button
          type="button"
          onClick={onOpenInquiry}
          className="flex h-12 w-full items-center justify-between px-5 text-xs font-medium tracking-[0.06em]"
        >
          <span>프로젝트 상담 및 견적 문의</span>
          <span className="inline-flex items-center gap-1">
            INQUIRY <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </>
  );
};
