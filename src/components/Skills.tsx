import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  BarChart3,
  Database,
  Cpu,
  Eye,
  Globe,
  Cloud,
  ShieldAlert,
  Search,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { customEase } from '../utils/animations';
import sound from '../utils/sound';

const ICON_MAP: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-4 h-4" />,
  BarChart3: <BarChart3 className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Eye: <Eye className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
  Cloud: <Cloud className="w-4 h-4" />,
  ShieldAlert: <ShieldAlert className="w-4 h-4" />,
};

export const Skills: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredCategories = SKILL_CATEGORIES.filter((category) => {
    const matchesCategory =
      selectedCategory === 'All' || category.title === selectedCategory;

    if (!searchTerm.trim()) return matchesCategory;

    const lowerQuery = searchTerm.toLowerCase();
    const hasMatchingSkill = category.skills.some((skill) =>
      skill.toLowerCase().includes(lowerQuery)
    );
    const hasMatchingTitle = category.title.toLowerCase().includes(lowerQuery);

    return matchesCategory && (hasMatchingSkill || hasMatchingTitle);
  });

  const allTabs = ['All', ...SKILL_CATEGORIES.map((c) => c.title)];

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 relative overflow-hidden bg-white dark:bg-[#111110] border-t border-[#E2E5E9] dark:border-[#2C2C2A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: customEase }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider text-[#111110] dark:text-[#9FCAFC] bg-[#9FCAFC]/20 border border-[#9FCAFC]/30 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111110] dark:text-[#F2F4F6]">
              Verified Engineering Stack
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-[#A8A9A8] max-w-xl">
              No inflated percentage bars — only tools backed by shipped repos, analytics dashboards, and virtual internships.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A8A9A8] pointer-events-none" />
            <input
              type="text"
              placeholder="Search Python, Power BI, AWS..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (e.target.value.trim()) setSelectedCategory('All');
              }}
              className="w-full pl-9 pr-14 py-2 rounded-full text-xs sm:text-sm bg-[#F2F4F6] dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] placeholder-[#A8A9A8] focus:outline-none focus:ring-2 focus:ring-[#9FCAFC]/50"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-[#A8A9A8] hover:text-[#111110] dark:hover:text-[#F2F4F6] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-7 no-scrollbar">
          {allTabs.map((tab) => {
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  sound.playClick();
                  setSelectedCategory(tab);
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#F2F4F6] dark:text-[#111110]'
                    : 'bg-[#F2F4F6] dark:bg-[#191918] text-slate-600 dark:text-[#A8A9A8] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Skill Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, idx) => (
              <motion.div
                layout
                key={category.title}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: idx * 0.03, duration: 0.3, ease: customEase }}
                className={`rounded-2xl p-5 bg-[#F2F4F6] dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:border-[#9FCAFC]/60 transition-colors flex flex-col justify-between ${
                  selectedCategory !== 'All' ? 'md:col-span-2 lg:col-span-4' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#9FCAFC]/20 border border-[#9FCAFC]/30 text-[#111110] dark:text-[#9FCAFC] flex items-center justify-center shrink-0">
                        {ICON_MAP[category.iconName] || <Code2 className="w-4 h-4" />}
                      </div>
                      <h3 className="text-sm font-extrabold text-[#111110] dark:text-[#F2F4F6] leading-snug">
                        {category.title}
                      </h3>
                    </div>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  </div>

                  <p className="text-[11.5px] text-slate-500 dark:text-[#A8A9A8] mb-3.5 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => {
                      const isHighlighted =
                        searchTerm.trim() &&
                        skill.toLowerCase().includes(searchTerm.toLowerCase());
                      return (
                        <span
                          key={skill}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                            isHighlighted
                              ? 'bg-[#9FCAFC] text-[#111110] font-bold shadow-xs'
                              : 'bg-white dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-slate-700 dark:text-[#F2F4F6]'
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12 rounded-2xl bg-[#F2F4F6] dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A]">
            <p className="text-[#A8A9A8] font-mono text-sm">
              No matching skills found for &ldquo;{searchTerm}&rdquo;.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
