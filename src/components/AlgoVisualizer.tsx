import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Shuffle, StepForward, Cpu, Sparkles } from 'lucide-react';
import { customEase } from '../utils/animations';
import sound from '../utils/sound';

type AlgoMode = 'two-pointers' | 'binary-search' | 'sliding-window';

interface FrameState {
  arr: number[];
  left: number;
  right: number;
  mid?: number;
  found?: boolean;
  message: string;
  sum?: number;
  best?: number;
  bestRange?: [number, number];
  step: number;
  done: boolean;
}

const makeSortedArray = (): number[] => {
  const base: number[] = [];
  let val = 2 + Math.floor(Math.random() * 4);
  for (let i = 0; i < 9; i++) {
    base.push(val);
    val += 2 + Math.floor(Math.random() * 5);
  }
  return base;
};

const makeUnsortedArray = (): number[] =>
  Array.from({ length: 9 }, () => 1 + Math.floor(Math.random() * 14));

const buildTwoPointersSteps = (arr: number[], target: number): FrameState[] => {
  const frames: FrameState[] = [];
  let l = 0;
  let r = arr.length - 1;
  let step = 0;

  while (l < r) {
    const sum = arr[l] + arr[r];
    if (sum === target) {
      frames.push({
        arr,
        left: l,
        right: r,
        sum,
        found: true,
        done: true,
        step: ++step,
        message: `Match found! arr[${l}] (${arr[l]}) + arr[${r}] (${arr[r]}) = ${target}`,
      });
      return frames;
    }
    frames.push({
      arr,
      left: l,
      right: r,
      sum,
      found: false,
      done: false,
      step: ++step,
      message:
        sum < target
          ? `${arr[l]} + ${arr[r]} = ${sum} < ${target} → move L right`
          : `${arr[l]} + ${arr[r]} = ${sum} > ${target} → move R left`,
    });
    if (sum < target) l++;
    else r--;
  }

  frames.push({
    arr,
    left: l,
    right: r,
    found: false,
    done: true,
    step: ++step,
    message: `No pair sums to ${target}.`,
  });
  return frames;
};

const buildBinarySearchSteps = (arr: number[], target: number): FrameState[] => {
  const frames: FrameState[] = [];
  let l = 0;
  let r = arr.length - 1;
  let step = 0;

  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (arr[m] === target) {
      frames.push({
        arr,
        left: l,
        right: r,
        mid: m,
        found: true,
        done: true,
        step: ++step,
        message: `Target ${target} locked at index ${m} in ${step} comparison${step === 1 ? '' : 's'}!`,
      });
      return frames;
    }
    frames.push({
      arr,
      left: l,
      right: r,
      mid: m,
      found: false,
      done: false,
      step: ++step,
      message:
        arr[m] < target
          ? `mid=${m} (${arr[m]}) < ${target} → discard left half`
          : `mid=${m} (${arr[m]}) > ${target} → discard right half`,
    });
    if (arr[m] < target) l = m + 1;
    else r = m - 1;
  }

  frames.push({
    arr,
    left: l,
    right: r,
    found: false,
    done: true,
    step: ++step,
    message: `Target ${target} not found.`,
  });
  return frames;
};

const buildSlidingWindowSteps = (arr: number[], k = 3): FrameState[] => {
  const frames: FrameState[] = [];
  let sum = 0;
  let best = -Infinity;
  let bestRange: [number, number] = [0, k - 1];
  let step = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    if (i >= k) sum -= arr[i - k];
    if (i >= k - 1) {
      const l = i - k + 1;
      const isNewBest = sum > best;
      if (isNewBest) {
        best = sum;
        bestRange = [l, i];
      }
      frames.push({
        arr,
        left: l,
        right: i,
        sum,
        best,
        bestRange,
        found: i === arr.length - 1,
        done: i === arr.length - 1,
        step: ++step,
        message: isNewBest
          ? `Window [${l}..${i}] sum = ${sum} → new maxSum = ${best}!`
          : `Window [${l}..${i}] sum = ${sum} (best stays ${best})`,
      });
    }
  }
  return frames;
};

const MODE_META: Record<
  AlgoMode,
  { label: string; complexity: string; desc: string }
