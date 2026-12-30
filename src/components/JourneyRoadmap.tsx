import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Atom,
  Target,
  Building2,
  ShieldCheck,
  Cloud,
  Trophy,
  Rocket,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Copy,
  Check,
  LayoutList,
  Route,
  Sparkles,
} from 'lucide-react';
import { customEase } from '../utils/animations';
import sound from '../utils/sound';

export interface RoadmapMilestone {
  id: string;
  step: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  organization: string;
  period: string;
  badge: string;
  category: 'Education' | 'Entrance Exam' | 'Degree & Leadership' | 'Internship' | 'Hackathon';
  location?: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  highlights: string[];
  tags: string[];
  credentialId?: string;
  /** Pin X coordinate in the 1280x960 desktop SVG viewBox */
  x: number;
  /** Pin Y coordinate (road centerline) in the 1280x960 desktop SVG viewBox */
  y: number;
  /** Label width override in SVG units */
  labelWidth?: number;
}

const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'ssc-10th',
    step: '01',
    shortTitle: '10th SSC Board',
    fullTitle: 'Secondary School Certificate (SSC — 10th Standard)',
    subtitle: 'Distinction (>90%) · Strong math & logic foundation',
    organization: 'Maharashtra State Board',
    period: '2022',
    badge: '91.44%',
    category: 'Education',
    location: 'Navi Mumbai, Maharashtra',
    color: '#3B82F6',
    icon: GraduationCap,
    summary:
      'Graduated with Distinction in the Maharashtra State Board SSC examination, establishing a disciplined problem-solving foundation.',
    highlights: [
      'Secured 91.44% overall score (Distinction >90%).',
      'Strong early foundation in Mathematics, Science, and analytical reasoning.',
      'Built consistent study and problem-solving habits that carried forward into engineering.',
    ],
    tags: ['Mathematics', 'Science', 'Distinction', 'Foundation'],
    x: 80,
    y: 250,
  },
  {
    id: 'hsc-12th',
    step: '02',
    shortTitle: '12th HSC Science',
    fullTitle: 'Higher Secondary Certificate (HSC — 12th Science)',
    subtitle: 'Physics, Chemistry & Mathematics (PCM Stream)',
    organization: 'Maharashtra State Board',
    period: '2024',
    badge: '83.83%',
    category: 'Education',
    location: 'Navi Mumbai, Maharashtra',
    color: '#F59E0B',
    icon: Atom,
    summary:
      'Completed Higher Secondary Education in the Science (PCM) stream, building strong quantitative rigor in calculus, physics, and analytical logic.',
    highlights: [
      'Completed HSC in Science Stream (Physics, Chemistry, Mathematics) with 83.83%.',
      'Deepened quantitative foundations in calculus, probability, and analytical physics.',
      'Sparked focused interest in computational logic and software engineering.',
    ],
    tags: ['Science (PCM)', 'Physics', 'Chemistry', 'Mathematics'],
    x: 430,
    y: 250,
  },
  {
    id: 'cet-jee',
    step: '03',
    shortTitle: 'MHT-CET & JEE Main',
    fullTitle: 'Engineering Entrance Exams — MHT-CET & JEE Main',
    subtitle: '92.77 %ile in MHT-CET · Appeared for JEE Main',
    organization: 'State CET Cell & NTA',
    period: '2024',
    badge: '92.77 %ile',
    category: 'Entrance Exam',
    location: 'Maharashtra, India',
    color: '#F97316',
    icon: Target,
    summary:
      'Prepared rigorously on the Science engineering track, scoring 92.77 Percentile in MHT-CET and appearing for JEE Main to earn admission into B.E. Information Technology.',
    highlights: [
      'Achieved 92.77 Percentile in MHT-CET (PCM Engineering Group).',
      'Appeared for JEE Main national-level engineering entrance examination.',
      'Secured merit-based admission into B.E. Information Technology at SAKEC, Mumbai.',
    ],
    tags: ['MHT-CET 92.77%ile', 'JEE Main', 'PCM Track', 'Competitive Exams'],
    x: 780,
    y: 250,
  },
  {
    id: 'sakec-be-it',
    step: '04',
    shortTitle: 'B.E. IT · SAKEC',
    fullTitle: 'B.E. Information Technology & NSS Volunteer',
    subtitle: 'Third Year IT · 9.55 CGPA · Community Outreach',
    organization: 'Shah and Anchor Kutchhi Engineering College',
    period: '2024 – Present',
    badge: '9.55 CGPA',
    category: 'Degree & Leadership',
    location: 'Chembur, Mumbai',
    color: '#10B981',
    icon: Building2,
    summary:
      'Pursuing Bachelor of Engineering in Information Technology with an outstanding 9.55 CGPA while actively volunteering with the National Service Scheme (NSS).',
    highlights: [
      'Maintaining an outstanding 9.55 CGPA across Information Technology coursework.',
      'Specializing in Data Analytics, DBMS, AI/ML, and Computer Networks.',
      'Active NSS Volunteer organizing outreach drives, blood donation camps, and digital literacy workshops.',
    ],
    tags: ['Information Technology', '9.55 CGPA', 'AI/ML & Data', 'NSS Leadership'],
    x: 855,
    y: 575,
  },
  {
    id: 'palo-alto-intern',
    step: '05',
    shortTitle: 'Palo Alto Intern',
    fullTitle: 'Cybersecurity Virtual Internship',
    subtitle: 'Cybersecurity Analyst · SOC, NAC & Threat Ops',
    organization: 'AICTE · EduSkills · Palo Alto Networks',
    period: 'Apr – Jun 2025',
    badge: 'Grade E',
    category: 'Internship',
    location: 'Virtual Internship',
    color: '#EF4444',
    icon: ShieldCheck,
    summary:
      '10-week specialized internship covering enterprise cybersecurity operations, threat vectors, firewall rules, and Security Operations Center (SOC) workflows.',
    highlights: [
      'Awarded Grade E (Excellent: 80–89) on completion through AICTE & EduSkills.',
      'Analyzed threat mitigation tactics, packet inspection, and network access control (NAC).',
      'Explored cloud perimeter security, firewall policies, and SQLi/XSS mitigation.',
    ],
    tags: ['Cybersecurity', 'SOC Ops', 'Network Security', 'Palo Alto'],
    credentialId: 'bc8fc5aac2760456fad3895c98517e59',
    x: 525,
    y: 575,
  },
  {
    id: 'aws-cloud-intern',
    step: '06',
    shortTitle: 'AWS Cloud Intern',
    fullTitle: 'AWS Cloud Virtual Internship',
    subtitle: 'Cloud Engineering · EC2, S3, IAM & VPC',
    organization: 'AICTE · EduSkills · AWS Academy',
    period: 'Jul – Sep 2025',
    badge: 'Grade E',
    category: 'Internship',
    location: 'Virtual Internship',
    color: '#8B5CF6',
    icon: Cloud,
    summary:
      'Completed an intensive 10-week hands-on cloud engineering internship deploying scalable, fault-tolerant architectures on Amazon Web Services.',
    highlights: [
      'Awarded Grade E (Excellent: 80–89) via National Internship Portal.',
      'Deployed AWS EC2 compute instances, S3 buckets, and VPC networking topologies.',
      'Implemented least-privilege access using AWS IAM following the Well-Architected Framework.',
    ],
    tags: ['AWS Cloud', 'EC2 & S3', 'IAM', 'VPC Architecture'],
    credentialId: '8e650fa144ee80cf41fa82e53e70d858e',
    x: 195,
    y: 575,
  },
  {
    id: 'vega-hackathon',
    step: '07',
    shortTitle: 'VEGA Hackathon',
    fullTitle: 'VEGA Hackathon 2026',
    subtitle: '12-Hr National Buildathon · Rapid Full-Stack',
    organization: 'SIH-Inspired Hackathon Track',
    period: '2026',
    badge: 'Builder',
    category: 'Hackathon',
    location: 'Mumbai, India',
    color: '#06B6D4',
    icon: Trophy,
    summary:
      'Competed in an intensive 12-hour buildathon with a ₹50,000 prize pool, collaborating in a fast-paced sprint to turn real-world problem statements into working software.',
    highlights: [
      'Prototyped a full-stack solution end-to-end under strict 12-hour sprint deadlines.',
      'Designed backend data schemas and wired responsive frontend dashboards.',
      'Collaborated rapidly using Git version control and clean modular APIs.',
    ],
    tags: ['Rapid Prototyping', 'Full-Stack', 'Team Sprint', 'Git'],
    x: 295,
    y: 900,
  },
  {
    id: 'cisco-ai-intern',
    step: '08',
    shortTitle: 'Cisco AI Intern',
    fullTitle: 'Cisco AICTE Virtual Internship — AI',
    subtitle: 'AI & Network Automation · Official Recognition',
    organization: 'Cisco Networking Academy · AICTE',
    period: 'Jun – Aug 2026',
    badge: 'Distinction',
    category: 'Internship',
    location: 'Virtual Internship',
    color: '#38BDF8',
    icon: Rocket,
    summary:
      'Selected for the competitive Cisco AICTE Virtual Internship focused on Artificial Intelligence, automated network troubleshooting, and enterprise network operations.',
    highlights: [
      'Engineered automated network troubleshooting reasoning with deterministic checks & LLMs.',
      'Studied enterprise routing protocols (OSPF/BGP) and Cisco Packet Tracer simulations.',
      'Earned Cisco official partner recognition credential through SAKEC Mumbai.',
    ],
    tags: ['Artificial Intelligence', 'Cisco Packet Tracer', 'Network Automation', 'LLMs'],
    credentialId: 'STU679b8dca09b921738247626',
    x: 685,
    y: 900,
  },
];

