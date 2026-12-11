import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Paperclip, X } from 'lucide-react';
import { InquiryDraft, InquiryRecord } from '../types';

interface ContactViewProps {
  draft: InquiryDraft | null;
  onClearDraft: () => void;
  onSubmitInquiry: (record: Omit<InquiryRecord, 'id' | 'createdAt' | 'status'>) => void;
}

const PROJECT_TYPES = [
  '편집디자인',
  '포스터·키비주얼',
  '브랜드 홍보물',
  '전시·행사 디자인',
  '인쇄 및 제작',
  '기타',
];

const BUDGET_RANGES = [
  '50만 원 미만',
  '50~100만 원',
  '100~300만 원',
  '300~500만 원',
  '500만 원 이상',
  '미정',
];

export const ContactView: React.FC<ContactViewProps> = ({
  draft,
  onClearDraft,
  onSubmitInquiry,
}) => {
  const [projectType, setProjectType] = useState<string>('편집디자인');
  const [referenceProject, setReferenceProject] = useState<string>('');
  const [organization, setOrganization] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [budget, setBudget] = useState('미정');
  const [deadline, setDeadline] = useState('');
  const [details, setDetails] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);

  const [errorMsg, setErrorMsg] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (draft) {
      if (draft.projectType) {
        const matched = PROJECT_TYPES.find(
          (t) =>
            t === draft.projectType ||
            draft.projectType.includes(t) ||
            (draft.projectType === '시각 및 그래픽 디자인' && t === '포스터·키비주얼') ||
            (draft.projectType === '브랜드 및 홍보디자인' && t === '브랜드 홍보물')
        );
        if (matched) setProjectType(matched);
      }
      if (draft.referenceProject) {
        setReferenceProject(draft.referenceProject);
      }
    }
  }, [draft]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const names = Array.from(files).map(
      (f) => `${f.name} (${Math.max(1, Math.round(f.size / 1024))}KB)`
    );
    setAttachedFiles((prev) => [...prev, ...names]);
  };

  const removeFile = (idx: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const buildSummaryText = () => {
    return [
      `[긍지굥 프로젝트 문의]`,
      `• 프로젝트 유형: ${projectType}`,
      referenceProject ? `• 참고 포트폴리오: ${referenceProject}` : '',
      `• 기업 및 기관명: ${organization || '(미입력)'}`,
      `• 담당자명: ${contactName || '(미입력)'}`,
      `• 이메일/연락처: ${contactInfo || '(미입력)'}`,
      `• 예상 예산: ${budget}`,
      `• 희망 납기일: ${deadline || '미정'}`,
      `• 상세 내용:\n${details || '(미입력)'}`,
      attachedFiles.length > 0 ? `• 첨부파일: ${attachedFiles.join(', ')}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopySummary = () => {
    navigator.clipboard?.writeText(buildSummaryText());
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!organization.trim() || !contactName.trim() || !contactInfo.trim() || !details.trim()) {
      setErrorMsg('필수 항목(기업/기관명, 담당자명, 연락처, 상세 내용)을 모두 입력해 주세요.');
      return;
    }
    setErrorMsg('');
    onSubmitInquiry({
      projectType,
      organization: organization.trim(),
      contactName: contactName.trim(),
      contactInfo: contactInfo.trim(),
      budget,
      deadline: deadline || '미정',
      details: details.trim(),
      attachedFiles,
      referenceProject: referenceProject || undefined,
    });
    setSubmitted(true);
  };

  const handleResetAfterSubmit = () => {
    setSubmitted(false);
    setOrganization('');
    setContactName('');
    setContactInfo('');
    setBudget('미정');
    setDeadline('');
    setDetails('');
    setAttachedFiles([]);
    setReferenceProject('');
    onClearDraft();
  };

  return (
    <main className="bg-white text-[#161616]">
      <section className="border-b border-[#DADAD7]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Intro & Direct Channels */}
            <div className="lg:col-span-4">
              <p className="font-mono-tabular text-xs tracking-[0.06em] text-[#555555]">
                PROJECT INQUIRY
              </p>
              <h1 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#161616] text-balance">
                어떤 프로젝트를
                <br />
                준비하고 계신가요?
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#555555]">
                문의하실 내용을 남겨주시면 담당 시니어 디자이너가 내용을 검토한 뒤 영업일
                기준 24시간 이내에 일정 및 견적 안내를 회신드립니다.
              </p>

              <div className="mt-10 space-y-4 border-t border-[#DADAD7] pt-8 text-xs">
                <div>
                  <span className="block text-[#888884]">DIRECT EMAIL</span>
                  <span className="mt-1 block font-mono-tabular text-sm font-medium text-[#161616]">
                    contact@geungjigyong.co.kr
                  </span>
                </div>
                <div>
                  <span className="block text-[#888884]">TELEPHONE</span>
                  <span className="mt-1 block font-mono-tabular text-sm font-medium text-[#161616]">
                    02-6241-0815 (평일 09:30 – 18:30)
                  </span>
                </div>
                <div>
                  <span className="block text-[#888884]">KAKAO CHANNEL</span>
                  <span className="mt-1 block text-sm font-medium text-[#161616]">
                    @긍지굥디자인
                  </span>
                </div>
                <div className="border border-[#DADAD7] bg-[#F5F5F2] p-4 leading-relaxed text-[#555555]">
                  예산이나 참고자료가 아직 확정되지 않은 경우에도 문의하실 수 있습니다.
                  대략적인 방향과 목적만 작성해 주세요.
                </div>
              </div>
            </div>

            {/* Right Structured Form */}
            <div className="lg:col-span-8">
              {submitted ? (
                <div className="border border-[#161616] bg-[#F5F5F2] p-8 sm:p-12">
                  <p className="font-mono-tabular text-xs text-[#555555]">
                    INQUIRY RECEIVED
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-[#161616]">
                    프로젝트 문의가 정상적으로 접수되었습니다.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                    {organization} {contactName} 님께서 남겨주신 내용을 바탕으로 검토 후
                    작성해주신 연락처({contactInfo})로 빠르게 안내드리겠습니다.
                  </p>

                  <div className="mt-8 border-t border-[#DADAD7] pt-6 text-xs text-[#555555] space-y-1.5">
                    <p>유형: {projectType}</p>
                    <p>예산 범위: {budget}</p>
                    <p>희망 납기일: {deadline || '미정'}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetAfterSubmit}
                    className="mt-8 border border-[#161616] bg-[#161616] px-6 py-3 text-xs font-medium text-white cursor-pointer hover:bg-white hover:text-[#161616]"
                  >
                    새로운 문의 작성하기
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="border border-[#DADAD7] bg-white p-6 sm:p-10 space-y-8"
                >
                  {referenceProject && (
                    <div className="flex items-center justify-between border border-[#161616] bg-[#F5F5F2] px-4 py-3 text-xs">
                      <span>
                        참고 프로젝트 자동 연동:{' '}
                        <strong className="font-semibold text-[#161616]">
                          {referenceProject}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setReferenceProject('');
                          onClearDraft();
                        }}
                        aria-label="참고 프로젝트 해제"
                        className="text-[#555555] hover:text-[#161616] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {/* Project Type */}
                  <div>
                    <label className="block text-xs font-semibold text-[#161616]">
                      프로젝트 유형
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {PROJECT_TYPES.map((type) => {
                        const active = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`border px-3 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                              active
                                ? 'border-[#161616] bg-[#161616] text-white'
                                : 'border-[#DADAD7] bg-white text-[#555555] hover:border-[#161616] hover:text-[#161616]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Required Info Grid */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-org"
                        className="block text-xs font-semibold text-[#161616]"
                      >
                        기업 및 기관명 <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inq-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="예: 한국디자인진흥원"
                        className="mt-2 w-full border border-[#DADAD7] bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#888884] focus:border-[#161616] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold text-[#161616]"
                      >
                        담당자명 <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="성함 및 직책"
                        className="mt-2 w-full border border-[#DADAD7] bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#888884] focus:border-[#161616] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-contact"
                      className="block text-xs font-semibold text-[#161616]"
                    >
                      이메일 또는 연락처 <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="inq-contact"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="회신받으실 이메일 주소 또는 직통 연락처"
                      className="mt-2 w-full border border-[#DADAD7] bg-white px-3.5 py-2.5 text-sm text-[#161616] placeholder:text-[#888884] focus:border-[#161616] focus:outline-none"
                    />
                  </div>

                  {/* Optional Budget & Deadline */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <label className="block text-xs font-semibold text-[#161616]">
                        예상 프로젝트 예산 (선택)
                      </label>
                      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {BUDGET_RANGES.map((item) => {
                          const active = budget === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setBudget(item)}
                              className={`border px-2.5 py-2 text-xs cursor-pointer transition-colors ${
                                active
                                  ? 'border-[#161616] bg-[#161616] text-white'
                                  : 'border-[#DADAD7] bg-white text-[#555555] hover:border-[#161616]'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="inq-deadline"
                        className="block text-xs font-semibold text-[#161616]"
                      >
                        희망 납기일 (선택)
                      </label>
                      <input
                        id="inq-deadline"
                        type="date"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        className="mt-2 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm text-[#161616] focus:border-[#161616] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div>
                    <label
                      htmlFor="inq-details"
                      className="block text-xs font-semibold text-[#161616]"
                    >
                      프로젝트 상세 내용 <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="inq-details"
                      rows={5}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="제작 품목, 예상 페이지 수량, 인쇄 부수, 원고 준비 현황 등을 자유롭게 적어주세요."
                      className="mt-2 w-full border border-[#DADAD7] bg-white p-3.5 text-sm leading-relaxed text-[#161616] placeholder:text-[#888884] focus:border-[#161616] focus:outline-none"
                    />
                  </div>

                  {/* File Attachment */}
                  <div>
                    <label className="block text-xs font-semibold text-[#161616]">
                      원고 및 참고자료 첨부 (선택)
                    </label>
                    <div className="mt-2 border border-dashed border-[#DADAD7] bg-[#F5F5F2] p-4">
                      <label className="inline-flex items-center gap-2 border border-[#161616] bg-white px-4 py-2 text-xs font-medium text-[#161616] cursor-pointer hover:bg-[#161616] hover:text-white">
                        <Paperclip className="h-3.5 w-3.5" />
                        <span>파일 선택 (PDF, HWP, DOCX, 이미지)</span>
                        <input
                          type="file"
                          multiple
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                      {attachedFiles.length > 0 && (
                        <ul className="mt-3 space-y-1.5">
                          {attachedFiles.map((fileName, idx) => (
                            <li
                              key={`${fileName}-${idx}`}
                              className="flex items-center justify-between border border-[#DADAD7] bg-white px-3 py-1.5 text-xs"
                            >
                              <span className="truncate">{fileName}</span>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                className="ml-2 text-[#555555] hover:text-[#161616] cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="border border-[#161616] bg-[#F5F5F2] px-4 py-3 text-xs font-medium text-[#161616]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex flex-col-reverse gap-3 border-t border-[#DADAD7] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-1.5 border border-[#DADAD7] bg-white px-4 py-3 text-xs font-medium text-[#161616] cursor-pointer hover:border-[#161616]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>작성 내용 복사 완료</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>작성 내용 복사하기</span>
                        </>
                      )}
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-[#161616] px-7 py-3.5 text-xs font-semibold tracking-[0.06em] text-white cursor-pointer hover:bg-[#333333]"
                    >
                      <span>프로젝트 문의 접수하기</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
