import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Lightbulb,
  Zap,
  Rocket,
  BookOpen,
  Layers,
  Terminal,
  MapPin,
  ArrowUpRight,
  Sparkles,
  CornerDownLeft,
  Award,
  Code2,
} from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATIONS, PROJECTS, LEETCODE_DATA } from '../data/portfolioData';
import { customEase } from '../utils/animations';
import { HolographicTilt } from './HolographicTilt';
import sound from '../utils/sound';

interface TermEntry {
  id: number;
  cmd: string;
  lines: { label?: string; text: string; tone?: 'accent' | 'ok' | 'muted' }[];
}

const QUICK_CMDS = ['whoami', 'education', 'stats', 'stack', 'philosophy', 'clear'] as const;

const COMMAND_OUTPUTS: Record<string, TermEntry['lines']> = {
  whoami: [
    { label: 'name', text: 'Omkar Narsale', tone: 'accent' },
    { label: 'role', text: 'Third-Year B.E. IT Student · Full-Stack & Data/AI Builder' },
    { label: 'location', text: 'Mumbai, Maharashtra, India' },
    { label: 'focus', text: 'Data Engineering · AI/ML · Computer Vision · MERN Stack', tone: 'ok' },
  ],
  education: [
    { label: 'B.E. IT', text: 'SAKEC Mumbai (2024 – Present) · 9.55 CGPA', tone: 'ok' },
    { label: 'MHT-CET', text: '92.77 Percentile (PCM Track) · Appeared for JEE Main', tone: 'accent' },
    { label: '12th HSC', text: 'Science Stream (PCM) · 83.83% (2024)' },
    { label: '10th SSC', text: 'Maharashtra State Board · 91.44% Distinction (2022)' },
  ],
  stats: [
    { label: 'leetcode', text: `${LEETCODE_DATA.totalSolved} solved (${LEETCODE_DATA.pythonDSAProblems} Python DSA · ${LEETCODE_DATA.sqlSolved} SQL)`, tone: 'ok' },
    { label: 'projects', text: `${PROJECTS.length} shipped engineering & analytics builds`, tone: 'accent' },
    { label: 'certs', text: `${CERTIFICATIONS.length} verified credentials (IITs, AWS, Cisco, Palo Alto, Red Hat, IBM)` },
    { label: 'internships', text: '3 AICTE virtual internships (Cisco AI, AWS Cloud, Palo Alto Cyber)' },
  ],
  stack: [
    { label: 'languages', text: 'Python · SQL · TypeScript · JavaScript · C / C++', tone: 'accent' },
    { label: 'data & ai', text: 'Pandas · NumPy · Power BI · MediaPipe · scikit-learn · LLMs' },
    { label: 'web & db', text: 'React 19 · FastAPI · Node.js · PostgreSQL · MySQL · MongoDB' },
    { label: 'cloud', text: 'AWS (EC2, S3, IAM, VPC) · Supabase · Vercel · Git', tone: 'ok' },
  ],
  philosophy: [
    { text: '"Great software isn\'t just writing code — it\'s understanding data integrity, anticipating edge cases, and delivering an intuitive experience."', tone: 'accent' },
    { label: 'approach', text: 'Ship real systems · Keep interfaces clean · Measure impact', tone: 'ok' },
  ],
  help: [
    { text: 'Available commands: whoami, education, stats, stack, philosophy, clear', tone: 'muted' },
  ],
};

const PILLAR_ICONS = [Lightbulb, Terminal, Zap, Rocket, BookOpen, Layers];