> = {
  'two-pointers': {
    label: 'Two Pointers',
    complexity: 'O(n) Time · O(1) Space',
    desc: 'Converge L & R pointers inward on a sorted array to find a target pair sum.',
  },
  'binary-search': {
    label: 'Binary Search',
    complexity: 'O(log n) Time · O(1) Space',
    desc: 'Halve the search interval every step to locate a target value logarithmically.',
  },
  'sliding-window': {
    label: 'Sliding Window (k=3)',
    complexity: 'O(n) Time · O(1) Space',
    desc: 'Maintain a rolling fixed-size window sum to find the maximum subarray in one pass.',
  },
};

export const AlgoVisualizer: React.FC = () => {
  const [mode, setMode] = useState<AlgoMode>('two-pointers');
  const [steps, setSteps] = useState<FrameState[]>([]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [target, setTarget] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const generateScenario = useCallback((nextMode: AlgoMode) => {
    setIsPlaying(false);
    setFrameIdx(0);

    if (nextMode === 'two-pointers') {
      const arr = makeSortedArray();
      const i = 1 + Math.floor(Math.random() * 2);
      const j = 5 + Math.floor(Math.random() * 3);
      const tgt = arr[i] + arr[j];
      setTarget(tgt);
      setSteps(buildTwoPointersSteps(arr, tgt));
    } else if (nextMode === 'binary-search') {
      const arr = makeSortedArray();
      const tgt = arr[Math.floor(Math.random() * arr.length)];
      setTarget(tgt);
      setSteps(buildBinarySearchSteps(arr, tgt));
    } else {
      const arr = makeUnsortedArray();
      setTarget(3);
      setSteps(buildSlidingWindowSteps(arr, 3));
    }
  }, []);

  useEffect(() => {
    generateScenario(mode);
  }, [mode, generateScenario]);

  useEffect(() => {
    if (!isPlaying) return;
    if (frameIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const timer = setTimeout(() => {
      const next = frameIdx + 1;
      setFrameIdx(next);
      if (steps[next]?.found) {
        sound.playSuccess();
        setIsPlaying(false);
      } else {
        sound.playHover();
      }
    }, 850);

    return () => clearTimeout(timer);
  }, [isPlaying, frameIdx, steps]);

  const current = steps[frameIdx];

  const handleStep = () => {
    if (frameIdx < steps.length - 1) {
      const next = frameIdx + 1;
      setFrameIdx(next);
      if (steps[next]?.found) sound.playSuccess();
      else sound.playClick();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: customEase }}
      className="rounded-3xl bg-white dark:bg-[#161615] border border-[#E2E5E9] dark:border-[#2C2C2A] p-5 sm:p-7 shadow-sm overflow-hidden relative"
    >
      {/* Top Row: Heading & Algorithm Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Algorithm Sandbox</span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#111110] dark:text-[#F2F4F6]">
            Watch Core DSA Patterns Run Live
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-[#F2F4F6] dark:bg-[#1E1E1C] border border-[#E2E5E9] dark:border-[#2C2C2A] w-fit">
          {(Object.keys(MODE_META) as AlgoMode[]).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  sound.playClick();
                  setMode(key);
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'text-[#F2F4F6] dark:text-[#111110]'
                    : 'text-slate-600 dark:text-[#A8A9A8] hover:text-[#111110] dark:hover:text-[#F2F4F6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeAlgoModePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#111110] dark:bg-[#F2F4F6] rounded-full"
                  />
                )}
                <span className="relative z-10">{MODE_META[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs">
        <span className="text-slate-600 dark:text-[#A8A9A8]">{MODE_META[mode].desc}</span>
        <div className="flex items-center gap-2 font-mono">
          {mode !== 'sliding-window' && (
            <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 font-bold text-[11px]">
              target = {target}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 font-bold text-[11px]">
            {MODE_META[mode].complexity}
          </span>
        </div>
      </div>

      {/* Animated Array Cells */}
      {current && (
        <div className="rounded-2xl bg-[#0F1012] border border-[#2C2C2A] p-4 sm:p-6 mb-5">
          <div className="grid grid-cols-9 gap-1.5 sm:gap-2.5 max-w-3xl mx-auto">
            {current.arr.map((val, idx) => {
              const isLeft = idx === current.left;
              const isRight = idx === current.right;
              const isMid = idx === current.mid;
              const inWindow =
                mode === 'sliding-window' && idx >= current.left && idx <= current.right;
              const outOfRange =
                mode === 'binary-search' && (idx < current.left || idx > current.right);
              const isWinner =
                (mode === 'two-pointers' && current.found && (isLeft || isRight)) ||
                (mode === 'binary-search' && current.found && isMid) ||
                (mode === 'sliding-window' &&
                  current.found &&
                  current.bestRange &&
                  idx >= current.bestRange[0] &&
                  idx <= current.bestRange[1]);

              let cellBg = 'bg-[#1B1D21] border-[#30333A] text-[#E5E7EB]';
              if (isWinner) {
                cellBg = 'bg-emerald-500/25 border-emerald-400 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.45)]';
              } else if (isMid) {
                cellBg = 'bg-amber-500/25 border-amber-400 text-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.4)]';
              } else if (inWindow) {
                cellBg = 'bg-[#9FCAFC]/20 border-[#9FCAFC] text-[#9FCAFC]';
              } else if (mode === 'two-pointers' && (isLeft || isRight)) {
                cellBg = isLeft
                  ? 'bg-sky-500/25 border-sky-400 text-sky-300'
                  : 'bg-purple-500/25 border-purple-400 text-purple-300';
              } else if (outOfRange) {
                cellBg = 'bg-[#141518] border-[#22242A] text-[#4B5563] opacity-40';
              }

              return (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  {/* Top Pointer Indicator */}
                  <div className="h-4 text-[10px] font-mono font-bold flex items-center justify-center">
                    {mode === 'binary-search' && isMid && (
                      <span className="text-amber-400">M</span>
                    )}
                    {mode === 'two-pointers' && isLeft && (
                      <span className="text-sky-400">L</span>
                    )}
                    {mode === 'two-pointers' && isRight && !isLeft && (
                      <span className="text-purple-400">R</span>
                    )}
                    {mode === 'sliding-window' && isLeft && (
                      <span className="text-[#9FCAFC]">[</span>
                    )}
                    {mode === 'sliding-window' && isRight && !isLeft && (
                      <span className="text-[#9FCAFC]">]</span>
                    )}
                  </div>

                  {/* Array Tile */}
                  <motion.div
                    layout
                    animate={{ scale: isWinner ? 1.08 : isMid || inWindow ? 1.04 : 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                    className={`w-full aspect-square max-h-14 rounded-xl border-2 flex items-center justify-center font-mono font-extrabold text-sm sm:text-base transition-colors duration-200 ${cellBg}`}
                  >
                    {val}
                  </motion.div>

                  {/* Index Label */}
                  <span className="text-[10px] font-mono text-[#6B7280]">{idx}</span>
                </div>
              );
            })}
          </div>

          {/* Live Status Readout */}
          <div className="mt-5 pt-3.5 border-t border-[#22242A] flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
            <div className="flex items-center gap-2 text-[#E5E7EB]">
              <Sparkles
                className={`w-3.5 h-3.5 shrink-0 ${
                  current.found ? 'text-emerald-400' : 'text-[#9FCAFC]'
                }`}
              />
              <span className={current.found ? 'text-emerald-400 font-bold' : ''}>
                {current.message}
              </span>
            </div>
            <span className="text-[#6B7280] shrink-0">
              Step {frameIdx + 1} / {steps.length}
            </span>
          </div>
        </div>
      )}

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              if (frameIdx >= steps.length - 1) setFrameIdx(0);
              setIsPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#111110] dark:bg-[#F2F4F6] text-[#F2F4F6] dark:text-[#111110] hover:bg-amber-500 dark:hover:bg-amber-400 hover:text-[#111110] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : frameIdx >= steps.length - 1 ? 'Replay' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={handleStep}
            disabled={frameIdx >= steps.length - 1}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] disabled:opacity-40 transition-colors cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>Step</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              setIsPlaying(false);
              setFrameIdx(0);
            }}
            className="p-2 rounded-full bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-[#9FCAFC] transition-colors cursor-pointer"
            aria-label="Reset visualizer"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            generateScenario(mode);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold bg-[#F2F4F6] dark:bg-[#222220] border border-[#E2E5E9] dark:border-[#2C2C2A] text-[#111110] dark:text-[#F2F4F6] hover:border-amber-500/60 transition-colors cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5 text-amber-500" />
          <span>New Array</span>
        </button>
      </div>
    </motion.div>
  );
};

export default AlgoVisualizer;
