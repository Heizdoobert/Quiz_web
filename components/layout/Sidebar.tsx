'use client';

import React from 'react';
import { UserStats, HistoryItem } from '@/lib/types';
import StatsPanel from './StatsPanel';
import HistoryList from './HistoryList';

interface SidebarProps {
  stats?: UserStats | null;
  history: HistoryItem[];
  onOpenReview: () => void;
  className?: string;
}

export default function Sidebar({
  stats,
  history,
  onOpenReview,
  className = '',
}: SidebarProps) {
  return (
    <aside
      className={`relative overflow-hidden bg-cyber-violet/90 border border-cyber-border/80 rounded-3xl p-5 sm:p-6 shadow-2xl backdrop-blur-xl space-y-5 transition-all hover:border-vivid-orange/30 ${className}`}
      aria-label="Scoreboard and Stats"
    >
      {/* Top Active Orange Indicator Glow Strip */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange shadow-[0_0_12px_rgba(255,107,0,0.6)]" />

      {/* Header with Active Orange Pulse Indicator */}
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black font-heading text-white flex items-center gap-2 uppercase tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vivid-orange opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-vivid-orange shadow-[0_0_8px_#FF6B00]" />
          </span>
          <span>Bảng Điểm Trực Tiếp</span>
        </h3>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-heading font-black tracking-widest bg-vivid-orange/15 text-bright-orange border border-vivid-orange/40 shadow-[0_0_8px_rgba(255,107,0,0.25)] animate-pulse">
          LIVE
        </span>
      </div>

      {/* Stats Cards Panel */}
      <StatsPanel stats={stats} />

      {/* History List */}
      <div className="pt-3 border-t border-cyber-border/80">
        <HistoryList history={history} onOpenReview={onOpenReview} />
      </div>
    </aside>
  );
}