export const About: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number>(0);
  const [termInput, setTermInput] = useState('');
  const [history, setHistory] = useState<TermEntry[]>([
    { id: 1, cmd: 'whoami', lines: COMMAND_OUTPUTS.whoami },
    { id: 2, cmd: 'education', lines: COMMAND_OUTPUTS.education },
  ]);
  const termEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [history]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    sound.playClick();

    if (cmd === 'clear') {
      setHistory([]);
      setTermInput('');
      return;
    }

    const lines = COMMAND_OUTPUTS[cmd] || [
      { text: `command not found: "${cmd}" — try: whoami, education, stats, stack, philosophy, clear`, tone: 'muted' as const },
    ];

    sound.playTerminalBeep();
    setHistory((prev) => [...prev.slice(-4), { id: Date.now(), cmd, lines }]);
    setTermInput('');
  };

  return (
    <section
      id="about"
      className="py-16 sm:py-20 relative overflow-hidden bg-[#F2F4F6] dark:bg-[#111110] border-t border-[#E2E5E9] dark:border-[#2C2C2A]"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute top-0 right-1/4 w-[620px] h-[300px] rounded-full bg-[#9FCAFC]/10 dark:bg-[#9FCAFC]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: customEase }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider text-[#111110] dark:text-[#9FCAFC] bg-[#9FCAFC]/20 border border-[#9FCAFC]/30 mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Engineering Dossier · About Me</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111110] dark:text-[#F2F4F6]">
              Builder Mindset. Data-First Craft.
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/experience"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] transition-colors"
            >
              <span>Journey Roadmap</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] hover:bg-[#9FCAFC] hover:text-[#111110] transition-colors"
            >
              <span>Printable Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* BENTO ROW 1: Story + Holographic Profile Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
          {/* Narrative Bento Tile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: customEase }}
            className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Open for Summer 2026 Internships &amp; Collaborations</span>
              </div>

              <p className="text-base sm:text-lg font-medium text-[#111110] dark:text-[#F2F4F6] leading-relaxed">
                Hey, I&apos;m <span className="text-[#2563EB] dark:text-[#9FCAFC] font-extrabold">Omkar Narsale</span> — a Third-Year IT engineer at{' '}
                <strong className="font-bold">SAKEC Mumbai (9.55 CGPA)</strong> who loves turning messy data and bold ideas into fast, intelligent products.
              </p>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A8A9A8] leading-relaxed">
                Starting from Python algorithms and SQL queries after HSC Science (PCM) &amp; MHT-CET (92.77 %ile), I&apos;ve expanded into end-to-end systems spanning automated ETL pipelines, Groq LLaMA network agents, real-time 468-point face-mesh computer vision, and full-stack MERN applications.
              </p>
            </div>

            {/* 4 Compact Domain Highlight Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { label: 'Data & BI', detail: 'Python Watchdog · MySQL ETL · Power BI', color: '#3B82F6' },
                { label: 'AI & Agents', detail: 'Groq LLaMA 3.3 · TinyLlama · RAG Flows', color: '#8B5CF6' },
                { label: 'Computer Vision', detail: 'MediaPipe 468-pt · Head Pose · XR', color: '#06B6D4' },
                { label: 'Full-Stack Web', detail: 'React 19 · TypeScript · FastAPI · MERN', color: '#10B981' },
              ].map((d) => (
                <div
                  key={d.label}
                  className="rounded-2xl px-3.5 py-2.5 bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A] flex items-center gap-3"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: d.color }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#111110] dark:text-[#F2F4F6]">
                      {d.label}
                    </div>
                    <div className="text-[10.5px] font-mono text-slate-500 dark:text-[#A8A9A8] truncate">
                      {d.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Holographic Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.08, duration: 0.6, ease: customEase }}
            className="lg:col-span-5"
          >
            <HolographicTilt className="h-full rounded-3xl">
              <div className="h-full rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-6 shadow-md flex flex-col justify-between gap-5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#9FCAFC] shadow-sm shrink-0 bg-[#111110]">
                    <img
                      src="/assets/omkar-profile.jpeg"
                      alt="Omkar Narsale"
                      className="w-full h-full object-cover object-[center_top]"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#111110] dark:text-[#F2F4F6] truncate">
                      Omkar Narsale
                    </h2>
                    <div className="text-xs font-mono text-[#2563EB] dark:text-[#9FCAFC] font-semibold">
                      B.E. IT · SAKEC Mumbai
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-[#A8A9A8] mt-0.5">
                      <MapPin className="w-3 h-3" />
                      <span>Mumbai, Maharashtra, India</span>
                    </div>
                  </div>
                </div>

                {/* Live Snapshot KPI Grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { k: 'SAKEC CGPA', v: '9.55', c: '#10B981' },
                    { k: 'MHT-CET', v: '92.77 %ile', c: '#F97316' },
                    { k: 'LeetCode', v: LEETCODE_DATA.totalSolved, c: '#F59E0B' },
                    { k: 'Verified Certs', v: `${CERTIFICATIONS.length}`, c: '#3B82F6' },
                  ].map((s) => (
                    <div
                      key={s.k}
                      className="rounded-2xl bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A] px-3.5 py-2.5"
                    >
                      <div
                        className="text-lg font-extrabold font-mono leading-tight"
                        style={{ color: s.c }}
                      >
                        {s.v}
                      </div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-[#A8A9A8]">
                        {s.k}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Badges Strip */}
                <div className="pt-3 border-t border-[#E2E5E9] dark:border-[#2C2C2A] flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    {[
                      { img: '/assets/leetcode-100days.png', label: '100d' },
                      { img: '/assets/leetcode-50days.png', label: '50d' },
                      { img: '/assets/leetcode-sql50.png', label: 'SQL50' },
                    ].map((b) => (
                      <div
                        key={b.label}
                        className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[10px] font-mono font-semibold text-[#111110] dark:text-[#F2F4F6]"
                      >
                        <img src={b.img} alt={b.label} className="w-3.5 h-3.5 object-contain" />
                        <span>{b.label}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/coding"
                    onClick={() => sound.playClick()}
                    className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#2563EB] dark:text-[#9FCAFC] hover:underline"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>DSA Page</span>
                  </Link>
                </div>
              </div>
            </HolographicTilt>
          </motion.div>
        </div>

        {/* BENTO ROW 2: Interactive Live CLI Terminal + Interactive Pillars Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Interactive Developer Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: customEase }}
            className="lg:col-span-7 rounded-3xl bg-[#0F1012] border border-[#2C2C2A] overflow-hidden shadow-xl flex flex-col min-h-[300px]"
          >
            {/* Window Chrome */}
            <div className="px-4 py-3 bg-[#17181B] border-b border-[#2C2C2A] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                <span className="ml-2 text-[11px] font-mono text-[#A8A9A8] flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#9FCAFC]" />
                  omkar@portfolio:~
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#6B7280] hidden sm:inline">
                interactive shell
              </span>
            </div>

            {/* Output Log */}
            <div className="flex-1 p-4 font-mono text-xs space-y-3 overflow-y-auto max-h-[210px] custom-scrollbar text-[#E5E7EB]">
              {history.length === 0 && (
                <div className="text-[#6B7280] italic">
                  Terminal cleared. Click a command below or type &ldquo;help&rdquo;.
                </div>
              )}
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">➜</span>
                    <span className="text-[#9FCAFC]">~</span>
                    <span className="text-white font-semibold">{entry.cmd}</span>
                  </div>
                  <div className="pl-5 space-y-0.5 text-[11.5px]">
                    {entry.lines.map((line, i) => (
                      <div key={i} className="flex gap-2">
                        {line.label && (
                          <span className="text-[#6B7280] w-24 shrink-0">{line.label}:</span>
                        )}
                        <span
                          className={
                            line.tone === 'accent'
                              ? 'text-[#9FCAFC]'
                              : line.tone === 'ok'
                              ? 'text-emerald-400'
                              : line.tone === 'muted'
                              ? 'text-[#9CA3AF]'
                              : 'text-[#E5E7EB]'
                          }
                        >
                          {line.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div ref={termEndRef} />
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2 border-t border-[#222326] flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-[#141518]">
              {QUICK_CMDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runCommand(c)}
                  className="px-2.5 py-1 rounded-full text-[10.5px] font-mono bg-[#1E1F24] hover:bg-[#9FCAFC]/20 text-[#9FCAFC] border border-[#2F3138] hover:border-[#9FCAFC]/50 transition-colors cursor-pointer shrink-0"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(termInput);
              }}
              className="px-4 py-2.5 border-t border-[#2C2C2A] bg-[#0B0C0E] flex items-center gap-2 font-mono text-xs"
            >
              <span className="text-emerald-400">$</span>
              <input
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder="Type a command (whoami, stack, stats, education)..."
                className="flex-1 bg-transparent text-white placeholder-[#6B7280] focus:outline-none text-xs"
              />
              <button
                type="submit"
                className="p-1.5 rounded-lg text-[#9FCAFC] hover:bg-[#9FCAFC]/15 transition-colors cursor-pointer"
                aria-label="Run command"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>

          {/* Compact Interactive 6 Core Pillars Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08, duration: 0.55, ease: customEase }}
            className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-6 shadow-sm flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#9FCAFC]" />
                  <h3 className="text-sm sm:text-base font-extrabold text-[#111110] dark:text-[#F2F4F6]">
                    Engineering Pillars
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-slate-500 dark:text-[#A8A9A8]">
                  Tap to inspect
                </span>
              </div>

              {/* 2x3 Compact Pillar Selector Pills */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {PERSONAL_INFO.corePillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx] || Award;
                  const isActive = idx === activePillar;
                  return (
                    <button
                      key={pillar.title}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setActivePillar(idx);
                      }}
                      onMouseEnter={() => sound.playHover()}
                      className={`text-left px-3 py-2.5 rounded-2xl border transition-all flex items-center gap-2.5 cursor-pointer ${
                        isActive
                          ? 'bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] border-transparent shadow-sm'
                          : 'bg-[#F2F4F6] dark:bg-[#1E1E1C] text-[#111110] dark:text-[#F2F4F6] border-[#E2E5E9] dark:border-[#2C2C2A] hover:border-[#9FCAFC]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#9FCAFC] dark:text-[#2563EB]' : 'text-[#9FCAFC]'
                        }`}
                      />
                      <span className="text-[11px] font-bold leading-tight truncate">
                        {pillar.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Pillar Description Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl p-4 bg-[#9FCAFC]/12 dark:bg-[#9FCAFC]/10 border border-[#9FCAFC]/30"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] dark:text-[#9FCAFC] font-bold mb-1">
                  0{activePillar + 1} · {PERSONAL_INFO.corePillars[activePillar].title}
                </div>
                <p className="text-xs sm:text-sm text-[#111110] dark:text-[#E5E7EB] leading-relaxed">
                  {PERSONAL_INFO.corePillars[activePillar].desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
