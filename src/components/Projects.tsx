import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  ArrowUpRight,
  Search,
  Info,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  MonitorPlay,
  CheckCircle2,
  Keyboard,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { customEase } from '../utils/animations';
import { SpotlightCard } from './SpotlightCard';
import sound from '../utils/sound';

const CATEGORIES = [
  'All',
  'Data Analytics',
  'Data Engineering',
  'Artificial Intelligence',
  'Computer Vision',
  'Full Stack',
  'IoT / Hardware',
];

type ViewMode = 'stage' | 'deck' | 'grid';

const CATEGORY_COLORS: Record<string, string> = {
  'Data Analytics': '#3B82F6',
  'Data Engineering': '#10B981',
  'AI/ML': '#8B5CF6',
  'Artificial Intelligence': '#8B5CF6',
  'Computer Vision': '#06B6D4',
  'Full Stack': '#F59E0B',
  'Cybersecurity': '#EF4444',
  'IoT / Hardware': '#F97316',
};

const getCatColor = (cat: string) => CATEGORY_COLORS[cat] || '#9FCAFC';

export const Projects: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<ViewMode>('deck');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        p.category.toLowerCase() === selectedCategory.toLowerCase() ||
        (selectedCategory === 'Artificial Intelligence' &&
          (p.category === 'AI/ML' || p.category === 'Artificial Intelligence')) ||
        (selectedCategory === 'IoT / Hardware' &&
          (p.category === 'IoT / Hardware' || p.category.includes('IoT')));

      if (!searchQuery.trim()) return matchesCategory;

      const query = searchQuery.toLowerCase();
      const matchesTitle = p.title.toLowerCase().includes(query);
      const matchesDesc = p.description.toLowerCase().includes(query);
      const matchesTech = p.technologies.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && (matchesTitle || matchesDesc || matchesTech);
    });
  }, [selectedCategory, searchQuery]);

  // Support deep linking from Cmd+K Command Palette (/projects?id=...)
  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const idx = PROJECTS.findIndex((p) => p.id === idParam);
      if (idx !== -1) {
        setSelectedCategory('All');
        setSearchQuery('');
        setActiveIndex(idx);
        setViewMode((prev) => (prev === 'grid' ? 'deck' : prev));
        // Clean query param silently after focusing
        const next = new URLSearchParams(searchParams);
        next.delete('id');
        setSearchParams(next, { replace: true });
      }
    }
  }, [searchParams, setSearchParams]);

  // Clamp activeIndex when filters change
  useEffect(() => {
    if (activeIndex >= filteredProjects.length) {
      setActiveIndex(0);
    }
  }, [filteredProjects.length, activeIndex]);

  // Keep active project visible in the desktop rail
  useEffect(() => {
    if (viewMode !== 'stage') return;
    const el = railRef.current?.querySelector(`[data-rail-idx="${activeIndex}"]`);
    if (el) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeIndex, viewMode]);

  const activeProject = filteredProjects[activeIndex] || filteredProjects[0] || null;

  const stepProject = useCallback(
    (delta: number) => {
      if (filteredProjects.length === 0) return;
      sound.playClick();
      setActiveIndex((prev) => (prev + delta + filteredProjects.length) % filteredProjects.length);
    },
    [filteredProjects.length]
  );

  // Keyboard arrow navigation when in Stage or 3D Deck mode (and no modal / input focused)
  useEffect(() => {
    if (viewMode === 'grid' || modalProject) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || (viewMode === 'stage' && e.key === 'ArrowDown')) {
        e.preventDefault();
        stepProject(1);
      } else if (e.key === 'ArrowLeft' || (viewMode === 'stage' && e.key === 'ArrowUp')) {
        e.preventDefault();
        stepProject(-1);
      } else if (e.key === 'Enter' && activeProject) {
        setModalProject(activeProject);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, modalProject, stepProject, activeProject]);

  // Helper to compute relative signed offset in circular deck
  const getDeckOffset = (idx: number) => {
    const len = filteredProjects.length;
    if (len === 0) return 0;
    let diff = idx - activeIndex;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 relative overflow-hidden bg-[#F2F4F6] dark:bg-[#111110] border-t border-[#E2E5E9] dark:border-[#2C2C2A]"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-[#9FCAFC]/10 dark:bg-[#9FCAFC]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: customEase }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider text-[#111110] dark:text-[#9FCAFC] bg-[#9FCAFC]/20 border border-[#9FCAFC]/30 mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Interactive Studio · {PROJECTS.length} Projects</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111110] dark:text-[#F2F4F6]">
              Featured Projects
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-[#A8A9A8] max-w-xl">
              Explore all {PROJECTS.length} builds in one screen — flip through the <strong className="text-[#111110] dark:text-[#F2F4F6]">3D Card Deck</strong>, inspect the <strong className="text-[#111110] dark:text-[#F2F4F6]">Split-Screen Stage</strong>, or switch to Grid.
            </p>
          </div>

          {/* Innovative 3-Mode View Switcher */}
          <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] shadow-xs">
              {(
                [
                  { id: 'deck', label: '3D Deck', icon: Layers },
                  { id: 'stage', label: 'Stage', icon: MonitorPlay },
                  { id: 'grid', label: 'Grid', icon: LayoutGrid },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setViewMode(tab.id);
                    }}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                      active
                        ? 'text-[#F2F4F6] dark:text-[#111110]'
                        : 'text-slate-600 dark:text-[#A8A9A8] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectViewModePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {viewMode !== 'grid' && (
              <div className="hidden sm:flex items-center gap-1.5 text-[10.5px] font-mono text-slate-500 dark:text-[#A8A9A8]">
                <Keyboard className="w-3 h-3 text-[#9FCAFC]" />
                <span>Use ← → arrow keys to browse · Enter for full specs</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Compact Filter + Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-7">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSelectedCategory(cat);
                    setActiveIndex(0);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-[#F2F4F6] dark:text-[#111110]'
                      : 'bg-white dark:bg-[#191918] text-slate-600 dark:text-[#A8A9A8] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A8A9A8] pointer-events-none" />
            <input
              type="text"
              placeholder="Search title or tech..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveIndex(0);
              }}
              className="w-full pl-9 pr-4 py-1.5 rounded-full text-xs sm:text-sm bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] placeholder-[#A8A9A8] focus:outline-none focus:ring-2 focus:ring-[#9FCAFC]/50 shadow-2xs"
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 rounded-3xl bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A]">
            <p className="text-[#A8A9A8] font-mono text-sm">
              No projects found matching &ldquo;{selectedCategory}&rdquo; or &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-full text-xs font-semibold bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* ============================================================
            MODE 1: ZERO-SCROLL SPLIT-SCREEN STUDIO STAGE (DEFAULT)
            ============================================================ */}
        {viewMode === 'stage' && activeProject && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: customEase }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            {/* LEFT: Indexed Project Rail (Desktop) */}
            <div className="hidden lg:flex lg:col-span-4 flex-col rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] overflow-hidden shadow-sm max-h-[600px]">
              <div className="px-4 py-3 border-b border-[#E2E5E9] dark:border-[#2C2C2A] flex items-center justify-between bg-[#F9FAFB] dark:bg-[#141413]">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-[#A8A9A8]">
                  Project Index ({filteredProjects.length})
                </span>
                <span className="text-[10px] font-mono text-[#9FCAFC]">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                </span>
              </div>

              <div ref={railRef} className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                {filteredProjects.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  const accent = getCatColor(project.category);
                  return (
                    <button
                      key={project.id}
                      data-rail-idx={idx}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setActiveIndex(idx);
                      }}
                      onMouseEnter={() => sound.playHover()}
                      className={`relative w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors cursor-pointer group ${
                        isActive
                          ? 'text-[#111110] dark:text-[#F2F4F6]'
                          : 'text-slate-600 dark:text-[#A8A9A8] hover:bg-black/[0.03] dark:hover:bg-white/[0.03]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeStageRailItem"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#343431]"
                        />
                      )}

                      <span
                        className="relative z-10 text-[10px] font-mono font-bold w-6 text-center shrink-0"
                        style={{ color: isActive ? accent : undefined }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <div className="relative z-10 min-w-0 flex-1">
                        <div className="text-xs font-bold truncate leading-snug">
                          {project.title}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: accent }}
                          />
                          <span className="text-[10px] font-mono text-slate-500 dark:text-[#8E8F8E] truncate">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      {isActive && (
                        <ChevronRight
                          className="relative z-10 w-4 h-4 shrink-0"
                          style={{ color: accent }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Live Cinematic Spotlight Stage */}
            <div className="lg:col-span-8 flex flex-col rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] overflow-hidden shadow-md lg:max-h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.28, ease: customEase }}
                  className="flex flex-col h-full"
                >
                  {/* Visual Preview Banner */}
                  <div
                    className="relative aspect-[16/8.2] sm:aspect-[16/7.6] w-full bg-slate-950 overflow-hidden border-b border-[#E2E5E9] dark:border-[#2C2C2A] cursor-pointer group shrink-0"
                    onClick={() => setModalProject(activeProject)}
                    data-cursor="view"
                  >
                    <img
                      src={activeProject.thumbnail}
                      alt={activeProject.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                    {/* Top Floating Pills */}
                    <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
                      <span
                        className="px-3 py-1 rounded-full text-[11px] font-mono font-bold text-white backdrop-blur-md shadow-sm"
                        style={{ backgroundColor: `${getCatColor(activeProject.category)}D9` }}
                      >
                        {String(activeIndex + 1).padStart(2, '0')} · {activeProject.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-black/70 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                        {activeProject.status}
                      </span>
                    </div>

                    {/* Title Overlay at Bottom of Visual */}
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight drop-shadow-md leading-tight">
                        {activeProject.title}
                      </h2>
                      <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/15 text-white backdrop-blur-md border border-white/25 shrink-0">
                        <Info className="w-3 h-3" />
                        Inspect
                      </span>
                    </div>
                  </div>

                  {/* Details Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 overflow-y-auto">
                    <div className="space-y-3.5">
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-[#B4B5B4] leading-relaxed">
                        {activeProject.description}
                      </p>

                      {/* Top 3 Features */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {activeProject.features.slice(0, 4).map((feat, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-[11.5px] sm:text-xs text-[#111110] dark:text-[#E5E7EB]"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              style={{ color: getCatColor(activeProject.category) }}
                            />
                            <span className="line-clamp-1">{feat}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {activeProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono bg-[#F2F4F6] dark:bg-[#222220] text-slate-700 dark:text-[#F2F4F6] border border-[#E2E5E9] dark:border-[#2C2C2A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Footer + Prev/Next */}
                    <div className="pt-3 border-t border-[#E2E5E9] dark:border-[#2C2C2A] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            sound.playClick();
                            setModalProject(activeProject);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] hover:bg-[#9FCAFC] dark:hover:bg-[#9FCAFC] hover:text-[#111110] transition-colors cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>Full Architecture</span>
                        </button>

                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#F2F4F6] dark:bg-[#222220] text-[#111110] dark:text-[#F2F4F6] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:border-[#9FCAFC] transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>

                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-semibold bg-[#9FCAFC]/25 text-[#111110] dark:text-[#9FCAFC] border border-[#9FCAFC]/40 hover:bg-[#9FCAFC] hover:text-[#111110] transition-colors"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <div className="flex items-center gap-2 ml-auto">
                        <span className="text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8] mr-1">
                          {activeIndex + 1}/{filteredProjects.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => stepProject(-1)}
                          className="p-2 rounded-full bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] transition-colors cursor-pointer"
                          aria-label="Previous project"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepProject(1)}
                          className="p-2 rounded-full bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] transition-colors cursor-pointer"
                          aria-label="Next project"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slim Bottom Progress Scrubber */}
              <div className="h-1 w-full bg-[#E2E5E9] dark:bg-[#2C2C2A]">
                <motion.div
                  className="h-full rounded-r-full"
                  style={{ backgroundColor: getCatColor(activeProject.category) }}
                  animate={{
                    width: `${((activeIndex + 1) / filteredProjects.length) * 100}%`,
                  }}
                  transition={{ duration: 0.35, ease: customEase }}
                />
              </div>
            </div>

            {/* MOBILE: Horizontal Thumb-Swipe Pill Strip */}
            <div className="lg:hidden flex gap-2.5 overflow-x-auto pb-2 no-scrollbar snap-x snap-mandatory">
              {filteredProjects.map((project, idx) => {
                const isActive = idx === activeIndex;
                const accent = getCatColor(project.category);
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setActiveIndex(idx);
                    }}
                    className={`snap-start shrink-0 w-[180px] text-left rounded-2xl overflow-hidden border transition-all bg-white dark:bg-[#191918] cursor-pointer ${
                      isActive ? 'shadow-md' : 'opacity-70 border-[#E2E5E9] dark:border-[#2C2C2A]'
                    }`}
                    style={{ borderColor: isActive ? accent : undefined }}
                  >
                    <div className="h-20 bg-slate-950 overflow-hidden">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-2.5">
                      <div className="text-[10px] font-mono font-bold" style={{ color: accent }}>
                        {String(idx + 1).padStart(2, '0')} · {project.category}
                      </div>
                      <div className="text-xs font-bold text-[#111110] dark:text-[#F2F4F6] truncate mt-0.5">
                        {project.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ============================================================
            MODE 2: INTERACTIVE 3D COVERFLOW CARD DECK
            ============================================================ */}
        {viewMode === 'deck' && filteredProjects.length > 0 && (
          <div className="relative py-4">
            <div
              className="relative h-[470px] sm:h-[500px] w-full flex items-center justify-center overflow-hidden select-none"
              style={{ perspective: '1300px' }}
            >
              {filteredProjects.map((project, idx) => {
                const offset = getDeckOffset(idx);
                const absOffset = Math.abs(offset);
                // Render only cards within ±2 slots for buttery 60fps
                if (absOffset > 2) return null;

                const isCenter = offset === 0;
                const accent = getCatColor(project.category);

                return (
                  <motion.div
                    key={project.id}
                    initial={false}
                    animate={{
                      x: `${offset * 62}%`,
                      scale: isCenter ? 1 : absOffset === 1 ? 0.8 : 0.64,
                      rotateY: offset * -26,
                      opacity: isCenter ? 1 : absOffset === 1 ? 0.62 : 0.28,
                      zIndex: 30 - absOffset * 10,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    drag={isCenter ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60) stepProject(1);
                      else if (info.offset.x > 60) stepProject(-1);
                    }}
                    onClick={() => {
                      if (!isCenter) {
                        sound.playClick();
                        setActiveIndex(idx);
                      }
                    }}
                    className={`absolute w-[88%] sm:w-[440px] md:w-[500px] rounded-3xl overflow-hidden bg-white dark:bg-[#191918] border shadow-2xl ${
                      isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                    }`}
                    style={{
                      transformStyle: 'preserve-3d',
                      borderColor: isCenter ? accent : undefined,
                      boxShadow: isCenter
                        ? `0 25px 60px -15px ${accent}44`
                        : '0 15px 35px -15px rgba(0,0,0,0.35)',
                    }}
                  >
                    {/* Preview */}
                    <div className="relative aspect-[16/9] bg-slate-950 border-b border-[#E2E5E9] dark:border-[#2C2C2A] overflow-hidden">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover object-top pointer-events-none"
                      />
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span
                          className="px-2.5 py-1 rounded-full text-[10.5px] font-mono font-bold text-white shadow-sm"
                          style={{ backgroundColor: accent }}
                        >
                          {String(idx + 1).padStart(2, '0')} · {project.category}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10.5px] font-mono bg-black/75 text-emerald-400 border border-emerald-500/30">
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#111110] dark:text-[#F2F4F6] leading-snug mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A8A9A8] line-clamp-2 mb-4 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.technologies.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#F2F4F6] dark:bg-[#222220] text-slate-700 dark:text-[#F2F4F6] border border-[#E2E5E9] dark:border-[#2C2C2A]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E2E5E9] dark:border-[#2C2C2A]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            sound.playClick();
                            setModalProject(project);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] hover:bg-[#9FCAFC] hover:text-[#111110] transition-colors cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>Details</span>
                        </button>

                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 rounded-full bg-[#F2F4F6] dark:bg-[#222220] text-[#111110] dark:text-[#F2F4F6] hover:text-[#9FCAFC] transition-colors"
                            aria-label={`View ${project.title} on GitHub`}
                          >
                            <GithubIcon className="w-4 h-4" />
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="p-2 rounded-full bg-[#9FCAFC]/25 text-[#111110] dark:text-[#9FCAFC] hover:bg-[#9FCAFC] hover:text-[#111110] transition-colors"
                              aria-label={`Open ${project.title} live demo`}
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Left / Right Floating Deck Arrows */}
              <button
                type="button"
                onClick={() => stepProject(-1)}
                className="hidden sm:flex absolute left-2 md:left-6 z-40 w-11 h-11 rounded-full items-center justify-center bg-white/90 dark:bg-[#191918]/90 border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] shadow-lg backdrop-blur-md cursor-pointer transition-transform hover:scale-105"
                aria-label="Previous project"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                className="hidden sm:flex absolute right-2 md:right-6 z-40 w-11 h-11 rounded-full items-center justify-center bg-white/90 dark:bg-[#191918]/90 border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] shadow-lg backdrop-blur-md cursor-pointer transition-transform hover:scale-105"
                aria-label="Next project"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Dot Scrubber */}
            <div className="flex flex-col items-center gap-2 mt-2">
              <div className="flex items-center gap-1.5 flex-wrap justify-center">
                {filteredProjects.map((p, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setActiveIndex(idx);
                      }}
                      title={p.title}
                      aria-label={`Jump to ${p.title}`}
                      className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                      style={{
                        width: isActive ? '26px' : '8px',
                        backgroundColor: isActive ? getCatColor(p.category) : '#94A3B866',
                      }}
                    />
                  );
                })}
              </div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8]">
                Swipe, click side cards, or press ← → ({activeIndex + 1} / {filteredProjects.length})
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            MODE 3: CLASSIC 3-COLUMN GRID VIEW
            ============================================================ */}
        {viewMode === 'grid' && filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            <AnimatePresence>
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.03, duration: 0.4, ease: customEase }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  data-cursor="view"
                  className="flex flex-col justify-between h-full rounded-3xl glass-panel border border-[#E2E5E9] dark:border-[#2C2C2A] bg-white dark:bg-[#191918] overflow-hidden group shadow-sm hover:border-[#9FCAFC]/60 hover:shadow-xl dark:hover:shadow-[0_16px_36px_rgba(159,202,252,0.12)] transition-colors duration-300 relative"
                >
                  <SpotlightCard className="flex flex-col justify-between h-full w-full">
                    <div className="flex flex-col flex-1">
                      <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-[#E2E5E9] dark:border-[#2C2C2A]">
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className="w-full h-full object-cover object-top opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-500 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none gap-2">
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#111110]/85 text-[#9FCAFC] border border-[#2C2C2A]/80 backdrop-blur-md shadow-xs">
                            {project.category}
                          </span>
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-emerald-950/85 text-emerald-400 border border-emerald-800/80 backdrop-blur-md shadow-xs">
                            {project.status}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-[#111110] dark:text-[#F2F4F6] group-hover:text-[#9FCAFC] transition-colors mb-2 leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A8A9A8] line-clamp-3 mb-4 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.technologies.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F2F4F6] dark:bg-[#222220] text-slate-700 dark:text-[#F2F4F6] border border-[#E2E5E9] dark:border-[#2C2C2A]"
                            >
                              {t}
                            </span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-mono text-[#A8A9A8]">
                              +{project.technologies.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 pt-3 border-t border-[#E2E5E9] dark:border-[#2C2C2A] flex items-center justify-between gap-2 mt-auto">
                      <button
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          setModalProject(project);
                        }}
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#111110] dark:text-[#9FCAFC] hover:underline focus:outline-none cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>View Details</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-[#F2F4F6] dark:bg-[#222220] text-slate-700 dark:text-[#F2F4F6] hover:text-[#9FCAFC] hover:bg-[#9FCAFC]/20 transition-colors"
                          title="View GitHub Repository"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-[#9FCAFC]/20 text-[#111110] dark:text-[#9FCAFC] hover:bg-[#9FCAFC] hover:text-[#111110] transition-colors"
                            title="Open Live Preview"
                            aria-label={`Open ${project.title} live demo`}
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Full Case Study Modal */}
      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
};
