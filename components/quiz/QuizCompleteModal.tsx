'use client';

import React from 'react';
import { X } from 'lucide-react';
import { GhostBenchmarkData, UserStats } from '@/lib/types';
import RemixChallengeCard from './RemixChallengeCard';

export interface QuizCompleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  ghostBenchmark?: GhostBenchmarkData;
  stats?: UserStats;
  onRemix?: (remixData: { pin: string; questions: string[] }) => void;
}

export default function QuizCompleteModal({
  isOpen,
  onClose,
  ghostBenchmark,
  stats,
  onRemix,
}: QuizCompleteModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-complete-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-space/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-xl rounded-3xl bg-cyber-violet border border-cyber-border shadow-2xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa sổ"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-deep-space/60 hover:bg-deep-space transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 id="quiz-complete-title" className="text-xl font-bold font-heading text-white mb-2">
          Hoàn Thành Lượt Chơi!
        </h3>
        {stats && (
          <p className="text-xs text-slate-300 font-mono mb-4">
            Điểm số: <span className="text-bright-orange font-bold">{stats.score}</span> | Chuỗi: <span className="text-vivid-orange font-bold">{stats.streak}</span>
          </p>
        )}

        <RemixChallengeCard
          pin={ghostBenchmark?.pin}
          ghostName={ghostBenchmark?.ghostName || ghostBenchmark?.creatorName}
          outcome={ghostBenchmark?.outcome}
          onRemix={onRemix}
        />
      </div>
    </div>
  );
}
