'use client';

import React from 'react';
import { Ghost, User, Zap, Clock } from 'lucide-react';
import { GhostBenchmarkData } from '@/lib/types';

export interface GhostDuelBarProps extends Partial<GhostBenchmarkData> {
  playerProgress?: number;
  ghostProgress?: number;
  className?: string;
}

export function computeSplitDelta(options: {
  splitDeltaSeconds?: number;
  splitDeltaMs?: number;
  playerTimeMs?: number;
  ghostTimeMs?: number;
}): { deltaSeconds: number; formattedText: string; status: 'ahead' | 'behind' | 'tied' } {
  let deltaSec = 0;

  if (Number.isFinite(options.splitDeltaSeconds)) {
    deltaSec = options.splitDeltaSeconds!;
  } else if (Number.isFinite(options.splitDeltaMs)) {
    deltaSec = options.splitDeltaMs! / 1000;
  } else if (
    Number.isFinite(options.playerTimeMs) &&
    Number.isFinite(options.ghostTimeMs)
  ) {
    // If ghost took 10s and player took 9.2s, delta = +0.8s (Player Ahead)
    deltaSec = (options.ghostTimeMs! - options.playerTimeMs!) / 1000;
  }

  const rounded = Math.round(deltaSec * 10) / 10;
  if (rounded > 0) {
    return {
      deltaSeconds: deltaSec,
      formattedText: `+${rounded.toFixed(1)}s Ahead`,
      status: 'ahead',
    };
  } else if (rounded < 0) {
    return {
      deltaSeconds: deltaSec,
      formattedText: `-${Math.abs(rounded).toFixed(1)}s Behind`,
      status: 'behind',
    };
  } else {
    return {
      deltaSeconds: 0,
      formattedText: '0.0s Tied',
      status: 'tied',
    };
  }
}

