import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  ExternalLink,
  Code,
  FolderOpen,
  Image as ImageIcon,
  Phone,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { ProjectItem } from '../types';
import { getStoredProjects, saveProjects } from '../utils/storage';
import { AddProjectModal } from './AddProjectModal';
import { AdminPinModal, checkIsAdmin } from './AdminPinModal';
import { DISPLAY_PHONE, PHONE_NUMBER } from '../data/pricingData';
import { useLanguage } from '../context/LanguageContext';

interface PortfolioSectionProps {
  onContactClick: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onContactClick }) => {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<'add' | 'delete' | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    setProjects(getStoredProjects());
  }, []);

  const handleOpenAddModal = () => {
    setPendingAction('add');
    setIsPinModalOpen(true);
  };

  const handleRequestDelete = (id: string) => {
    setPendingAction('delete');
    setPendingDeleteId(id);
    setIsPinModalOpen(true);
  };

  const executeDelete = (id: string) => {
    if (confirm(language === 'sq' ? 'A jeni i sigurt se dëshironi ta fshini këtë punë?' : language === 'en' ? 'Are you sure you want to delete this project?' : 'Da li ste sigurni da želite da obrišete ovaj rad?')) {
      const updated = projects.filter((p) => p.id !== id);
      setProjects(updated);
      saveProjects(updated);
    }
  };

  const handlePinSuccess = () => {
    if (pendingAction === 'add') {
      setIsAddModalOpen(true);
    } else if (pendingAction === 'delete' && pendingDeleteId) {
      executeDelete(pendingDeleteId);
    }
    setPendingAction(null);
    setPendingDeleteId(null);
  };

  const handleAddProject = (newProjectData: Omit<ProjectItem, 'id' | 'createdAt'>) => {
    const newProject: ProjectItem = {
      ...newProjectData,
      id: 'proj_' + Date.now(),
      createdAt: new Date().toLocaleDateString('sr-RS', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    };

    const updated = [newProject, ...projects];
    setProjects(updated);
    saveProjects(updated);
  };

  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  const isAdmin = checkIsAdmin();

  return (
    <section className="py-16 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-[60vh] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                {t('portfolioEyebrow')}
              </h2>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 rounded-full">
                <Lock className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                <span>Objave Zaštićene Šifrom (0513)</span>
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('portfolioTitle')}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl">
              {t('portfolioSubtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAddModal}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>{t('addProjectBtn')}</span>
            </button>
          </div>
        </div>

        {/* Filter categories if we have projects */}
        {projects.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {[
              { id: 'all', label: t('catAll') },
              { id: 'restoran', label: t('catRestaurant') },
              { id: 'apartman', label: t('catApartment') },
              { id: 'mali_biznis', label: t('catSmallBiz') },
              { id: 'kucni_biznis', label: t('catHomeBiz') },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid OR Dashed Clean Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-10 sm:p-16 text-center max-w-2xl mx-auto bg-slate-50/50 dark:bg-slate-900/50">
            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-4 shadow-sm">
              <FolderOpen className="w-8 h-8" />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {t('portfolioTitle')}
            </h3>
            
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed italic font-serif">
              {t('portfolioSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleOpenAddModal}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>{t('addProjectBtn')}</span>
              </button>

              <button
                onClick={onContactClick}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors uppercase tracking-wider"
              >
                <span>Naručite Izradu Sajta</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all shadow-sm group"
              >
                <div>
                  {/* Image or Placeholder */}
                  <div className="h-48 bg-slate-100 dark:bg-slate-800 relative overflow-hidden flex items-center justify-center">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="text-center p-4">
                        <ImageIcon className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">No image</span>
                      </div>
                    )}
                    
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {project.categoryLabel}
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-6 pt-0 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 mt-4 pt-4">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 uppercase tracking-wider"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{t('viewLiveDemo')}</span>
                    </a>
                  ) : (
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">{project.createdAt}</span>
                  )}

                  <button
                    onClick={() => handleRequestDelete(project.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                    title="Obriši rad (Zahtijeva šifru vlasnika)"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modal components */}
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProject={handleAddProject}
      />

      <AdminPinModal
        isOpen={isPinModalOpen}
        onClose={() => {
          setIsPinModalOpen(false);
          setPendingAction(null);
          setPendingDeleteId(null);
        }}
        onSuccess={handlePinSuccess}
      />
    </section>
  );
};

