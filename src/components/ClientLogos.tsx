import React from 'react';
import { ClientLogoItem } from '../types';

interface ClientLogosProps {
  logos: ClientLogoItem[];
  columnsClass?: string;
  showSector?: boolean;
}

export const ClientLogos: React.FC<ClientLogosProps> = ({
  logos,
  columnsClass = 'grid-cols-2 sm:grid-cols-4',
  showSector = false,
}) => {
  if (logos.length === 0) {
    return (
      <p className="py-8 text-xs text-[#666666]">
        등록된 협력 고객사 로고가 없습니다.
      </p>
    );
  }

  return (
    <div className={`grid gap-x-10 gap-y-10 ${columnsClass}`}>
      {logos.map((item) => (
        <div
          key={item.id}
          className="group flex flex-col items-start justify-between py-2 transition-opacity duration-200 hover:opacity-75"
        >
          {item.logoImageUrl ? (
            <div className="flex h-10 w-full items-center justify-start">
              <img
                src={item.logoImageUrl}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="max-h-9 max-w-[160px] object-contain"
              />
            </div>
          ) : (
            <div className="flex h-10 items-center gap-3">
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="h-5 w-5 shrink-0 text-[#161616]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                {item.shape === 'square' && (
                  <>
                    <rect x="4" y="4" width="20" height="20" />
                    <line x1="4" y1="14" x2="24" y2="14" />
                  </>
                )}
                {item.shape === 'circle' && (
                  <>
                    <circle cx="14" cy="14" r="9.5" />
                    <circle cx="14" cy="14" r="3" fill="currentColor" />
                  </>
                )}
                {item.shape === 'bars' && (
                  <>
                    <line x1="6" y1="6" x2="6" y2="22" strokeWidth="2.4" />
                    <line x1="14" y1="6" x2="14" y2="22" strokeWidth="1.4" />
                    <line x1="22" y1="6" x2="22" y2="22" strokeWidth="2.4" />
                  </>
                )}
                {item.shape === 'diamond' && (
                  <polygon points="14,3 25,14 14,25 3,14" />
                )}
                {item.shape === 'grid' && (
                  <>
                    <rect x="4" y="4" width="8" height="8" fill="currentColor" />
                    <rect x="16" y="4" width="8" height="8" />
                    <rect x="4" y="16" width="8" height="8" />
                    <rect x="16" y="16" width="8" height="8" fill="currentColor" />
                  </>
                )}
                {item.shape === 'cross' && (
                  <>
                    <line x1="14" y1="4" x2="14" y2="24" strokeWidth="1.8" />
                    <line x1="4" y1="14" x2="24" y2="14" strokeWidth="1.8" />
                  </>
                )}
                {item.shape === 'frame' && (
                  <>
                    <rect x="4" y="4" width="20" height="20" />
                    <rect x="9" y="9" width="10" height="10" fill="currentColor" />
                  </>
                )}
                {item.shape === 'triangle' && (
                  <polygon points="14,4 24,23 4,23" />
                )}
              </svg>
              <span className="font-display text-sm font-bold tracking-[0.04em] text-[#161616]">
                {item.nameEn || item.name}
              </span>
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-[#666666]">
            <span>{item.name}</span>
            {showSector && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#888884]">{item.sector}</span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