export default function GhostDuelBar({
  playerName = 'You',
  ghostName,
  creatorName,
  playerTimeMs,
  ghostTimeMs,
  splitDeltaMs,
  splitDeltaSeconds,
  currentQuestion = 1,
  totalQuestions = 5,
  playerProgress,
  ghostProgress,
  className = '',
}: GhostDuelBarProps) {
  const ghostNickname = ghostName || creatorName || 'Ghost Benchmark';

  const { formattedText: badgeText, status } = computeSplitDelta({
    splitDeltaSeconds,
    splitDeltaMs,
    playerTimeMs,
    ghostTimeMs,
  });

  // Calculate default progress if not explicitly provided
  const safeTotal = Math.max(1, totalQuestions);
  const safeCurrent = Math.max(0, Math.min(currentQuestion, safeTotal));
  const fallbackProgress = Math.round((safeCurrent / safeTotal) * 100);

  const pProgress = Number.isFinite(playerProgress) ? Math.min(100, Math.max(0, playerProgress!)) : fallbackProgress;
  const gProgress = Number.isFinite(ghostProgress) ? Math.min(100, Math.max(0, ghostProgress!)) : fallbackProgress;

  // Format time strings for display
  const playerTimeFormatted = Number.isFinite(playerTimeMs) ? `${(playerTimeMs! / 1000).toFixed(1)}s` : undefined;
  const ghostTimeFormatted = Number.isFinite(ghostTimeMs) ? `${(ghostTimeMs! / 1000).toFixed(1)}s` : undefined;

  return (
    <div
      role="region"
      aria-label="So sánh đối đầu Ghost Duel"
      className={`w-full p-4 sm:p-5 rounded-2xl bg-cyber-violet/90 border border-cyber-border shadow-xl backdrop-blur-md transition-all duration-300 ${className}`}
    >
      {/* Top Header: Player vs Ghost & Split Badge */}
      <div className="flex items-center justify-between gap-3">
        {/* Player Side (Vivid Orange #FF6B00) */}
        <div className="flex items-center gap-2.5 min-w-0" data-testid="player-side">
          <div className="w-8 h-8 rounded-full bg-vivid-orange/20 border-2 border-vivid-orange flex items-center justify-center text-vivid-orange shrink-0 shadow-sm shadow-vivid-orange/40">
            <User className="w-4 h-4 text-vivid-orange" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-bold font-heading text-white truncate">
                {playerName}
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-vivid-orange/15 text-vivid-orange border border-vivid-orange/30">
                YOU
              </span>
            </div>
            {playerTimeFormatted && (
              <div className="flex items-center gap-1 text-[11px] font-mono text-slate-300 mt-0.5">
                <Clock className="w-3 h-3 text-vivid-orange shrink-0" />
                <span>{playerTimeFormatted}</span>
              </div>
            )}
          </div>
        </div>

        {/* Center: Dynamic Split Difference Badge */}
        <div className="flex flex-col items-center justify-center shrink-0 px-1">
          <div
            data-testid="split-difference-badge"
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black font-heading tracking-wide transition-colors duration-200 ${
              status === 'ahead'
                ? 'bg-neo-mint/15 text-neo-mint border border-neo-mint/40 shadow-sm shadow-neo-mint/20'
                : status === 'behind'
                ? 'bg-pop-coral/15 text-pop-coral border border-pop-coral/40 shadow-sm shadow-pop-coral/20'
                : 'bg-crypto-gold/15 text-crypto-gold border border-crypto-gold/40 shadow-sm shadow-crypto-gold/20'
            }`}
          >
            {status === 'ahead' && <Zap className="w-3.5 h-3.5 text-neo-mint" />}
            <span>{badgeText}</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono mt-0.5">
            Q{safeCurrent}/{safeTotal}
          </span>
        </div>

        {/* Ghost Side (Electric Indigo #6C5CE7) */}
        <div className="flex items-center gap-2.5 min-w-0 justify-end text-right" data-testid="ghost-side">
          <div className="min-w-0">
            <div className="flex items-center justify-end gap-1.5">
              <span className="text-xs sm:text-sm font-bold font-heading text-slate-200 truncate">
                {ghostNickname}
              </span>
            </div>
            {ghostTimeFormatted && (
              <div className="flex items-center justify-end gap-1 text-[11px] font-mono text-slate-300 mt-0.5">
                <span>{ghostTimeFormatted}</span>
                <Clock className="w-3 h-3 text-electric-indigo shrink-0" />
              </div>
            )}
          </div>
          <div className="w-8 h-8 rounded-full bg-electric-indigo/20 border-2 border-electric-indigo flex items-center justify-center shrink-0 shadow-sm shadow-electric-indigo/40">
            <Ghost className="w-4 h-4 text-electric-indigo" />
          </div>
        </div>
      </div>

      {/* Dual Progress Track (Relative distance & question progress) */}
      <div className="mt-3.5 space-y-1.5 pt-3 border-t border-cyber-border/60">
        {/* Player Track */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold text-vivid-orange uppercase w-12 shrink-0">
            You
          </span>
          <div
            role="progressbar"
            aria-label="Tiến độ người chơi"
            aria-valuenow={pProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="flex-1 h-2 rounded-full bg-deep-space/90 overflow-hidden border border-cyber-border/80"
          >
            <div
              className="h-full bg-linear-to-r from-bright-orange to-vivid-orange rounded-full transition-all duration-300 shadow-sm shadow-vivid-orange/50"
              style={{ width: `${pProgress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-slate-400 w-8 text-right shrink-0">
            {pProgress}%
          </span>
        </div>

        {/* Ghost Track */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold text-electric-indigo uppercase w-12 shrink-0">
            Ghost
          </span>
          <div
            role="progressbar"
            aria-label="Tiến độ Ghost"
            aria-valuenow={gProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            className="flex-1 h-2 rounded-full bg-deep-space/90 overflow-hidden border border-cyber-border/80"
          >
            <div
              className="h-full bg-linear-to-r from-electric-indigo to-neo-mint rounded-full transition-all duration-300 shadow-sm shadow-electric-indigo/50"
              style={{ width: `${gProgress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-slate-400 w-8 text-right shrink-0">
            {gProgress}%
          </span>
        </div>
      </div>
    </div>
  );
}
