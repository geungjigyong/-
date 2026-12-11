import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GripVertical,
  ImageOff,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ClientLogoItem,
  ClientLogoShape,
  ClientSector,
  InquiryRecord,
  ProjectCategory,
  ProjectItem,
} from '../types';
import { CLIENT_SECTORS, PRESET_IMAGES } from '../data/initialData';

interface AdminViewProps {
  projects: ProjectItem[];
  clientLogos: ClientLogoItem[];
  inquiries: InquiryRecord[];
  onSaveProject: (project: ProjectItem) => void;
  onDeleteProject: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onResetProjects: () => void;
  onReorderProjects: (reordered: ProjectItem[]) => void;
  onSaveClientLogo: (logo: ClientLogoItem) => void;
  onDeleteClientLogo: (id: string) => void;
  onResetClientLogos: () => void;
  onUpdateInquiryStatus: (id: string, status: InquiryRecord['status']) => void;
  onDeleteInquiry: (id: string) => void;
}

interface UploadedImageItem {
  id: string;
  name: string;
  url: string;
}

const UPLOADED_IMAGES_KEY = 'geungjigyong_uploaded_images_v1';

const CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: 'EDITORIAL', label: 'Editorial Design' },
  { value: 'GRAPHIC', label: 'Visual & Graphic Design' },
  { value: 'BRAND', label: 'Brand & Promotion' },
  { value: 'EVENT', label: 'Exhibition & Event' },
  { value: 'PRINT', label: 'Print & Production' },
];

const FALLBACK_PATTERNS: ProjectItem['fallbackPattern'][] = [
  'editorial',
  'grid',
  'poster',
  'monolith',
  'print',
];

const LOGO_SHAPES: { value: ClientLogoShape; label: string }[] = [
  { value: 'square', label: '사각 심볼' },
  { value: 'circle', label: '원형 심볼' },
  { value: 'bars', label: '수직 바' },
  { value: 'diamond', label: '다이아몬드' },
  { value: 'grid', label: '그리드' },
  { value: 'cross', label: '십자 심볼' },
  { value: 'frame', label: '프레임' },
  { value: 'triangle', label: '삼각 심볼' },
];

const EMPTY_PROJECT_FORM = (nextIndex: string): ProjectItem => ({
  id: `proj-${Date.now()}`,
  indexNumber: nextIndex,
  title: '',
  titleEn: '',
  client: '',
  sector: '공공기관',
  category: 'EDITORIAL',
  categoryLabel: 'Editorial Design',
  year: '2026',
  featured: true,
  imageUrl: PRESET_IMAGES[0].url,
  images: [PRESET_IMAGES[0].url],
  fallbackPattern: 'editorial',
  summary: '',
  purpose: '',
  direction: '',
  scope: ['디자인 기획', '시각디자인', '인쇄 및 납품'],
  productionSpecs: '',
  outcome: '',
});

const EMPTY_LOGO_FORM = (): ClientLogoItem => ({
  id: `client-${Date.now()}`,
  name: '',
  nameEn: '',
  sector: '공공기관',
  logoImageUrl: '',
  shape: 'square',
});