// Graceful 3-track serpentine road inside 1280x1020 viewBox
const ROAD_PATH =
  'M 16 250 L 1040 250 C 1225 250, 1225 575, 1040 575 L 185 575 C 32 575, 32 900, 185 900 L 1060 900';

interface JourneyRoadmapProps {
  viewMode: 'roadmap' | 'cards';
  onViewModeChange: (mode: 'roadmap' | 'cards') => void;
}

export const JourneyRoadmap: React.FC<JourneyRoadmapProps> = ({ viewMode, onViewModeChange }) => {
  const [selectedId, setSelectedId] = useState<string>(ROADMAP_MILESTONES[ROADMAP_MILESTONES.length - 1].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const roadContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: roadContainerRef,
    offset: ['start 85%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  const selectedIndex = ROADMAP_MILESTONES.findIndex((m) => m.id === selectedId);
  const selected = ROADMAP_MILESTONES[selectedIndex] || ROADMAP_MILESTONES[0];

  const handleSelect = (id: string) => {
    sound.playClick();
    setSelectedId(id);
  };

  const handleStepNav = (delta: number) => {
    const nextIdx = (selectedIndex + delta + ROADMAP_MILESTONES.length) % ROADMAP_MILESTONES.length;
    handleSelect(ROADMAP_MILESTONES[nextIdx].id);
  };

  const copyCredential = (credId: string) => {
    navigator.clipboard.writeText(credId);
    sound.playSuccess();
    setCopiedId(credId);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section
      id="journey-roadmap"
      className={`pt-20 sm:pt-24 ${
        viewMode === 'cards' ? 'pb-8' : 'pb-20 sm:pb-24'
      } relative overflow-hidden bg-[#F2F4F6] dark:bg-[#111110]`}
    >
      {/* Subtle Background Ambient Accent */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#9FCAFC]/10 dark:bg-[#9FCAFC]/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: customEase }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider text-[#111110] dark:text-[#9FCAFC] bg-[#9FCAFC]/20 border border-[#9FCAFC]/30 mb-3">
            <Route className="w-3.5 h-3.5" />
            <span>Journey Roadmap · 2022 → 2026</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111110] dark:text-[#F2F4F6]">
            From 10th Board to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] via-[#9FCAFC] to-[#10B981]">
              Tech Internships
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#A8A9A8] max-w-2xl mx-auto">
            An interactive roadmap tracing my academic journey through <strong className="text-[#111110] dark:text-[#F2F4F6]">HSC Science, MHT-CET &amp; JEE Main</strong> into B.E. Information Technology at SAKEC, hackathons, and verified industry internships.
          </p>

          {/* View Mode Toggle Pill */}
          <div className="mt-6 inline-flex items-center p-1 rounded-full bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] shadow-xs">
            <button
              onClick={() => {
                sound.playClick();
                onViewModeChange('roadmap');
              }}
              className={`relative px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'roadmap'
                  ? 'text-[#F2F4F6] dark:text-[#111110]'
                  : 'text-slate-600 dark:text-[#A8A9A8] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
              }`}
            >
              {viewMode === 'roadmap' && (
                <motion.span
                  layoutId="expViewModePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                />
              )}
              <Route className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Roadmap View</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onViewModeChange('cards');
              }}
              className={`relative px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'cards'
                  ? 'text-[#F2F4F6] dark:text-[#111110]'
                  : 'text-slate-600 dark:text-[#A8A9A8] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
              }`}
            >
              {viewMode === 'cards' && (
                <motion.span
                  layoutId="expViewModePill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                />
              )}
              <LayoutList className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Detailed Cards</span>
            </button>
          </div>
        </motion.div>

        {/* Key Academic & Career Milestones Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55, ease: customEase }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10 max-w-5xl mx-auto"
        >
          {[
            { label: '10th SSC (2022)', value: '91.44%', accent: '#3B82F6' },
            { label: '12th Science (2024)', value: '83.83%', accent: '#F59E0B' },
            { label: 'MHT-CET (2024)', value: '92.77 %ile', accent: '#F97316' },
            { label: 'SAKEC B.E. IT', value: '9.55 CGPA', accent: '#10B981' },
            { label: 'Internships', value: '3 Verified', accent: '#38BDF8' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] px-4 py-3 text-center shadow-xs hover:border-[#9FCAFC]/60 transition-colors"
            >
              <div
                className="text-lg sm:text-xl font-extrabold font-mono tracking-tight"
                style={{ color: stat.accent }}
              >
                {stat.value}
              </div>
              <div className="text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8] mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* WINDING ROADMAP CANVAS */}
        {viewMode === 'roadmap' && (
          <div ref={roadContainerRef}>
            {/* Interactive Hint */}
            <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8] mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#9FCAFC]" />
              <span>Scroll to draw the road · Click any flag pin to inspect milestone details</span>
            </div>

            {/* DESKTOP: Winding S-Curve Asphalt Road with Animated Flags */}
            <div className="hidden lg:block relative rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-4 sm:p-6 shadow-sm overflow-hidden">
              {/* Subtle Blueprint Grid Background */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                  backgroundSize: '44px 44px',
                }}
              />

              {/* Aspect-Locked SVG + Sharp HTML Overlay */}
              <div className="relative w-full" style={{ aspectRatio: '1280 / 1020' }}>
                <svg
                  viewBox="0 0 1280 1020"
                  className="w-full h-full overflow-visible"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Education and Experience Roadmap"
                >
                  <defs>
                    <linearGradient id="roadGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="35%" stopColor="#F59E0B" />
                      <stop offset="65%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#9FCAFC" />
                    </linearGradient>
                    <filter id="roadShadow" x="-10%" y="-10%" width="120%" height="120%">
                      <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000000" floodOpacity="0.28" />
                    </filter>
                  </defs>

                  {/* Soft Ground Shadow */}
                  <path
                    d={ROAD_PATH}
                    stroke="#000000"
                    strokeOpacity="0.14"
                    strokeWidth="70"
                    strokeLinecap="round"
                    transform="translate(0, 10)"
                  />

                  {/* Outer Road Curb / Shoulder */}
                  <path
                    d={ROAD_PATH}
                    stroke="#3A3A38"
                    strokeWidth="66"
                    strokeLinecap="butt"
                  />

                  {/* Main Dark Asphalt Surface */}
                  <path
                    d={ROAD_PATH}
                    stroke="#1D1E20"
                    strokeWidth="58"
                    strokeLinecap="butt"
                  />

                  {/* Animated Glowing Scroll-Progress Edge */}
                  <motion.path
                    d={ROAD_PATH}
                    stroke="url(#roadGlowGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    opacity="0.7"
                    style={{ pathLength: smoothProgress }}
                  />

                  {/* Subtle Base Dashed Centerline */}
                  <path
                    d={ROAD_PATH}
                    stroke="#FFFFFF"
                    strokeOpacity="0.18"
                    strokeWidth="3.5"
                    strokeDasharray="16 14"
                    strokeLinecap="round"
                  />

                  {/* Animated White Dashed Centerline Drawing on Scroll */}
                  <motion.path
                    d={ROAD_PATH}
                    stroke="#F8FAFC"
                    strokeOpacity="0.92"
                    strokeWidth="3.5"
                    strokeDasharray="16 14"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                  />

                  {/* Directional Flow Arrows Along Road Bends */}
                  <g opacity="0.55" fill="#9FCAFC">
                    {/* Rightward on row 1 */}
                    <polygon points="315,243 329,250 315,257" />
                    <polygon points="665,243 679,250 665,257" />
                    <polygon points="995,243 1009,250 995,257" />
                    {/* Leftward on row 2 */}
                    <polygon points="735,568 721,575 735,582" />
                    <polygon points="415,568 401,575 415,582" />
                    {/* Rightward on row 3 */}
                    <polygon points="565,893 579,900 565,907" />
                    <polygon points="935,893 949,900 935,907" />
                  </g>

                  {/* Bold Road Arrowhead at End (Next Chapter) */}
                  <motion.g
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6, ease: customEase }}
                    filter="url(#roadShadow)"
                  >
                    <polygon
                      points="1052,845 1192,900 1052,955"
                      fill="#1D1E20"
                      stroke="#3A3A38"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    <polygon
                      points="1064,862 1160,900 1064,938"
                      fill="none"
                      stroke="#9FCAFC"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </motion.g>

                  {/* Subtle "START" & "NEXT" Labels */}
                  <text
                    x="22"
                    y="306"
                    fill="#9FCAFC"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="0.14em"
                  >
                    START · 2022
                  </text>
                  <text
                    x="1048"
                    y="980"
                    fill="#9FCAFC"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    letterSpacing="0.14em"
                  >
                    WHAT&apos;S NEXT →
                  </text>

                  {/* Flagpoles & Anchor Rings (rendered in SVG for pixel-exact alignment) */}
                  {ROADMAP_MILESTONES.map((m, idx) => {
                    const isSelected = m.id === selectedId;
                    return (
                      <g key={`pole-${m.id}`}>
                        {/* Metallic Anchor Dot on Road */}
                        <circle
                          cx={m.x}
                          cy={m.y}
                          r={isSelected ? 11 : 8}
                          fill={m.color}
                          fillOpacity={isSelected ? 0.28 : 0.16}
                        />
                        <circle
                          cx={m.x}
                          cy={m.y}
                          r={isSelected ? 6 : 4.5}
                          fill={m.color}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />

                        {/* Flagpole Stem */}
                        <motion.line
                          x1={m.x}
                          y1={m.y}
                          x2={m.x}
                          y2={m.y - 190}
                          stroke={isSelected ? m.color : '#A8A9A8'}
                          strokeWidth={isSelected ? 3.2 : 2.5}
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          whileInView={{ pathLength: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ delay: idx * 0.09, duration: 0.45, ease: customEase }}
                        />
                        {/* Pole Finial Cap */}
                        <circle
                          cx={m.x}
                          cy={m.y - 192}
                          r="3.5"
                          fill={isSelected ? m.color : '#D4D4D8'}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Crisp Interactive HTML Flags + Text Callouts Positioned Right Beside Each Pole */}
                {ROADMAP_MILESTONES.map((m, idx) => {
                  const Icon = m.icon;
                  const isSelected = m.id === selectedId;
                  const leftPct = (m.x / 1280) * 100;
                  const topPct = ((m.y - 190) / 1020) * 100;

                  return (
                    <motion.button
                      key={m.id}
                      type="button"
                      onClick={() => handleSelect(m.id)}
                      onMouseEnter={() => sound.playHover()}
                      initial={{ opacity: 0, y: 14, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ delay: idx * 0.09 + 0.15, duration: 0.5, ease: customEase }}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        width: '21.2%',
                      }}
                      className="absolute text-left flex items-start gap-2 group focus:outline-none cursor-pointer"
                    >
                      {/* Waving Flag Pennant */}
                      <div className="relative shrink-0 mt-0.5 ml-[2px]">
                        <svg
                          viewBox="0 0 64 46"
                          className="w-[46px] h-[34px] drop-shadow-md transition-transform duration-300 group-hover:scale-110"
                          fill="none"
                        >
                          <path
                            d="M 2 5 C 16 -2, 30 12, 46 6 C 52 4, 58 3, 62 5 L 62 39 C 56 36, 48 39, 40 41 C 26 44, 14 34, 2 40 Z"
                            fill={m.color}
                            fillOpacity={isSelected ? 1 : 0.92}
                            stroke={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.3)'}
                            strokeWidth={isSelected ? '2.4' : '1.2'}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center pr-1 pb-0.5">
                          <Icon className="w-[17px] h-[17px] text-white drop-shadow-xs" />
                        </div>
                      </div>

                      {/* Text Callout */}
                      <div
                        className={`flex-1 min-w-0 rounded-xl px-2.5 py-1.5 border transition-all duration-200 backdrop-blur-sm ${
                          isSelected
                            ? 'bg-white/95 dark:bg-[#222220]/95 shadow-lg'
                            : 'bg-white/80 dark:bg-[#191918]/80 border-[#E2E5E9]/80 dark:border-[#2C2C2A]/90 group-hover:bg-white dark:group-hover:bg-[#1E1E1C]'
                        }`}
                        style={{
                          borderColor: isSelected ? m.color : undefined,
                          boxShadow: isSelected ? `0 8px 24px -8px ${m.color}66` : undefined,
                        }}
                      >
                        <div className="flex items-center justify-between gap-1.5 mb-0.5">
                          <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500 dark:text-[#A8A9A8] truncate">
                            {m.step} · {m.period}
                          </span>
                          <span
                            className="text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded-full shrink-0 text-white"
                            style={{ backgroundColor: m.color }}
                          >
                            {m.badge}
                          </span>
                        </div>
                        <div className="text-[12.5px] xl:text-[13.5px] font-extrabold text-[#111110] dark:text-[#F2F4F6] leading-tight truncate">
                          {m.shortTitle}
                        </div>
                        <div className="text-[10.5px] xl:text-[11px] text-slate-600 dark:text-[#A8A9A8] leading-snug mt-0.5 line-clamp-2">
                          {m.subtitle}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* MOBILE & TABLET: Vertical Animated Road Spine */}
            <div className="lg:hidden relative pl-11 sm:pl-14 space-y-5">
              {/* Asphalt vertical road strip */}
              <div className="absolute left-4 sm:left-5 top-2 bottom-2 w-5 sm:w-6 rounded-full bg-[#1D1E20] border border-[#3A3A38] overflow-hidden">
                {/* Base dashed line */}
                <div
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] opacity-25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to bottom, #FFFFFF 0px, #FFFFFF 10px, transparent 10px, transparent 20px)',
                  }}
                />
                {/* Scroll-driven animated progress line */}
                <motion.div
                  className="w-[3px] mx-auto rounded-full bg-gradient-to-b from-[#3B82F6] via-[#10B981] to-[#9FCAFC] origin-top"
                  style={{ height: '100%', scaleY: smoothProgress }}
                />
              </div>

              {ROADMAP_MILESTONES.map((m, idx) => {
                const Icon = m.icon;
                const isSelected = m.id === selectedId;
                return (
                  <motion.button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelect(m.id)}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.05, duration: 0.45, ease: customEase }}
                    className="relative w-full text-left cursor-pointer focus:outline-none"
                  >
                    {/* Flag Icon Pin on the Spine */}
                    <div
                      className="absolute -left-[38px] sm:-left-[45px] top-4 w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shadow-md border-2 border-white dark:border-[#111110] transition-transform"
                      style={{
                        backgroundColor: m.color,
                        transform: isSelected ? 'scale(1.12)' : 'scale(1)',
                      }}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </div>

                    <div
                      className="rounded-2xl p-4 bg-white dark:bg-[#191918] border transition-all shadow-xs"
                      style={{
                        borderColor: isSelected ? m.color : undefined,
                        boxShadow: isSelected ? `0 8px 24px -10px ${m.color}66` : undefined,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10.5px] font-mono font-bold text-slate-500 dark:text-[#A8A9A8]">
                          {m.step} · {m.period}
                        </span>
                        <span
                          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ backgroundColor: m.color }}
                        >
                          {m.badge}
                        </span>
                      </div>
                      <div className="text-sm sm:text-base font-bold text-[#111110] dark:text-[#F2F4F6]">
                        {m.fullTitle}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-[#A8A9A8] mt-1">
                        {m.organization} · {m.subtitle}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* ACTIVE MILESTONE DETAIL INSPECTOR PANEL */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: customEase }}
                className="mt-8 rounded-3xl bg-white dark:bg-[#191918] border border-[#E2E5E9] dark:border-[#2C2C2A] p-6 sm:p-8 shadow-md relative overflow-hidden"
                style={{ borderTopWidth: '3px', borderTopColor: selected.color }}
              >
                {/* Soft Accent Glow */}
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-15"
                  style={{ backgroundColor: selected.color }}
                />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-start gap-6 justify-between">
                  <div className="flex-1 min-w-0">
                    {/* Meta Pills */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className="px-3 py-1 rounded-full text-[11px] font-mono font-bold text-white"
                        style={{ backgroundColor: selected.color }}
                      >
                        STEP {selected.step} · {selected.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        {selected.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8] ml-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {selected.period}
                      </span>
                      {selected.location && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8]">
                          <MapPin className="w-3.5 h-3.5" />
                          {selected.location}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#111110] dark:text-[#F2F4F6] tracking-tight">
                      {selected.fullTitle}
                    </h3>
                    <div
                      className="text-xs sm:text-sm font-semibold mt-1 mb-3"
                      style={{ color: selected.color }}
                    >
                      {selected.organization}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-[#A8A9A8] leading-relaxed max-w-3xl mb-5">
                      {selected.summary}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {selected.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111110] dark:text-[#F2F4F6]"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: selected.color }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E2E5E9] dark:border-[#2C2C2A]">
                      {selected.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#F2F4F6] dark:bg-[#222220] text-slate-700 dark:text-[#F2F4F6] border border-[#E2E5E9] dark:border-[#2C2C2A]"
                        >
                          {tag}
                        </span>
                      ))}

                      {selected.credentialId && (
                        <button
                          type="button"
                          onClick={() => copyCredential(selected.credentialId!)}
                          className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                          title="Copy Credential ID"
                        >
                          {copiedId === selected.credentialId ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copied ID!</span>
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>ID: {selected.credentialId.substring(0, 14)}…</span>
                              <Copy className="w-3 h-3 opacity-70" />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Stepper Controls */}
                  <div className="flex lg:flex-col items-center justify-between lg:justify-start gap-2.5 shrink-0 pt-2 lg:pt-0">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-[#A8A9A8]">
                      Milestone {selectedIndex + 1} / {ROADMAP_MILESTONES.length}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStepNav(-1)}
                        className="p-2.5 rounded-full bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] transition-colors cursor-pointer"
                        aria-label="Previous milestone"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStepNav(1)}
                        className="p-2.5 rounded-full bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] hover:bg-[#9FCAFC] dark:hover:bg-[#9FCAFC] hover:text-[#111110] transition-colors cursor-pointer"
                        aria-label="Next milestone"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};

export default JourneyRoadmap;
