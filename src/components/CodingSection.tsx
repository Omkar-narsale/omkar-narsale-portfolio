import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Code,
  ExternalLink,
  Award,
  Flame,
  Copy,
  Check,
  RotateCw,
  Terminal,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { LEETCODE_DATA } from '../data/portfolioData';
import { AlgoVisualizer } from './AlgoVisualizer';
import { customEase } from '../utils/animations';
import sound from '../utils/sound';

interface CodeSnippet {
  id: string;
  filename: string;
  lang: 'Python' | 'SQL';
  title: string;
  time: string;
  space: string;
  code: string;
}

const CODE_VAULT: CodeSnippet[] = [
  {
    id: 'two-sum',
    filename: 'two_sum_hash.py',
    lang: 'Python',
    title: 'Two Sum — Optimal Hash Map',
    time: 'O(n)',
    space: 'O(n)',
    code: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, num in enumerate(nums):
        comp = target - num
        if comp in seen:
            return [seen[comp], i]
        seen[num] = i
    return []`,
  },
  {
    id: 'sliding-window',
    filename: 'min_subarray.py',
    lang: 'Python',
    title: 'Min Size Subarray Sum — Sliding Window',
    time: 'O(n)',
    space: 'O(1)',
    code: `def min_subarray_len(target: int, nums: list[int]) -> int:
    left, curr, best = 0, 0, float("inf")
    for right, val in enumerate(nums):
        curr += val
        while curr >= target:
            best = min(best, right - left + 1)
            curr -= nums[left]
            left += 1
    return 0 if best == float("inf") else int(best)`,
  },
  {
    id: 'binary-search',
    filename: 'rotated_search.py',
    lang: 'Python',
    title: 'Search in Rotated Sorted Array',
    time: 'O(log n)',
    space: 'O(1)',
    code: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif nums[mid] < target <= nums[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
  },
  {
    id: 'sql-rank',
    filename: 'top_earners.sql',
    lang: 'SQL',
    title: 'Top 3 Salaries per Department (Window CTE)',
    time: 'Window Func',
    space: 'SQL 50',
    code: `WITH ranked AS (
  SELECT
    d.name AS department,
    e.name AS employee,
    e.salary,
    DENSE_RANK() OVER (
      PARTITION BY e.departmentId
      ORDER BY e.salary DESC
    ) AS rnk
  FROM Employee e
  JOIN Department d ON e.departmentId = d.id
)
SELECT department, employee, salary
FROM ranked
WHERE rnk <= 3;`,
  },
  {
    id: 'sql-lag',
    filename: 'consecutive_growth.sql',
    lang: 'SQL',
    title: 'Period-over-Period Trend using LAG()',
    time: 'LAG()',
    space: 'SQL 50',
    code: `SELECT
  order_month,
  revenue,
  LAG(revenue) OVER (ORDER BY order_month) AS prev_revenue,
  ROUND(
    (revenue - LAG(revenue) OVER (ORDER BY order_month)) * 100.0
    / NULLIF(LAG(revenue) OVER (ORDER BY order_month), 0),
    2
  ) AS mom_growth_pct
FROM monthly_sales
ORDER BY order_month;`,
  },
];

const TOPIC_BAR_PCT = [100, 62, 52, 42]; // visual ratio based on 30+, 18+, 15+, 12+

const SQL_KEYWORDS = [
  'ROW_NUMBER()',
  'RANK()',
  'DENSE_RANK()',
  'LEAD()',
  'LAG()',
  'WITH CTE',
  'PARTITION BY',
  'CASE WHEN',
  'HAVING',
  'LEFT JOIN',
];

export const CodingSection: React.FC = () => {
  const [spinCount, setSpinCount] = useState(0);
  const [activeSnippet, setActiveSnippet] = useState<string>(CODE_VAULT[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [topicTab, setTopicTab] = useState<'python' | 'sql'>('python');

  const snippet = CODE_VAULT.find((s) => s.id === activeSnippet) || CODE_VAULT[0];

  const handleSpinAll = () => {
    sound.playSuccess();
    setSpinCount((c) => c + 1);
  };

  const handleCopy = (item: CodeSnippet) => {
    navigator.clipboard.writeText(item.code);
    sound.playSuccess();
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section
      id="coding"
      className="py-16 sm:py-20 relative overflow-hidden bg-[#F2F4F6] dark:bg-[#111110] border-t border-[#E2E5E9] dark:border-[#2C2C2A]"
    >
      {/* Dramatic Ambient Arena Lighting */}
      <div className="pointer-events-none absolute -top-20 left-1/4 w-[540px] h-[340px] rounded-full bg-amber-500/12 dark:bg-amber-500/8 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-1/4 w-[480px] h-[320px] rounded-full bg-[#9FCAFC]/14 dark:bg-[#9FCAFC]/6 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* ============================================================
            1. HERO COMMAND STRIP
            ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: customEase }}
          className="rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-6 sm:p-8 shadow-md relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 bg-amber-500/15 border border-amber-500/30">
                <Flame className="w-3.5 h-3.5" />
                <span>Core USP · Problem Solving Arena</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111110] dark:text-[#F2F4F6] leading-[1.08]">
                LeetCode{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-400 to-[#9FCAFC]">
                  DSA &amp; SQL
                </span>{' '}
                Mastery
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A8A9A8] leading-relaxed max-w-2xl">
                Consistent algorithmic problem solving in <strong className="text-[#111110] dark:text-[#F2F4F6]">Python</strong> and production-grade querying in <strong className="text-[#111110] dark:text-[#F2F4F6]">SQL</strong>. Every solution in my repo includes complexity analysis, intuition notes, and optimal pointer/window/hash patterns.
              </p>

              {/* Python vs SQL Split Ratio Bar */}
              <div className="pt-1 max-w-md">
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                    Python DSA · {LEETCODE_DATA.pythonDSAProblems}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    SQL 50 · {LEETCODE_DATA.sqlSolved}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#E2E5E9] dark:bg-[#222220] overflow-hidden flex">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '61%' }}
                    transition={{ duration: 0.9, ease: customEase }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-[#9FCAFC]"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '39%' }}
                    transition={{ duration: 0.9, delay: 0.15, ease: customEase }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={LEETCODE_DATA.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#111110] bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-110 shadow-md shadow-amber-500/20 transition-all"
                >
                  <span>LeetCode Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={LEETCODE_DATA.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#111110] dark:text-[#F2F4F6] bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:border-[#9FCAFC] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Solutions Repository</span>
                </a>
              </div>
            </div>

            {/* Right: 2x2 Big Bold KPI Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                { val: LEETCODE_DATA.totalSolved, label: 'Total Solved', accent: '#F59E0B' },
                { val: LEETCODE_DATA.pythonDSAProblems, label: 'Python DSA', accent: '#6366F1' },
                { val: LEETCODE_DATA.sqlSolved, label: 'SQL Queries', accent: '#10B981' },
                { val: `${LEETCODE_DATA.badges.length}`, label: 'Verified Badges', accent: '#9FCAFC' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.08 + idx * 0.06, duration: 0.45, ease: customEase }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A] p-4 sm:p-5 text-center shadow-2xs"
                >
                  <div
                    className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight"
                    style={{ color: stat.accent }}
                  >
                    {stat.val}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#A8A9A8] mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            2. 360° ROTATING HOLOGRAPHIC LEETCODE TROPHY PODIUM
            ============================================================ */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-amber-500" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#111110] dark:text-[#F2F4F6]">
                3D Verified Trophy Showcase
              </h2>
              <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                Auto-spins 360° on arrival
              </span>
            </div>

            <button
              type="button"
              onClick={handleSpinAll}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-bold bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-[#111110] transition-colors cursor-pointer shadow-xs"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Spin All 360°</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LEETCODE_DATA.badges.map((badge, bIdx) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + bIdx * 0.1, duration: 0.5, ease: customEase }}
                whileHover={{ y: -6 }}
                onClick={() => {
                  sound.playClick();
                  setSpinCount((c) => c + 1);
                }}
                className="relative rounded-3xl p-6 bg-gradient-to-b from-white via-white to-[#F9FAFB] dark:from-[#1A1A18] dark:via-[#161615] dark:to-[#121211] border border-[#E2E5E9] dark:border-[#2C2C2A] hover:border-amber-500/60 shadow-sm hover:shadow-[0_18px_40px_-14px_rgba(245,158,11,0.35)] transition-all flex flex-col items-center text-center cursor-pointer group overflow-hidden"
              >
                {/* Top Metallic Glow */}
                <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-amber-400/15 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity" />

                <span className="relative z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-4">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified LeetCode Badge
                </span>

                {/* 360° Rotating Badge Pedestal */}
                <div style={{ perspective: 1000 }} className="relative z-10 mb-5">
                  <motion.div
                    key={`${badge.name}-${spinCount}`}
                    initial={{ rotateY: 0, scale: 0.88 }}
                    animate={{ rotateY: 360, scale: [0.88, 1.08, 1] }}
                    transition={{
                      delay: spinCount === 0 ? 0.25 + bIdx * 0.2 : bIdx * 0.08,
                      duration: 1.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{
                      rotateY: 720,
                      transition: { duration: 1.1, ease: 'easeInOut' },
                    }}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-slate-950 p-3 border-2 border-amber-500/35 group-hover:border-amber-400 shadow-[0_12px_30px_rgba(245,158,11,0.28)] flex items-center justify-center"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <img
                      src={badge.image}
                      alt={badge.name}
                      className="w-full h-full object-contain filter drop-shadow-[0_0_16px_rgba(255,161,22,0.55)]"
                    />
                  </motion.div>
                  {/* Pedestal Shadow Ring */}
                  <div className="mx-auto mt-3 h-2 w-24 rounded-full bg-amber-500/25 blur-sm" />
                </div>

                <h3 className="relative z-10 text-base sm:text-lg font-extrabold text-[#111110] dark:text-[#F2F4F6] group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {badge.name}
                </h3>
                <p className="relative z-10 text-xs text-slate-600 dark:text-[#A8A9A8] leading-relaxed mt-1.5 max-w-xs">
                  {badge.desc}
                </p>
                <span className="relative z-10 mt-3 text-[10px] font-mono text-slate-400 group-hover:text-amber-500 transition-colors">
                  Hover or tap to spin 360° ↻
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============================================================
            3. LIVE INTERACTIVE ALGORITHM VISUALIZER
            ============================================================ */}
        <AlgoVisualizer />

        {/* ============================================================
            4. CODE VAULT IDE + PATTERN MASTERY
            ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Interactive Code Vault (VS Code Dark Chrome) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: customEase }}
            className="lg:col-span-7 rounded-3xl bg-[#0F1012] border border-[#2C2C2A] shadow-xl overflow-hidden flex flex-col"
          >
            {/* IDE Tab Bar */}
            <div className="bg-[#16171A] border-b border-[#2C2C2A] px-3 pt-2.5 flex items-center gap-1 overflow-x-auto no-scrollbar">
              {CODE_VAULT.map((item) => {
                const active = item.id === activeSnippet;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setActiveSnippet(item.id);
                    }}
                    className={`px-3 py-2 rounded-t-xl text-[11px] font-mono whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer border-t-2 ${
                      active
                        ? 'bg-[#0F1012] text-[#9FCAFC] border-[#9FCAFC] font-bold'
                        : 'text-[#8B929E] border-transparent hover:text-[#E5E7EB]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        item.lang === 'Python' ? 'bg-indigo-400' : 'bg-emerald-400'
                      }`}
                    />
                    {item.filename}
                  </button>
                );
              })}
            </div>

            {/* Code Metadata & Copy */}
            <div className="px-5 py-3 border-b border-[#22242A] flex flex-wrap items-center justify-between gap-2 bg-[#111215]">
              <div className="flex items-center gap-2 text-xs text-[#E5E7EB] font-semibold">
                <Terminal className="w-3.5 h-3.5 text-[#9FCAFC]" />
                <span>{snippet.title}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10.5px]">
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  {snippet.time}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {snippet.space}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(snippet)}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1E2025] hover:bg-[#9FCAFC]/20 text-[#9FCAFC] border border-[#2F323A] cursor-pointer transition-colors"
                >
                  {copiedId === snippet.id ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Code Body */}
            <AnimatePresence mode="wait">
              <motion.pre
                key={snippet.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex-1 p-5 font-mono text-[12px] sm:text-[13px] leading-relaxed text-[#E5E7EB] overflow-x-auto custom-scrollbar"
              >
                <code>
                  {snippet.code.split('\n').map((line, i) => (
                    <div key={i} className="flex">
                      <span className="w-8 shrink-0 text-[#4B5563] select-none text-right pr-4">
                        {i + 1}
                      </span>
                      <span className="whitespace-pre">{line}</span>
                    </div>
                  ))}
                </code>
              </motion.pre>
            </AnimatePresence>

            <div className="px-5 py-2.5 border-t border-[#22242A] bg-[#141518] flex items-center justify-between text-[11px] font-mono text-[#6B7280]">
              <span>Representative patterns from Leetcode-Solution</span>
              <a
                href={LEETCODE_DATA.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9FCAFC] hover:underline inline-flex items-center gap-1"
              >
                Browse full repo <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Tabbed Pattern Mastery Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08, duration: 0.55, ease: customEase }}
            className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-6 shadow-sm flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#9FCAFC]" />
                <h3 className="text-base font-extrabold text-[#111110] dark:text-[#F2F4F6]">
                  Pattern Mastery
                </h3>
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A]">
                {(
                  [
                    { id: 'python', label: 'Python DSA', icon: Code },
                    { id: 'sql', label: 'SQL 50', icon: Database },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = topicTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setTopicTab(t.id);
                      }}
                      className={`relative px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                        active
                          ? 'text-[#F2F4F6] dark:text-[#111110]'
                          : 'text-slate-500 dark:text-[#A8A9A8]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="codingTopicTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                        />
                      )}
                      <Icon className="w-3 h-3 relative z-10" />
                      <span className="relative z-10">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {topicTab === 'python' ? (
                <motion.div
                  key="python"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-3 flex-1"
                >
                  {LEETCODE_DATA.topicsPythonDSA.map((topic, idx) => (
                    <div
                      key={topic.name}
                      className="p-3.5 rounded-2xl bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs sm:text-sm font-bold text-[#111110] dark:text-[#F2F4F6]">
                          {topic.name}
                        </span>
                        <span className="text-[10.5px] font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                          {topic.count}
                        </span>
                      </div>
                      {/* Proportional Bar */}
                      <div className="h-1.5 w-full rounded-full bg-white dark:bg-[#2A2A28] overflow-hidden mb-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${TOPIC_BAR_PCT[idx] || 50}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: idx * 0.08, ease: customEase }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-[#9FCAFC]"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-[#A8A9A8] leading-snug">
                        {topic.desc}
                      </p>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="sql"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-3 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    {LEETCODE_DATA.topicsSQL.map((sqlTopic) => (
                      <div
                        key={sqlTopic.name}
                        className="p-3 rounded-2xl bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A]"
                      >
                        <span className="block text-xs font-bold text-[#111110] dark:text-[#F2F4F6] mb-0.5">
                          {sqlTopic.name}
                        </span>
                        <p className="text-[11px] text-slate-500 dark:text-[#A8A9A8] leading-snug">
                          {sqlTopic.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* SQL Keyword Chips */}
                  <div className="pt-3 border-t border-[#E2E5E9] dark:border-[#2C2C2A] flex flex-wrap gap-1.5">
                    {SQL_KEYWORDS.map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