function compressImageToDataUrl(
  file: File,
  options: { maxDim?: number; preserveTransparency?: boolean } = {}
): Promise<string> {
  const { maxDim = 1600, preserveTransparency = false } = options;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('파일을 읽을 수 없습니다.'));
    reader.onload = () => {
      const rawUrl = reader.result;
      if (typeof rawUrl !== 'string') {
        reject(new Error('잘못된 이미지 데이터입니다.'));
        return;
      }

      if (file.type === 'image/svg+xml') {
        resolve(rawUrl);
        return;
      }

      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }

        if (preserveTransparency && (file.type === 'image/png' || file.type === 'image/webp')) {
          ctx.clearRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/png'));
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.86));
        }
      };
      img.onerror = () => {
        resolve(rawUrl);
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function getNormalizedImages(proj: ProjectItem): string[] {
  if (proj.images && proj.images.length > 0) return proj.images;
  return proj.imageUrl ? [proj.imageUrl] : [];
}

export const AdminView: React.FC<AdminViewProps> = ({
  projects,
  clientLogos,
  inquiries,
  onSaveProject,
  onDeleteProject,
  onToggleFeatured,
  onResetProjects,
  onReorderProjects,
  onSaveClientLogo,
  onDeleteClientLogo,
  onResetClientLogos,
  onUpdateInquiryStatus,
  onDeleteInquiry,
}) => {
  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('geungjigyong_admin_auth') === 'true';
    } catch {
      return false;
    }
  });
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'portfolio' | 'clients' | 'inquiries'>(
    'portfolio'
  );
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [scopeText, setScopeText] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [imageFeedback, setImageFeedback] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Client logo editor state
  const [editingLogo, setEditingLogo] = useState<ClientLogoItem | null>(null);
  const [confirmDeleteLogoId, setConfirmDeleteLogoId] = useState<string | null>(null);
  const [confirmResetLogos, setConfirmResetLogos] = useState(false);
  const [logoFeedback, setLogoFeedback] = useState('');

  // Drag & Drop state for project images inside the editor
  const [draggedImageIdx, setDraggedImageIdx] = useState<number | null>(null);
  const [dragOverImageIdx, setDragOverImageIdx] = useState<number | null>(null);

  // Drag & Drop state for project rows in the portfolio list table
  const [draggedProjectIdx, setDraggedProjectIdx] = useState<number | null>(null);
  const [dragOverProjectIdx, setDragOverProjectIdx] = useState<number | null>(null);

  const [uploadedLibrary, setUploadedLibrary] = useState<UploadedImageItem[]>(() => {
    try {
      const saved = localStorage.getItem(UPLOADED_IMAGES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(UPLOADED_IMAGES_KEY, JSON.stringify(uploadedLibrary));
    } catch {
      // ignore quota error
    }
  }, [uploadedLibrary]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === '1111') {
      setAuthenticated(true);
      setAuthError('');
      setPassword('');
      try {
        sessionStorage.setItem('geungjigyong_admin_auth', 'true');
      } catch {
        // ignore storage restrictions
      }
    } else {
      setAuthError('비밀번호가 일치하지 않습니다. 다시 입력해 주세요.');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setEditingProject(null);
    setEditingLogo(null);
    try {
      sessionStorage.removeItem('geungjigyong_admin_auth');
    } catch {
      // ignore
    }
  };

  const startCreate = () => {
    const nextNum = String(projects.length + 1).padStart(2, '0');
    const draft = EMPTY_PROJECT_FORM(nextNum);
    setEditingProject(draft);
    setScopeText(draft.scope.join('\n'));
    setImageFeedback('');
  };

  const startEdit = (proj: ProjectItem) => {
    const imgs = getNormalizedImages(proj);
    setEditingProject({ ...proj, images: imgs, imageUrl: imgs[0] || '' });
    setScopeText(proj.scope.join('\n'));
    setImageFeedback('');
  };

  const updateProjectImages = (nextImages: string[]) => {
    if (!editingProject) return;
    setEditingProject({
      ...editingProject,
      images: nextImages,
      imageUrl: nextImages[0] || '',
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = '';
    if (files.length === 0 || !editingProject) return;

    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setImageFeedback('이미지 파일(JPG, PNG, WEBP 등)만 업로드할 수 있습니다.');
      return;
    }

    setIsUploadingImage(true);
    setImageFeedback('');
    try {
      const uploadedEntries: UploadedImageItem[] = [];
      for (const file of imageFiles) {
        const dataUrl = await compressImageToDataUrl(file);
        uploadedEntries.push({
          id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          url: dataUrl,
        });
      }

      setUploadedLibrary((prev) => [...uploadedEntries, ...prev]);
      const currentImgs = getNormalizedImages(editingProject);
      const addedUrls = uploadedEntries.map((u) => u.url);
      const nextImages = [...currentImgs, ...addedUrls];
      updateProjectImages(nextImages);
      setImageFeedback(
        `${uploadedEntries.length}개의 컬러 이미지가 업로드되었습니다. 드래그 앤 드랍으로 대표 순서를 변경할 수 있습니다.`
      );
    } catch {
      setImageFeedback('이미지 처리 중 오류가 발생했습니다. 다른 파일로 시도해 주세요.');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleAddImageUrlToProject = (url: string, label?: string) => {
    if (!editingProject) return;
    const current = getNormalizedImages(editingProject);
    if (current.includes(url)) {
      const reordered = [url, ...current.filter((u) => u !== url)];
      updateProjectImages(reordered);
      setImageFeedback(
        label
          ? `"${label}" 이미지가 1번 대표 이미지로 이동되었습니다.`
          : '선택한 이미지가 1번 대표 이미지로 이동되었습니다.'
      );
      return;
    }
    updateProjectImages([...current, url]);
    setImageFeedback(
      label ? `"${label}" 이미지가 목록에 추가되었습니다.` : '이미지가 목록에 추가되었습니다.'
    );
  };

  const handleRemoveImageAt = (idx: number) => {
    if (!editingProject) return;
    const current = getNormalizedImages(editingProject);
    const next = current.filter((_, i) => i !== idx);
    updateProjectImages(next);
    setImageFeedback('선택한 이미지가 프로젝트 목록에서 삭제되었습니다.');
  };

  const handleClearAllProjectImages = () => {
    if (!editingProject) return;
    updateProjectImages([]);
    setImageFeedback('모든 대표 이미지가 삭제되었습니다. 저장 시 반영됩니다.');
  };

  const handleMoveImage = (fromIdx: number, toIdx: number) => {
    if (!editingProject) return;
    const current = [...getNormalizedImages(editingProject)];
    if (toIdx < 0 || toIdx >= current.length || fromIdx === toIdx) return;
    const [moved] = current.splice(fromIdx, 1);
    current.splice(toIdx, 0, moved);
    updateProjectImages(current);
    setImageFeedback('대표 이미지 순서가 변경되었습니다. (1번 이미지가 대표 썸네일로 사용됩니다)');
  };

  const handleDeleteUploadedLibraryItem = (item: UploadedImageItem) => {
    setUploadedLibrary((prev) => prev.filter((img) => img.id !== item.id));
    if (editingProject) {
      const current = getNormalizedImages(editingProject);
      if (current.includes(item.url)) {
        updateProjectImages(current.filter((u) => u !== item.url));
      }
    }
    setImageFeedback(`업로드된 이미지("${item.name}")가 보관함에서 삭제되었습니다.`);
  };

  const handleRemoveImageFromRow = (proj: ProjectItem) => {
    onSaveProject({ ...proj, imageUrl: '', images: [] });
    if (editingProject && editingProject.id === proj.id) {
      setEditingProject({ ...editingProject, imageUrl: '', images: [] });
    }
    setSaveNotice(`"${proj.title}" 프로젝트의 대표 이미지가 삭제되었습니다.`);
    window.setTimeout(() => setSaveNotice(''), 3000);
  };

  const handleProjectRowDrop = (targetIdx: number) => {
    if (draggedProjectIdx === null || draggedProjectIdx === targetIdx) {
      setDraggedProjectIdx(null);
      setDragOverProjectIdx(null);
      return;
    }
    const next = [...projects];
    const [moved] = next.splice(draggedProjectIdx, 1);
    next.splice(targetIdx, 0, moved);
    onReorderProjects(next);
    setDraggedProjectIdx(null);
    setDragOverProjectIdx(null);
    setSaveNotice('포트폴리오 노출 순서가 변경되었습니다.');
    window.setTimeout(() => setSaveNotice(''), 2500);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    if (!editingProject.title.trim() || !editingProject.client.trim()) {
      setImageFeedback('프로젝트명과 고객사명은 필수 입력 항목입니다.');
      return;
    }

    const catObj = CATEGORIES.find((c) => c.value === editingProject.category);
    const cleanedScope = scopeText
      .split(/\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);

    const finalImages = getNormalizedImages(editingProject);

    onSaveProject({
      ...editingProject,
      imageUrl: finalImages[0] || '',
      images: finalImages,
      title: editingProject.title.trim(),
      titleEn: editingProject.titleEn.trim() || editingProject.title.trim(),
      client: editingProject.client.trim(),
      categoryLabel: catObj ? catObj.label : editingProject.categoryLabel,
      scope: cleanedScope.length > 0 ? cleanedScope : ['시각디자인 및 제작'],
      summary: editingProject.summary.trim() || `${editingProject.client} 프로젝트`,
      purpose:
        editingProject.purpose.trim() ||
        '기관 및 기업의 목표에 부합하는 시각 커뮤니케이션 체계 구축.',
      direction:
        editingProject.direction.trim() ||
        '절제된 그리드와 명쾌한 타이포그래피 중심의 편집 설계.',
      productionSpecs: editingProject.productionSpecs.trim() || '맞춤형 지류 및 인쇄 제작',
      outcome: editingProject.outcome.trim() || '성공적인 과업 완료 및 납품',
    });

    setEditingProject(null);
    setImageFeedback('');
    setSaveNotice('아카이브 프로젝트가 저장되어 홈페이지에 즉시 반영되었습니다.');
    window.setTimeout(() => setSaveNotice(''), 3000);
  };

  // Client Logo Upload & Save handlers
  const handleLogoFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editingLogo) return;
    if (!file.type.startsWith('image/')) {
      setLogoFeedback('이미지 파일(PNG, JPG, SVG 등)만 업로드할 수 있습니다.');
      return;
    }
    try {
      const dataUrl = await compressImageToDataUrl(file, {
        maxDim: 600,
        preserveTransparency: true,
      });
      setEditingLogo({ ...editingLogo, logoImageUrl: dataUrl });
      setLogoFeedback(`"${file.name}" 로고 이미지가 적용되었습니다.`);
    } catch {
      setLogoFeedback('로고 이미지 처리 중 오류가 발생했습니다.');
    }
  };

  const handleSaveLogoForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLogo) return;
    if (!editingLogo.name.trim()) {
      setLogoFeedback('고객사/기관명은 필수 입력 항목입니다.');
      return;
    }
    onSaveClientLogo({
      ...editingLogo,
      name: editingLogo.name.trim(),
      nameEn: editingLogo.nameEn.trim() || editingLogo.name.trim(),
    });
    setEditingLogo(null);
    setLogoFeedback('');
    setSaveNotice('협력 고객사 로고가 저장되어 About 및 메인 페이지에 반영되었습니다.');
    window.setTimeout(() => setSaveNotice(''), 3000);
  };

  if (!authenticated) {
    return (
      <main className="bg-[#F5F5F2] text-[#161616]">
        <div className="mx-auto flex min-h-[70vh] max-w-[1440px] items-center justify-center px-5 py-16">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md border border-[#161616] bg-white p-8 sm:p-10"
          >
            <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#555555]">
              <Lock className="h-3.5 w-3.5" />
              <span>ADMIN CONSOLE ACCESS</span>
            </div>
            <h1 className="mt-3 text-xl font-bold text-[#161616]">관리자 인증</h1>
            <p className="mt-2 text-xs leading-relaxed text-[#555555]">
              아카이브 포트폴리오, 협력 고객사 로고 및 접수된 문의 내역을 관리하려면
              관리자 비밀번호를 입력해 주세요.
            </p>

            <div className="mt-6">
              <label
                htmlFor="admin-pw"
                className="block text-xs font-semibold text-[#161616]"
              >
                비밀번호
              </label>
              <input
                id="admin-pw"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호 입력"
                autoFocus
                className="mt-2 w-full border border-[#DADAD7] bg-white px-3.5 py-2.5 text-sm text-[#161616] focus:border-[#161616] focus:outline-none"
              />
            </div>

            {authError && (
              <p
                role="alert"
                className="mt-4 border border-[#161616] bg-[#F5F5F2] px-3 py-2 text-xs font-medium text-[#161616]"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full bg-[#161616] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-white cursor-pointer hover:bg-[#333333]"
            >
              관리자 로그인
            </button>
          </form>
        </div>
      </main>
    );
  }

  const editingImages = editingProject ? getNormalizedImages(editingProject) : [];

  return (
    <main className="bg-white text-[#161616]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-14">
        {/* Top Admin Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#161616] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tabular text-xs text-[#555555]">
              GEUNGJIGYONG® ADMIN CONSOLE
            </p>
            <h1 className="mt-1.5 text-2xl font-bold text-[#161616]">
              아카이브 · 고객사 로고 · 문의 관리
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('portfolio')}
              className={`border px-4 py-2 text-xs font-medium cursor-pointer ${
                activeTab === 'portfolio'
                  ? 'border-[#161616] bg-[#161616] text-white'
                  : 'border-[#DADAD7] bg-white text-[#555555] hover:border-[#161616]'
              }`}
            >
              아카이브 관리 ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('clients')}
              className={`border px-4 py-2 text-xs font-medium cursor-pointer ${
                activeTab === 'clients'
                  ? 'border-[#161616] bg-[#161616] text-white'
                  : 'border-[#DADAD7] bg-white text-[#555555] hover:border-[#161616]'
              }`}
            >
              고객사 로고 관리 ({clientLogos.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('inquiries')}
              className={`border px-4 py-2 text-xs font-medium cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'border-[#161616] bg-[#161616] text-white'
                  : 'border-[#DADAD7] bg-white text-[#555555] hover:border-[#161616]'
              }`}
            >
              프로젝트 문의함 ({inquiries.length})
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-[#DADAD7] bg-white px-3.5 py-2 text-xs text-[#555555] cursor-pointer hover:border-[#161616] hover:text-[#161616]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>로그아웃</span>
            </button>
          </div>
        </div>

        {saveNotice && (
          <div className="mt-6 flex items-center justify-between border border-[#161616] bg-[#F5F5F2] px-4 py-3 text-xs font-medium text-[#161616]">
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4" />
              {saveNotice}
            </span>
            <button
              type="button"
              onClick={() => setSaveNotice('')}
              className="cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* TAB 1: PORTFOLIO MANAGEMENT */}
        {activeTab === 'portfolio' && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
              <p className="text-xs text-[#555555]">
                목록의 행을 드래그 앤 드랍하여 메인 및 Archive 페이지 노출 순서를 변경할 수
                있습니다.
              </p>
              <div className="flex items-center gap-2">
                {confirmReset ? (
                  <div className="flex items-center gap-1.5 border border-[#161616] bg-[#F5F5F2] px-3 py-1.5 text-xs">
                    <span>초기 데이터로 복원할까요?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProjects();
                        setConfirmReset(false);
                        setSaveNotice('초기 포트폴리오 데이터로 복원되었습니다.');
                      }}
                      className="ml-1 font-semibold underline cursor-pointer"
                    >
                      확인
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="ml-1 text-[#555555] cursor-pointer"
                    >
                      취소
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 border border-[#DADAD7] px-3.5 py-2 text-xs text-[#555555] cursor-pointer hover:border-[#161616] hover:text-[#161616]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>기본 데이터 초기화</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={startCreate}
                  className="inline-flex items-center gap-1.5 bg-[#161616] px-4 py-2 text-xs font-medium text-white cursor-pointer hover:bg-[#333333]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>새 프로젝트 등록</span>
                </button>
              </div>
            </div>

            {editingProject && (
              <form
                onSubmit={handleSaveForm}
                className="mb-10 border border-[#161616] bg-[#F5F5F2] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#DADAD7] pb-4">
                  <h2 className="text-base font-bold text-[#161616]">
                    {projects.some((p) => p.id === editingProject.id)
                      ? `프로젝트 수정 (${editingProject.indexNumber})`
                      : '새 프로젝트 등록'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#DADAD7] bg-white cursor-pointer hover:border-[#161616]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-12">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold">번호</label>
                    <input
                      type="text"
                      value={editingProject.indexNumber}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, indexNumber: e.target.value })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm font-mono-tabular focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-semibold">프로젝트명 *</label>
                    <input
                      type="text"
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, title: e.target.value })
                      }
                      placeholder="예: 2026 기관 연차보고서"
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-semibold">영문 타이틀</label>
                    <input
                      type="text"
                      value={editingProject.titleEn}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, titleEn: e.target.value })
                      }
                      placeholder="예: Annual Report System"
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold">고객사 / 기관명 *</label>
                    <input
                      type="text"
                      value={editingProject.client}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, client: e.target.value })
                      }
                      placeholder="예: 국립문화예술재단"
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-semibold">고객사 산업군</label>
                    <select
                      value={editingProject.sector}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          sector: e.target.value as ClientSector,
                        })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    >
                      {CLIENT_SECTORS.map((s) => (
                        <option key={s.name} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-semibold">디자인 분야</label>
                    <select
                      value={editingProject.category}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          category: e.target.value as ProjectCategory,
                        })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold">연도</label>
                    <input
                      type="text"
                      value={editingProject.year}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, year: e.target.value })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm font-mono-tabular focus:border-[#161616] focus:outline-none"
                    />
                  </div>

                  {/* Image Management Section */}
                  <div className="sm:col-span-12 border-t border-[#DADAD7] pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#161616]">
                          대표 이미지 관리 (컬러 업로드 · 드래그 앤 드랍 순서 변경 · 부분 삭제)
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#555555]">
                          여러 장을 등록하고 카드를 드래그하여 순서를 바꾸면 1번 이미지가 대표
                          썸네일로 자동 적용됩니다.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 border border-[#161616] bg-[#161616] px-3.5 py-2 text-xs font-medium text-white cursor-pointer hover:bg-[#333333]">
                          <Upload className="h-3.5 w-3.5" />
                          <span>
                            {isUploadingImage
                              ? '이미지 처리 중...'
                              : '이미지 파일 업로드 (다중 가능)'}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageUpload}
                            disabled={isUploadingImage}
                            className="sr-only"
                          />
                        </label>

                        {editingImages.length > 0 && (
                          <button
                            type="button"
                            onClick={handleClearAllProjectImages}
                            className="inline-flex items-center gap-1.5 border border-[#161616] bg-white px-3.5 py-2 text-xs font-medium text-[#161616] cursor-pointer hover:bg-[#161616] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>이미지 전체 비우기</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {imageFeedback && (
                      <div className="mt-3 flex items-center justify-between border border-[#161616] bg-white px-3.5 py-2 text-xs text-[#161616]">
                        <span>{imageFeedback}</span>
                        <button
                          type="button"
                          onClick={() => setImageFeedback('')}
                          className="cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="mt-4 border border-[#DADAD7] bg-white p-4">
                      <div className="flex items-center justify-between pb-3">
                        <p className="text-[11px] font-semibold text-[#161616]">
                          적용된 프로젝트 이미지 ({editingImages.length}장) — 드래그 앤 드랍으로
                          순서 변경
                        </p>
                        <span className="text-[11px] text-[#666666]">
                          01번이 아카이브/대표 썸네일로 노출됩니다
                        </span>
                      </div>

                      {editingImages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center border border-dashed border-[#DADAD7] bg-[#F5F5F2] py-8 text-center">
                          <ImageOff className="h-5 w-5 text-[#888884]" />
                          <p className="mt-2 text-xs font-medium text-[#161616]">
                            등록된 이미지 없음
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#555555]">
                            모노톤 SVG 패턴({editingProject.fallbackPattern}) 표시 중 · 위 버튼으로
                            이미지를 업로드하세요.
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
                          {editingImages.map((imgUrl, idx) => {
                            const isDragging = draggedImageIdx === idx;
                            const isDragOver = dragOverImageIdx === idx;
                            return (
                              <div
                                key={`${imgUrl.slice(0, 40)}-${idx}`}
                                draggable
                                onDragStart={() => setDraggedImageIdx(idx)}
                                onDragOver={(e) => {
                                  e.preventDefault();
                                  if (dragOverImageIdx !== idx) setDragOverImageIdx(idx);
                                }}
                                onDragLeave={() => {
                                  if (dragOverImageIdx === idx) setDragOverImageIdx(null);
                                }}
                                onDrop={(e) => {
                                  e.preventDefault();
                                  if (draggedImageIdx !== null) {
                                    handleMoveImage(draggedImageIdx, idx);
                                  }
                                  setDraggedImageIdx(null);
                                  setDragOverImageIdx(null);
                                }}
                                onDragEnd={() => {
                                  setDraggedImageIdx(null);
                                  setDragOverImageIdx(null);
                                }}
                                className={`group relative cursor-grab border bg-white p-2 transition-all active:cursor-grabbing ${
                                  isDragOver
                                    ? 'border-[#161616] ring-2 ring-[#161616]'
                                    : idx === 0
                                    ? 'border-[#161616]'
                                    : 'border-[#DADAD7]'
                                } ${isDragging ? 'opacity-40' : 'opacity-100'}`}
                              >
                                <div className="mb-1.5 flex items-center justify-between text-[10px] font-mono-tabular">
                                  <span className="inline-flex items-center gap-1 font-semibold text-[#161616]">
                                    <GripVertical className="h-3 w-3 text-[#888884]" />
                                    {idx === 0
                                      ? '대표 01'
                                      : String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveImageAt(idx)}
                                    title="이 이미지 삭제"
                                    aria-label={`${idx + 1}번 이미지 삭제`}
                                    className="inline-flex h-5 w-5 items-center justify-center bg-[#161616] text-white cursor-pointer hover:bg-black"
                                  >
                                    <X className="h-3 w-3" />
                                  </button>
                                </div>

                                <img
                                  src={imgUrl}
                                  alt={`프로젝트 이미지 ${idx + 1}`}
                                  className="aspect-[4/3] w-full object-cover border border-[#EAEAE6]"
                                />

                                <div className="mt-1.5 flex items-center justify-between">
                                  <button
                                    type="button"
                                    disabled={idx === 0}
                                    onClick={() => handleMoveImage(idx, idx - 1)}
                                    aria-label="앞으로 이동"
                                    className="inline-flex h-6 w-6 items-center justify-center border border-[#DADAD7] text-[#161616] cursor-pointer disabled:opacity-30 disabled:cursor-default hover:border-[#161616]"
                                  >
                                    <ArrowLeft className="h-3 w-3" />
                                  </button>
                                  <span className="text-[10px] text-[#666666]">드래그 이동</span>
                                  <button
                                    type="button"
                                    disabled={idx === editingImages.length - 1}
                                    onClick={() => handleMoveImage(idx, idx + 1)}
                                    aria-label="뒤로 이동"
                                    className="inline-flex h-6 w-6 items-center justify-center border border-[#DADAD7] text-[#161616] cursor-pointer disabled:opacity-30 disabled:cursor-default hover:border-[#161616]"
                                  >
                                    <ArrowRight className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[#EAEAE6] pt-4 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                          <p className="text-[11px] font-semibold text-[#161616]">
                            직접 업로드한 이미지 보관함 ({uploadedLibrary.length})
                          </p>
                          {uploadedLibrary.length === 0 ? (
                            <p className="mt-1.5 text-xs text-[#666666]">
                              업로드한 이미지가 여기에 저장되며 클릭 시 프로젝트에 추가됩니다.
                            </p>
                          ) : (
                            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                              {uploadedLibrary.map((imgItem) => {
                                const inList = editingImages.includes(imgItem.url);
                                return (
                                  <div
                                    key={imgItem.id}
                                    className={`relative border p-1 ${
                                      inList
                                        ? 'border-[#161616] ring-1 ring-[#161616]'
                                        : 'border-[#DADAD7]'
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleAddImageUrlToProject(imgItem.url, imgItem.name)
                                      }
                                      className="block w-full text-left cursor-pointer"
                                    >
                                      <img
                                        src={imgItem.url}
                                        alt={imgItem.name}
                                        className="aspect-[4/3] w-full object-cover"
                                      />
                                      <p className="mt-1 truncate text-[10px] text-[#555555]">
                                        {imgItem.name}
                                      </p>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteUploadedLibraryItem(imgItem)}
                                      aria-label={`${imgItem.name} 삭제`}
                                      title="보관함에서 삭제"
                                      className="absolute top-1.5 right-1.5 inline-flex h-5 w-5 items-center justify-center bg-[#161616]/90 text-white cursor-pointer hover:bg-black"
                                    >
                                      <X className="h-3 w-3" />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="lg:col-span-6">
                          <p className="text-[11px] font-semibold text-[#161616]">
                            기본 스튜디오 프리셋 이미지 (클릭하여 추가)
                          </p>
                          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                            {PRESET_IMAGES.map((preset) => {
                              const inList = editingImages.includes(preset.url);
                              return (
                                <button
                                  key={preset.url}
                                  type="button"
                                  onClick={() =>
                                    handleAddImageUrlToProject(preset.url, preset.label)
                                  }
                                  className={`border p-1 text-left cursor-pointer ${
                                    inList
                                      ? 'border-[#161616] ring-1 ring-[#161616]'
                                      : 'border-[#DADAD7] hover:border-[#161616]'
                                  }`}
                                >
                                  <img
                                    src={preset.url}
                                    alt={preset.label}
                                    className="aspect-[4/3] w-full object-cover"
                                  />
                                  <p className="mt-1 truncate text-[10px] text-[#555555]">
                                    {preset.label}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {editingImages.length === 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-[#555555]">대체 그래픽 패턴:</span>
                        {FALLBACK_PATTERNS.map((pat) => (
                          <button
                            key={pat}
                            type="button"
                            onClick={() =>
                              setEditingProject({ ...editingProject, fallbackPattern: pat })
                            }
                            className={`border px-2.5 py-1 text-xs uppercase cursor-pointer ${
                              editingProject.fallbackPattern === pat
                                ? 'border-[#161616] bg-[#161616] text-white'
                                : 'border-[#DADAD7] bg-white text-[#555555]'
                            }`}
                          >
                            {pat}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Descriptions */}
                  <div className="sm:col-span-12">
                    <label className="block text-xs font-semibold">한 줄 요약</label>
                    <input
                      type="text"
                      value={editingProject.summary}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, summary: e.target.value })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-6">
                    <label className="block text-xs font-semibold">프로젝트 목적</label>
                    <textarea
                      rows={3}
                      value={editingProject.purpose}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, purpose: e.target.value })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white p-3 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label className="block text-xs font-semibold">디자인 방향성</label>
                    <textarea
                      rows={3}
                      value={editingProject.direction}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, direction: e.target.value })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white p-3 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold">
                      수행 범위 (줄바꿈으로 구분)
                    </label>
                    <textarea
                      rows={3}
                      value={scopeText}
                      onChange={(e) => setScopeText(e.target.value)}
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white p-3 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold">인쇄 및 제작 사양</label>
                    <textarea
                      rows={3}
                      value={editingProject.productionSpecs}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          productionSpecs: e.target.value,
                        })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white p-3 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold">수행 성과</label>
                    <textarea
                      rows={3}
                      value={editingProject.outcome}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, outcome: e.target.value })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white p-3 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#DADAD7] pt-5">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#161616] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editingProject.featured}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            featured: e.target.checked,
                          })
                        }
                        className="h-4 w-4 accent-[#161616]"
                      />
                      <span>상단 히어로/주요 작업에 우선 노출</span>
                    </label>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingProject(null)}
                        className="border border-[#DADAD7] bg-white px-5 py-2.5 text-xs font-medium text-[#161616] cursor-pointer"
                      >
                        취소
                      </button>
                      <button
                        type="submit"
                        className="bg-[#161616] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer hover:bg-[#333333]"
                      >
                        저장 및 반영하기
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}

            <div className="overflow-x-auto border border-[#DADAD7]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DADAD7] bg-[#F5F5F2] text-[#555555]">
                    <th className="px-3 py-3 font-medium">순서</th>
                    <th className="px-4 py-3 font-medium">NO.</th>
                    <th className="px-4 py-3 font-medium">대표 이미지</th>
                    <th className="px-4 py-3 font-medium">프로젝트명</th>
                    <th className="px-4 py-3 font-medium">고객사</th>
                    <th className="px-4 py-3 font-medium">분야</th>
                    <th className="px-4 py-3 font-medium">연도</th>
                    <th className="px-4 py-3 font-medium">히어로 노출</th>
                    <th className="px-4 py-3 text-right font-medium">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DADAD7]">
                  {projects.map((proj, rowIdx) => {
                    const isRowDragging = draggedProjectIdx === rowIdx;
                    const isRowDragOver = dragOverProjectIdx === rowIdx;
                    return (
                      <tr
                        key={proj.id}
                        draggable
                        onDragStart={() => setDraggedProjectIdx(rowIdx)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (dragOverProjectIdx !== rowIdx) setDragOverProjectIdx(rowIdx);
                        }}
                        onDragLeave={() => {
                          if (dragOverProjectIdx === rowIdx) setDragOverProjectIdx(null);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleProjectRowDrop(rowIdx);
                        }}
                        onDragEnd={() => {
                          setDraggedProjectIdx(null);
                          setDragOverProjectIdx(null);
                        }}
                        className={`transition-colors hover:bg-[#F5F5F2]/60 ${
                          isRowDragOver ? 'bg-[#EAEAE6] outline-2 outline-[#161616]' : ''
                        } ${isRowDragging ? 'opacity-40' : ''}`}
                      >
                        <td className="px-3 py-3 cursor-grab active:cursor-grabbing text-[#888884]">
                          <GripVertical className="h-4 w-4" aria-label="드래그하여 순서 변경" />
                        </td>
                        <td className="px-4 py-3 font-mono-tabular text-[#555555]">
                          {proj.indexNumber}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {proj.imageUrl ? (
                              <>
                                <img
                                  src={proj.imageUrl}
                                  alt={proj.title}
                                  className="h-10 w-14 object-cover border border-[#DADAD7]"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveImageFromRow(proj)}
                                  title="이미지 삭제"
                                  className="border border-[#DADAD7] bg-white px-2 py-1 text-[11px] text-[#555555] cursor-pointer hover:border-[#161616] hover:text-[#161616]"
                                >
                                  이미지 삭제
                                </button>
                              </>
                            ) : (
                              <span className="text-[11px] text-[#888884]">
                                패턴 ({proj.fallbackPattern})
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-medium text-[#161616]">
                          {proj.title}
                        </td>
                        <td className="px-4 py-3 text-[#555555]">
                          {proj.client} · {proj.sector}
                        </td>
                        <td className="px-4 py-3 font-mono-tabular text-[#555555]">
                          {proj.category}
                        </td>
                        <td className="px-4 py-3 font-mono-tabular text-[#555555]">
                          {proj.year}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => onToggleFeatured(proj.id)}
                            className={`border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                              proj.featured
                                ? 'border-[#161616] bg-[#161616] text-white'
                                : 'border-[#DADAD7] bg-white text-[#555555]'
                            }`}
                          >
                            {proj.featured ? '노출중' : '일반'}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startEdit(proj)}
                              className="border border-[#DADAD7] bg-white px-3 py-1 text-xs font-medium text-[#161616] cursor-pointer hover:border-[#161616]"
                            >
                              수정
                            </button>
                            {confirmDeleteId === proj.id ? (
                              <span className="inline-flex items-center gap-1 border border-[#161616] bg-[#F5F5F2] px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onDeleteProject(proj.id);
                                    setConfirmDeleteId(null);
                                  }}
                                  className="font-semibold text-[#161616] underline cursor-pointer"
                                >
                                  삭제 확인
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="ml-1 text-[#555555] cursor-pointer"
                                >
                                  취소
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                aria-label={`${proj.title} 삭제`}
                                onClick={() => setConfirmDeleteId(proj.id)}
                                className="inline-flex h-7 w-7 items-center justify-center border border-[#DADAD7] bg-white text-[#555555] cursor-pointer hover:border-[#161616] hover:text-[#161616]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: CLIENT LOGOS MANAGEMENT */}
        {activeTab === 'clients' && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
              <p className="text-xs text-[#555555]">
                등록된 고객사 로고는 About 페이지 &apos;주요 협력 분야 및 고객사&apos; 영역과
                메인 페이지에 즉시 반영됩니다.
              </p>
              <div className="flex items-center gap-2">
                {confirmResetLogos ? (
                  <div className="flex items-center gap-1.5 border border-[#161616] bg-[#F5F5F2] px-3 py-1.5 text-xs">
                    <span>기본 로고 목록으로 복원할까요?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetClientLogos();
                        setConfirmResetLogos(false);
                        setSaveNotice('기본 고객사 로고 목록으로 복원되었습니다.');
                      }}
                      className="ml-1 font-semibold underline cursor-pointer"
                    >
                      확인
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetLogos(false)}
                      className="ml-1 text-[#555555] cursor-pointer"
                    >
                      취소
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmResetLogos(true)}
                    className="inline-flex items-center gap-1.5 border border-[#DADAD7] px-3.5 py-2 text-xs text-[#555555] cursor-pointer hover:border-[#161616] hover:text-[#161616]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>기본 로고 초기화</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setEditingLogo(EMPTY_LOGO_FORM());
                    setLogoFeedback('');
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#161616] px-4 py-2 text-xs font-medium text-white cursor-pointer hover:bg-[#333333]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>새 고객사 로고 추가</span>
                </button>
              </div>
            </div>

            {editingLogo && (
              <form
                onSubmit={handleSaveLogoForm}
                className="mb-10 border border-[#161616] bg-[#F5F5F2] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#DADAD7] pb-4">
                  <h2 className="text-base font-bold text-[#161616]">
                    {clientLogos.some((l) => l.id === editingLogo.id)
                      ? `고객사 로고 수정 (${editingLogo.name})`
                      : '새 고객사 로고 등록'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditingLogo(null)}
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#DADAD7] bg-white cursor-pointer hover:border-[#161616]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold">고객사 / 기관명 *</label>
                    <input
                      type="text"
                      value={editingLogo.name}
                      onChange={(e) =>
                        setEditingLogo({ ...editingLogo, name: e.target.value })
                      }
                      placeholder="예: 한국디자인진흥원"
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold">영문 / 워드마크</label>
                    <input
                      type="text"
                      value={editingLogo.nameEn}
                      onChange={(e) =>
                        setEditingLogo({ ...editingLogo, nameEn: e.target.value })
                      }
                      placeholder="예: KIDP"
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold">협력 산업군</label>
                    <select
                      value={editingLogo.sector}
                      onChange={(e) =>
                        setEditingLogo({
                          ...editingLogo,
                          sector: e.target.value as ClientSector,
                        })
                      }
                      className="mt-1.5 w-full border border-[#DADAD7] bg-white px-3 py-2 text-sm focus:border-[#161616] focus:outline-none"
                    >
                      {CLIENT_SECTORS.map((s) => (
                        <option key={s.name} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Logo Image Upload + Symbol fallback */}
                  <div className="sm:col-span-12 border-t border-[#DADAD7] pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#161616]">
                          로고 이미지 파일 업로드 (PNG 투명 배경 / SVG / JPG 지원)
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#555555]">
                          로고 이미지가 없으면 아래 선택한 심볼과 영문 워드마크로 표시됩니다.
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 border border-[#161616] bg-[#161616] px-3.5 py-2 text-xs font-medium text-white cursor-pointer hover:bg-[#333333]">
                          <Upload className="h-3.5 w-3.5" />
                          <span>로고 이미지 업로드</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoFileUpload}
                            className="sr-only"
                          />
                        </label>
                        {editingLogo.logoImageUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditingLogo({ ...editingLogo, logoImageUrl: '' })
                            }
                            className="inline-flex items-center gap-1.5 border border-[#161616] bg-white px-3.5 py-2 text-xs font-medium text-[#161616] cursor-pointer hover:bg-[#161616] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>업로드 로고 삭제</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {logoFeedback && (
                      <p className="mt-3 border border-[#161616] bg-white px-3.5 py-2 text-xs text-[#161616]">
                        {logoFeedback}
                      </p>
                    )}

                    <div className="mt-4 grid grid-cols-1 gap-4 border border-[#DADAD7] bg-white p-4 sm:grid-cols-12">
                      <div className="sm:col-span-4">
                        <p className="text-[11px] font-medium text-[#555555]">미리보기</p>
                        <div className="mt-2 flex h-20 items-center justify-center border border-[#EAEAE6] bg-[#F5F5F2] p-3">
                          {editingLogo.logoImageUrl ? (
                            <img
                              src={editingLogo.logoImageUrl}
                              alt={editingLogo.name || '로고 미리보기'}
                              className="max-h-14 max-w-full object-contain"
                            />
                          ) : (
                            <span className="font-display text-sm font-bold text-[#161616]">
                              {editingLogo.nameEn || editingLogo.name || 'WORDMARK'}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="sm:col-span-8">
                        <p className="text-[11px] font-medium text-[#555555]">
                          이미지 미사용 시 기본 심볼 도형 선택
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {LOGO_SHAPES.map((s) => (
                            <button
                              key={s.value}
                              type="button"
                              onClick={() =>
                                setEditingLogo({ ...editingLogo, shape: s.value })
                              }
                              className={`border px-3 py-1.5 text-xs cursor-pointer ${
                                editingLogo.shape === s.value
                                  ? 'border-[#161616] bg-[#161616] text-white'
                                  : 'border-[#DADAD7] bg-white text-[#555555] hover:border-[#161616]'
                              }`}
                            >
                              {s.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-12 flex justify-end gap-2 border-t border-[#DADAD7] pt-5">
                    <button
                      type="button"
                      onClick={() => setEditingLogo(null)}
                      className="border border-[#DADAD7] bg-white px-5 py-2.5 text-xs font-medium text-[#161616] cursor-pointer"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="bg-[#161616] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer hover:bg-[#333333]"
                    >
                      로고 저장하기
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="overflow-x-auto border border-[#DADAD7]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#DADAD7] bg-[#F5F5F2] text-[#555555]">
                    <th className="px-4 py-3 font-medium">로고 / 워드마크</th>
                    <th className="px-4 py-3 font-medium">고객사명</th>
                    <th className="px-4 py-3 font-medium">영문 표기</th>
                    <th className="px-4 py-3 font-medium">산업군</th>
                    <th className="px-4 py-3 text-right font-medium">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DADAD7]">
                  {clientLogos.map((logo) => (
                    <tr key={logo.id} className="hover:bg-[#F5F5F2]/60">
                      <td className="px-4 py-3">
                        {logo.logoImageUrl ? (
                          <img
                            src={logo.logoImageUrl}
                            alt={logo.name}
                            className="h-8 max-w-[120px] object-contain"
                          />
                        ) : (
                          <span className="font-display text-xs font-bold text-[#161616]">
                            {logo.nameEn}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#161616]">
                        {logo.name}
                      </td>
                      <td className="px-4 py-3 text-[#555555]">{logo.nameEn}</td>
                      <td className="px-4 py-3 text-[#555555]">{logo.sector}</td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingLogo({ ...logo });
                              setLogoFeedback('');
                            }}
                            className="border border-[#DADAD7] bg-white px-3 py-1 text-xs font-medium text-[#161616] cursor-pointer hover:border-[#161616]"
                          >
                            수정
                          </button>
                          {confirmDeleteLogoId === logo.id ? (
                            <span className="inline-flex items-center gap-1 border border-[#161616] bg-[#F5F5F2] px-2 py-1">
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteClientLogo(logo.id);
                                  setConfirmDeleteLogoId(null);
                                }}
                                className="font-semibold text-[#161616] underline cursor-pointer"
                              >
                                삭제 확인
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteLogoId(null)}
                                className="ml-1 text-[#555555] cursor-pointer"
                              >
                                취소
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              aria-label={`${logo.name} 로고 삭제`}
                              onClick={() => setConfirmDeleteLogoId(logo.id)}
                              className="inline-flex h-7 w-7 items-center justify-center border border-[#DADAD7] bg-white text-[#555555] cursor-pointer hover:border-[#161616] hover:text-[#161616]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="mt-8 space-y-4">
            {inquiries.length === 0 ? (
              <div className="border border-[#DADAD7] py-16 text-center text-sm text-[#555555]">
                접수된 프로젝트 문의가 없습니다.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="border border-[#DADAD7] bg-white p-6"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#DADAD7] pb-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#555555]">
                        <span>{inq.createdAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{inq.projectType}</span>
                        <span aria-hidden="true">·</span>
                        <span>예산: {inq.budget}</span>
                        <span aria-hidden="true">·</span>
                        <span>납기: {inq.deadline}</span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-[#161616]">
                        {inq.organization} — {inq.contactName}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#555555]">
                        연락처: {inq.contactInfo}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          onUpdateInquiryStatus(
                            inq.id,
                            e.target.value as InquiryRecord['status']
                          )
                        }
                        className="border border-[#161616] bg-white px-3 py-1.5 text-xs font-medium text-[#161616]"
                      >
                        <option value="접수됨">접수됨</option>
                        <option value="상담중">상담중</option>
                        <option value="완료">완료</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => onDeleteInquiry(inq.id)}
                        aria-label="문의 삭제"
                        className="inline-flex h-8 w-8 items-center justify-center border border-[#DADAD7] text-[#555555] cursor-pointer hover:border-[#161616] hover:text-[#161616]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#161616]">
                    {inq.details}
                  </p>

                  {(inq.referenceProject || inq.attachedFiles.length > 0) && (
                    <div className="mt-4 flex flex-wrap gap-4 border-t border-[#DADAD7] pt-3 text-xs text-[#555555]">
                      {inq.referenceProject && (
                        <span>참고 포트폴리오: {inq.referenceProject}</span>
                      )}
                      {inq.attachedFiles.length > 0 && (
                        <span>첨부파일: {inq.attachedFiles.join(', ')}</span>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
};
