import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BookOpen,
  ShieldCheck,
  Cloud,
  Brain,
  Database,
  ChevronDown,
  X,
  Copy,
  Check,
  GitBranch,
  LayoutGrid,
  CheckCircle,
  Calendar,
} from 'lucide-react';
import { CERTIFICATIONS, Certification } from '../data/portfolioData';
import { customEase } from '../utils/animations';
import sound from '../utils/sound';

interface CategoryMeta {
  key: Certification['category'];
  label: string;
  shortLabel: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TREE_CATEGORIES: CategoryMeta[] = [
  { key: 'Academics', label: 'Academics', shortLabel: 'Academics', color: '#3B82F6', icon: BookOpen },
  { key: 'Networking & Cyber', label: 'Networking & Cyber', shortLabel: 'Cyber & Net', color: '#EF4444', icon: ShieldCheck },
  { key: 'Cloud', label: 'Cloud', shortLabel: 'AWS Cloud', color: '#F59E0B', icon: Cloud },
  { key: 'AI & ML', label: 'AI & ML', shortLabel: 'AI & GenAI', color: '#8B5CF6', icon: Brain },
  { key: 'Data & Programming', label: 'Data & Programming', shortLabel: 'Data & Dev', color: '#10B981', icon: Database },
];

export const CertificationsTree: React.FC<{
  viewMode: 'tree' | 'grid';
  onViewModeChange: (mode: 'tree' | 'grid') => void;
}> = ({ viewMode, onViewModeChange }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(TREE_CATEGORIES.map((c) => [c.key, true]))
  );
  const [hoveredBranch, setHoveredBranch] = useState<string | null>(null);
  const [activeCert, setActiveCert] = useState<Certification | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleBranch = (key: string) => {
    sound.playClick();
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allExpanded = TREE_CATEGORIES.every((c) => expanded[c.key]);
  const toggleAll = () => {
    sound.playClick();
    const next = !allExpanded;
    setExpanded(Object.fromEntries(TREE_CATEGORIES.map((c) => [c.key, next])));
  };

  const copyCredential = (id: string) => {
    navigator.clipboard.writeText(id);
    sound.playSuccess();
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  // X center coordinates (in 0..1000 SVG space) for the 5 equal columns
  const branchCenters = [100, 300, 500, 700, 900];

  return (
    <section
      id="certifications"
      className={`pt-20 sm:pt-24 ${
        viewMode === 'grid' ? 'pb-6' : 'pb-20 sm:pb-24'
      } relative overflow-hidden bg-[#F2F4F6] dark:bg-[#111110] border-t border-[#E2E5E9] dark:border-[#2C2C2A]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: customEase }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider text-[#111110] dark:text-[#9FCAFC] bg-[#9FCAFC]/20 border border-[#9FCAFC]/30 mb-3">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Verified Credentials · Tree Hierarchy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111110] dark:text-[#F2F4F6]">
            Professional Certifications
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#A8A9A8]">
            {CERTIFICATIONS.length} verified industry &amp; academic certifications organized as an interactive skill tree across IIT Kanpur, IIT Bombay, Cisco, AWS, Palo Alto Networks, Red Hat, and IBM.
          </p>

          {/* Controls: Tree / Grid Switcher + Expand/Collapse */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] shadow-xs">
              <button
                onClick={() => {
                  sound.playClick();
                  onViewModeChange('tree');
                }}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'tree'
                    ? 'text-[#F2F4F6] dark:text-[#111110]'
                    : 'text-slate-600 dark:text-[#A8A9A8] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
                }`}
              >
                {viewMode === 'tree' && (
                  <motion.span
                    layoutId="certViewModePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                  />
                )}
                <GitBranch className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">Tree Diagram</span>
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  onViewModeChange('grid');
                }}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'text-[#F2F4F6] dark:text-[#111110]'
                    : 'text-slate-600 dark:text-[#A8A9A8] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
                }`}
              >
                {viewMode === 'grid' && (
                  <motion.span
                    layoutId="certViewModePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                  />
                )}
                <LayoutGrid className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">Grid View</span>
              </button>
            </div>

            {viewMode === 'tree' && (
              <button
                type="button"
                onClick={toggleAll}
                className="px-3.5 py-2 rounded-full text-xs font-mono font-semibold bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] text-slate-600 dark:text-[#A8A9A8] hover:border-[#9FCAFC] hover:text-[#111110] dark:hover:text-[#F2F4F6] transition-colors cursor-pointer"
              >
                {allExpanded ? 'Collapse All Branches' : 'Expand All Branches'}
              </button>
            )}
          </div>
        </motion.div>

        {viewMode === 'tree' && (
          <>
            {/* DESKTOP: True 5-Branch Top-Down Tree Diagram */}
            <div className="hidden xl:block rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-8 shadow-sm">
              {/* Root Node */}
              <div className="flex justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: customEase }}
                  className="relative px-7 py-4 rounded-2xl bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] shadow-xl border border-[#9FCAFC]/40 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#9FCAFC]/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-[#9FCAFC] dark:text-[#2563EB]" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#9FCAFC] dark:text-[#2563EB] font-bold">
                      Root Node
                    </div>
                    <div className="text-base font-extrabold tracking-tight leading-tight">
                      Omkar Narsale · Certifications
                    </div>
                    <div className="text-[11px] font-mono opacity-75">
                      {CERTIFICATIONS.length} Verified Credentials · 5 Domains
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Animated SVG Branch Connectors: Root → 5 Categories */}
              <svg
                viewBox="0 0 1000 84"
                className="w-full h-[84px] overflow-visible"
                preserveAspectRatio="none"
                fill="none"
              >
                {TREE_CATEGORIES.map((cat, idx) => {
                  const targetX = branchCenters[idx];
                  const isHighlighted = hoveredBranch === cat.key;
                  const d =
                    targetX === 500
                      ? 'M 500 0 L 500 84'
                      : `M 500 0 L 500 28 C 500 48, ${targetX} 36, ${targetX} 58 L ${targetX} 84`;
                  return (
                    <g key={`connector-${cat.key}`}>
                      <motion.path
                        d={d}
                        stroke={isHighlighted ? cat.color : 'currentColor'}
                        className={isHighlighted ? '' : 'text-[#CBD5E1] dark:text-[#3A3A38]'}
                        strokeWidth={isHighlighted ? 3 : 2}
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ delay: idx * 0.08, duration: 0.6, ease: customEase }}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Level 1 Category Branch Nodes + Hanging Level 2 Leaves */}
              <div className="grid grid-cols-5 gap-4 items-start mt-1">
                {TREE_CATEGORIES.map((cat, idx) => {
                  const Icon = cat.icon;
                  const certs = CERTIFICATIONS.filter((c) => c.category === cat.key);
                  const isOpen = !!expanded[cat.key];
                  const isHovered = hoveredBranch === cat.key;

                  return (
                    <motion.div
                      key={cat.key}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ delay: idx * 0.08 + 0.15, duration: 0.5, ease: customEase }}
                      onMouseEnter={() => setHoveredBranch(cat.key)}
                      onMouseLeave={() => setHoveredBranch(null)}
                      className="flex flex-col items-center"
                    >
                      {/* Category Branch Node Button */}
                      <button
                        type="button"
                        onClick={() => toggleBranch(cat.key)}
                        className="relative w-full rounded-2xl p-3.5 bg-[#F2F4F6] dark:bg-[#1E1E1C] border transition-all duration-200 flex items-center justify-between gap-2 cursor-pointer focus:outline-none shadow-xs"
                        style={{
                          borderColor: isHovered || isOpen ? cat.color : undefined,
                          boxShadow: isHovered ? `0 8px 20px -10px ${cat.color}80` : undefined,
                        }}
                      >
                        {/* Crisp Circular Terminal Dot */}
                        <span
                          className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-[#161615] transition-transform duration-200"
                          style={{
                            backgroundColor: cat.color,
                            transform: isHovered ? 'translateX(-50%) scale(1.3)' : 'translateX(-50%) scale(1)',
                          }}
                        />
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white shadow-xs"
                            style={{ backgroundColor: cat.color }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="text-left min-w-0">
                            <div className="text-xs font-extrabold text-[#111110] dark:text-[#F2F4F6] truncate">
                              {cat.shortLabel}
                            </div>
                            <div className="text-[10px] font-mono text-slate-500 dark:text-[#A8A9A8]">
                              {certs.length} {certs.length === 1 ? 'cert' : 'certs'}
                            </div>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {/* Level 2 Vertical Leaf Branch */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: customEase }}
                            className="w-full overflow-hidden"
                          >
                            <div className="relative pl-4 pt-3 space-y-2.5">
                              {/* Vertical Stem */}
                              <div
                                className="absolute left-[13px] top-0 bottom-6 w-[2px] rounded-full opacity-45"
                                style={{ backgroundColor: cat.color }}
                              />

                              {certs.map((cert, cIdx) => (
                                <motion.button
                                  key={cert.id}
                                  type="button"
                                  onClick={() => {
                                    sound.playClick();
                                    setActiveCert(cert);
                                  }}
                                  onMouseEnter={() => sound.playHover()}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: cIdx * 0.05, duration: 0.3 }}
                                  whileHover={{ x: 3 }}
                                  className="relative w-full text-left rounded-xl p-3 bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:border-[#9FCAFC] shadow-xs transition-all cursor-pointer group focus:outline-none"
                                >
                                  {/* Horizontal Elbow Connector */}
                                  <span
                                    className="absolute -left-[11px] top-5 w-[11px] h-[2px] opacity-60"
                                    style={{ backgroundColor: cat.color }}
                                  />
                                  <span
                                    className="absolute -left-[14px] top-[17px] w-2 h-2 rounded-full border border-white dark:border-[#161615]"
                                    style={{ backgroundColor: cat.color }}
                                  />

                                  <div className="flex items-start gap-2.5">
                                    {cert.badgeImage ? (
                                      <div className="w-9 h-9 rounded-lg bg-[#F2F4F6] dark:bg-[#222220] p-1 border border-[#E2E5E9] dark:border-[#2C2C2A] shrink-0 flex items-center justify-center">
                                        <img
                                          src={cert.badgeImage}
                                          alt={cert.title}
                                          className="w-7 h-7 object-contain"
                                        />
                                      </div>
                                    ) : (
                                      <div
                                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                                        style={{ backgroundColor: `${cat.color}1A`, color: cat.color }}
                                      >
                                        <Award className="w-4 h-4" />
                                      </div>
                                    )}

                                    <div className="min-w-0 flex-1">
                                      <div className="text-[11.5px] font-bold text-[#111110] dark:text-[#F2F4F6] leading-snug line-clamp-2 group-hover:text-[#3B82F6] dark:group-hover:text-[#9FCAFC] transition-colors">
                                        {cert.title}
                                      </div>
                                      <div className="text-[10px] text-slate-500 dark:text-[#A8A9A8] truncate mt-0.5">
                                        {cert.issuer}
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-between gap-1 mt-2 pt-2 border-t border-[#E2E5E9]/70 dark:border-[#2C2C2A]">
                                    <span className="text-[9.5px] font-mono text-slate-500 dark:text-[#A8A9A8] truncate">
                                      {cert.date || 'Verified'}
                                    </span>
                                    {cert.score ? (
                                      <span
                                        className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full shrink-0"
                                        style={{ backgroundColor: `${cat.color}1A`, color: cat.color }}
                                      >
                                        {cert.score.replace(' (Elite Certification)', ' Elite').replace(' (2 Credits)', '').replace(' (Advanced Level)', '')}
                                      </span>
                                    ) : (
                                      <CheckCircle className="w-3 h-3 text-emerald-500 shrink-0" />
                                    )}
                                  </div>
                                </motion.button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* TABLET & MOBILE: Indented Interactive Vertical Tree */}
            <div className="xl:hidden rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-4 sm:p-6 shadow-sm">
              {/* Mobile Root Node */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] shadow-md">
                <Award className="w-5 h-5 text-[#9FCAFC] dark:text-[#2563EB] shrink-0" />
                <div>
                  <div className="text-sm font-extrabold">Omkar Narsale · Certifications Tree</div>
                  <div className="text-[11px] font-mono opacity-75">
                    {CERTIFICATIONS.length} Verified Credentials · 5 Domains
                  </div>
                </div>
              </div>

              <div className="relative pl-5 sm:pl-7 pt-5 space-y-4">
                {/* Main Vertical Trunk Line */}
                <div className="absolute left-3 sm:left-4 top-0 bottom-4 w-[2px] bg-[#CBD5E1] dark:bg-[#3A3A38]" />

                {TREE_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const certs = CERTIFICATIONS.filter((c) => c.category === cat.key);
                  const isOpen = !!expanded[cat.key];

                  return (
                    <div key={cat.key} className="relative">
                      {/* Branch Horizontal Elbow */}
                      <span
                        className="absolute -left-[10px] sm:-left-[13px] top-6 w-3 sm:w-4 h-[2px]"
                        style={{ backgroundColor: cat.color }}
                      />

                      <button
                        type="button"
                        onClick={() => toggleBranch(cat.key)}
                        className="w-full rounded-2xl p-3.5 bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A] flex items-center justify-between gap-2 cursor-pointer"
                        style={{ borderLeftWidth: '4px', borderLeftColor: cat.color }}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
                            style={{ backgroundColor: cat.color }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="text-left">
                            <div className="text-sm font-bold text-[#111110] dark:text-[#F2F4F6]">
                              {cat.label}
                            </div>
                            <div className="text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8]">
                              {certs.length} verified {certs.length === 1 ? 'credential' : 'credentials'}
                            </div>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="relative pl-5 pt-2.5 space-y-2">
                              <div
                                className="absolute left-2.5 top-0 bottom-5 w-[2px] opacity-40"
                                style={{ backgroundColor: cat.color }}
                              />
                              {certs.map((cert) => (
                                <button
                                  key={cert.id}
                                  type="button"
                                  onClick={() => {
                                    sound.playClick();
                                    setActiveCert(cert);
                                  }}
                                  className="relative w-full text-left rounded-xl p-3 bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] flex items-center gap-3 cursor-pointer"
                                >
                                  <span
                                    className="absolute -left-[10px] top-1/2 -translate-y-1/2 w-[10px] h-[2px] opacity-55"
                                    style={{ backgroundColor: cat.color }}
                                  />
                                  {cert.badgeImage ? (
                                    <img
                                      src={cert.badgeImage}
                                      alt={cert.title}
                                      className="w-9 h-9 object-contain shrink-0 rounded-lg bg-[#F2F4F6] dark:bg-[#222220] p-1"
                                    />
                                  ) : (
                                    <div
                                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                                      style={{ backgroundColor: `${cat.color}1A`, color: cat.color }}
                                    >
                                      <Award className="w-4 h-4" />
                                    </div>
                                  )}
                                  <div className="min-w-0 flex-1">
                                    <div className="text-xs font-bold text-[#111110] dark:text-[#F2F4F6] leading-snug">
                                      {cert.title}
                                    </div>
                                    <div className="text-[10.5px] text-slate-500 dark:text-[#A8A9A8] mt-0.5">
                                      {cert.issuer} · {cert.date || 'Verified'}
                                    </div>
                                  </div>
                                  {cert.score && (
                                    <span
                                      className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 hidden sm:inline-block"
                                      style={{ backgroundColor: `${cat.color}1A`, color: cat.color }}
                                    >
                                      {cert.score}
                                    </span>
                                  )}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Credential Verification Modal */}
        <AnimatePresence>
          {activeCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  sound.playClose();
                  setActiveCert(null);
                }}
                className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.22, ease: customEase }}
                className="relative z-10 w-full max-w-md rounded-3xl bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] p-6 shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => {
                    sound.playClose();
                    setActiveCert(null);
                  }}
                  className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-[#111110] dark:hover:text-[#F2F4F6] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                  aria-label="Close credential details"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-4 mb-4 pr-8">
                  {activeCert.badgeImage ? (
                    <div className="w-16 h-16 rounded-2xl bg-[#F2F4F6] dark:bg-[#222220] p-2 border border-[#E2E5E9] dark:border-[#2C2C2A] flex items-center justify-center shrink-0">
                      <img
                        src={activeCert.badgeImage}
                        alt={activeCert.title}
                        className="w-12 h-12 object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-[#9FCAFC]/20 border border-[#9FCAFC]/30 flex items-center justify-center shrink-0 text-[#111110] dark:text-[#9FCAFC]">
                      <Award className="w-8 h-8" />
                    </div>
                  )}
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#9FCAFC]/20 text-[#111110] dark:text-[#9FCAFC] mb-1">
                      {activeCert.category}
                    </span>
                    <h3 className="text-base font-extrabold text-[#111110] dark:text-[#F2F4F6] leading-snug">
                      {activeCert.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs font-mono border-t border-[#E2E5E9] dark:border-[#2C2C2A] pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-[#A8A9A8]">Issuer</span>
                    <span className="text-[#111110] dark:text-[#F2F4F6] font-sans font-semibold text-right">
                      {activeCert.issuer}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-[#A8A9A8] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> Date
                    </span>
                    <span className="text-[#111110] dark:text-[#F2F4F6]">
                      {activeCert.date || 'Verified'}
                    </span>
                  </div>
                  {activeCert.score && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500 dark:text-[#A8A9A8]">Score / Grade</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                        {activeCert.score}
                      </span>
                    </div>
                  )}
                  {activeCert.credentialId && (
                    <div className="pt-2">
                      <div className="text-slate-500 dark:text-[#A8A9A8] mb-1.5">Credential ID</div>
                      <button
                        type="button"
                        onClick={() => copyCredential(activeCert.credentialId!)}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:border-[#9FCAFC] transition-colors cursor-pointer"
                      >
                        <span className="text-[11px] truncate text-[#111110] dark:text-[#F2F4F6]">
                          {activeCert.credentialId}
                        </span>
                        {copiedId === activeCert.credentialId ? (
                          <span className="inline-flex items-center gap-1 text-emerald-500 shrink-0">
                            <Check className="w-3.5 h-3.5" /> Copied
                          </span>
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CertificationsTree;
