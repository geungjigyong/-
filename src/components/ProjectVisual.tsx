import React, { useEffect, useState } from 'react';
import { ProjectItem } from '../types';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  aspectClass?: string;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  project,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project.imageUrl]);

  const showFallback = !project.imageUrl || imgError;

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F4F1] ${aspectClass} ${className}`}
    >
      {!showFallback ? (
        <img
          src={project.imageUrl}
          alt={`${project.title} — ${project.client}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#F4F4F1] p-7 text-[#161616] transition-transform duration-700 ease-out group-hover:scale-[1.02]">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 300"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
          >
            {project.fallbackPattern === 'grid' && (
              <g stroke="#161616" strokeWidth="0.75" fill="none">
                <line x1="80" y1="0" x2="80" y2="300" strokeOpacity="0.14" />
                <line x1="200" y1="0" x2="200" y2="300" strokeOpacity="0.14" />
                <line x1="320" y1="0" x2="320" y2="300" strokeOpacity="0.14" />
                <line x1="0" y1="90" x2="400" y2="90" strokeOpacity="0.14" />
                <line x1="0" y1="210" x2="400" y2="210" strokeOpacity="0.14" />
                <rect x="80" y="90" width="120" height="120" fill="#161616" />
                <circle cx="260" cy="150" r="46" stroke="#161616" strokeWidth="1.25" />
              </g>
            )}
            {project.fallbackPattern === 'editorial' && (
              <g fill="none" stroke="#161616">
                <rect x="44" y="42" width="144" height="216" fill="#FFFFFF" strokeWidth="0.75" />
                <rect x="188" y="42" width="168" height="216" fill="#EAEAE5" strokeWidth="0.75" />
                <line x1="64" y1="74" x2="164" y2="74" strokeWidth="2.5" />
                <line x1="64" y1="90" x2="140" y2="90" strokeWidth="1" />
                <line x1="64" y1="114" x2="164" y2="114" strokeWidth="0.6" strokeOpacity="0.35" />
                <line x1="64" y1="126" x2="164" y2="126" strokeWidth="0.6" strokeOpacity="0.35" />
                <rect x="212" y="72" width="120" height="104" fill="#161616" />
                <line x1="212" y1="196" x2="332" y2="196" strokeWidth="0.8" />
                <line x1="212" y1="210" x2="290" y2="210" strokeWidth="0.8" />
              </g>
            )}
            {project.fallbackPattern === 'monolith' && (
              <g fill="none">
                <rect x="0" y="0" width="400" height="300" fill="#EAEAE5" />
                <rect x="64" y="54" width="180" height="192" fill="#161616" />
                <rect x="164" y="88" width="172" height="124" fill="#FFFFFF" />
                <line x1="184" y1="116" x2="306" y2="116" stroke="#161616" strokeWidth="1.5" />
                <line x1="184" y1="134" x2="262" y2="134" stroke="#555555" strokeWidth="0.8" />
              </g>
            )}
            {project.fallbackPattern === 'poster' && (
              <g fill="none">
                <rect x="108" y="24" width="184" height="252" fill="#FFFFFF" />
                <polygon points="108,24 292,24 108,180" fill="#161616" />
                <line x1="128" y1="210" x2="272" y2="210" stroke="#161616" strokeWidth="2" />
                <line x1="128" y1="226" x2="230" y2="226" stroke="#161616" strokeWidth="1" />
                <line x1="128" y1="246" x2="272" y2="246" stroke="#161616" strokeWidth="0.5" />
              </g>
            )}
            {project.fallbackPattern === 'print' && (
              <g fill="none" stroke="#161616">
                <rect x="52" y="64" width="296" height="172" fill="#FFFFFF" strokeWidth="0.75" />
                <line x1="90" y1="64" x2="90" y2="236" strokeWidth="1.2" />
                <line x1="98" y1="64" x2="98" y2="236" strokeWidth="0.6" />
                <rect x="128" y="96" width="184" height="68" fill="#161616" />
                <line x1="128" y1="188" x2="312" y2="188" strokeWidth="0.8" />
                <line x1="128" y1="204" x2="246" y2="204" strokeWidth="0.8" />
              </g>
            )}
          </svg>
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tabular tracking-wider text-[#555555]">
            <span>{project.indexNumber}</span>
            <span>{project.year}</span>
          </div>
          <div className="relative z-10">
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#555555]">
              {project.categoryLabel}
            </p>
            <p className="mt-1 text-sm font-medium text-[#161616] line-clamp-1">
              {project.titleEn}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
