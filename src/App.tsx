import { useEffect, useMemo, useState } from 'react';
import {
  ClientLogoItem,
  InquiryDraft,
  InquiryRecord,
  PageView,
  ProjectCategory,
  ProjectItem,
} from './types';
import {
  INITIAL_CLIENT_LOGOS,
  INITIAL_INQUIRIES,
  INITIAL_PROJECTS,
} from './data/initialData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { WorksView } from './components/WorksView';
import { WorkDetailView } from './components/WorkDetailView';
import { ServiceView } from './components/ServiceView';
import { ContactView } from './components/ContactView';
import { AdminView } from './components/AdminView';

const STORAGE_PROJECTS_KEY = 'geungjigyong_projects_v1';
const STORAGE_INQUIRIES_KEY = 'geungjigyong_inquiries_v1';
const STORAGE_LOGOS_KEY = 'geungjigyong_client_logos_v1';

export default function App() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROJECTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_PROJECTS;
  });

  const [clientLogos, setClientLogos] = useState<ClientLogoItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LOGOS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_CLIENT_LOGOS;
  });

  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_INQUIRIES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_INQUIRIES;
  });

  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [worksFilter, setWorksFilter] = useState<'ALL' | ProjectCategory>('ALL');
  const [inquiryDraft, setInquiryDraft] = useState<InquiryDraft | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(projects));
    } catch {
      // ignore quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LOGOS_KEY, JSON.stringify(clientLogos));
    } catch {
      // ignore
    }
  }, [clientLogos]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  const navigateTo = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiry = (presetType?: string, referenceProject?: string) => {
    if (presetType || referenceProject) {
      setInquiryDraft({
        projectType: presetType || '편집디자인',
        referenceProject,
      });
    } else {
      setInquiryDraft(null);
    }
    navigateTo('contact');
  };

  const handleSelectWorkDetail = (project: ProjectItem) => {
    setSelectedProjectId(project.id);
    navigateTo('work-detail');
  };

  const handleFilterWorksByService = (category: ProjectCategory) => {
    setWorksFilter(category);
    navigateTo('works');
  };

  const handleInquireSimilar = (project: ProjectItem) => {
    const typeMap: Record<ProjectCategory, string> = {
      EDITORIAL: '편집디자인',
      GRAPHIC: '포스터·키비주얼',
      BRAND: '브랜드 홍보물',
      EVENT: '전시·행사 디자인',
      PRINT: '인쇄 및 제작',
    };
    handleOpenInquiry(typeMap[project.category], project.title);
  };

  const activeWorkDetail = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || projects[0],
    [projects, selectedProjectId]
  );

  const relatedWorks = useMemo(
    () =>
      projects
        .filter((p) => p.id !== activeWorkDetail?.id)
        .slice(0, 3),
    [projects, activeWorkDetail]
  );

  // Admin Project handlers
  const handleSaveProject = (project: ProjectItem) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === project.id);
      if (exists) {
        return prev.map((p) => (p.id === project.id ? project : p));
      }
      return [project, ...prev];
    });
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleToggleFeatured = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p))
    );
  };

  const handleResetProjects = () => {
    setProjects(INITIAL_PROJECTS);
  };

  const handleReorderProjects = (reordered: ProjectItem[]) => {
    setProjects(
      reordered.map((item, idx) => ({
        ...item,
        indexNumber: String(idx + 1).padStart(2, '0'),
      }))
    );
  };

  // Admin Client Logo handlers
  const handleSaveClientLogo = (logo: ClientLogoItem) => {
    setClientLogos((prev) => {
      const exists = prev.some((l) => l.id === logo.id);
      if (exists) {
        return prev.map((l) => (l.id === logo.id ? logo : l));
      }
      return [...prev, logo];
    });
  };

  const handleDeleteClientLogo = (id: string) => {
    setClientLogos((prev) => prev.filter((l) => l.id !== id));
  };

  const handleResetClientLogos = () => {
    setClientLogos(INITIAL_CLIENT_LOGOS);
  };

  // Inquiry handlers
  const handleSubmitInquiry = (
    record: Omit<InquiryRecord, 'id' | 'createdAt' | 'status'>
  ) => {
    const now = new Date();
    const formatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(
      2,
      '0'
    )}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newRecord: InquiryRecord = {
      ...record,
      id: `inq-${Date.now()}`,
      createdAt: formatted,
      status: '접수됨',
    };
    setInquiries((prev) => [newRecord, ...prev]);
  };

  const handleUpdateInquiryStatus = (
    id: string,
    status: InquiryRecord['status']
  ) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  };

  const handleDeleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#161616]">
      <Header
        currentPage={currentPage}
        onNavigate={(page) => {
          if (page === 'works') setWorksFilter('ALL');
          navigateTo(page);
        }}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            projects={projects}
            clientLogos={clientLogos}
            onNavigate={(page) => {
              if (page === 'works') setWorksFilter('ALL');
              navigateTo(page);
            }}
            onSelectWorkDetail={handleSelectWorkDetail}
            onFilterWorksByService={handleFilterWorksByService}
            onOpenInquiry={(preset) => handleOpenInquiry(preset)}
          />
        )}

        {currentPage === 'about' && (
          <AboutView
            clientLogos={clientLogos}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}

        {currentPage === 'works' && (
          <WorksView
            key={worksFilter}
            projects={projects}
            initialFilter={worksFilter}
            onSelectWorkDetail={handleSelectWorkDetail}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}

        {currentPage === 'work-detail' && activeWorkDetail && (
          <WorkDetailView
            project={activeWorkDetail}
            relatedProjects={relatedWorks}
            onBackToWorks={() => navigateTo('works')}
            onSelectWorkDetail={handleSelectWorkDetail}
            onInquireSimilar={handleInquireSimilar}
          />
        )}

        {currentPage === 'service' && (
          <ServiceView
            onFilterWorksByService={handleFilterWorksByService}
            onOpenInquiry={(preset) => handleOpenInquiry(preset)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactView
            draft={inquiryDraft}
            onClearDraft={() => setInquiryDraft(null)}
            onSubmitInquiry={handleSubmitInquiry}
          />
        )}

        {currentPage === 'admin' && (
          <AdminView
            projects={projects}
            clientLogos={clientLogos}
            inquiries={inquiries}
            onSaveProject={handleSaveProject}
            onDeleteProject={handleDeleteProject}
            onToggleFeatured={handleToggleFeatured}
            onResetProjects={handleResetProjects}
            onReorderProjects={handleReorderProjects}
            onSaveClientLogo={handleSaveClientLogo}
            onDeleteClientLogo={handleDeleteClientLogo}
            onResetClientLogos={handleResetClientLogos}
            onUpdateInquiryStatus={handleUpdateInquiryStatus}
            onDeleteInquiry={handleDeleteInquiry}
          />
        )}
      </div>

      <Footer
        onNavigate={(page) => {
          if (page === 'works') setWorksFilter('ALL');
          navigateTo(page);
        }}
        onOpenInquiry={() => handleOpenInquiry()}
      />
    </div>
  );
}
