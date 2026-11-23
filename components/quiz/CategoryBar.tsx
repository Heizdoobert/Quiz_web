'use client';

import React, { useEffect, useState } from 'react';
import { Layers, Hash } from 'lucide-react';
import { getTopics } from '@/lib/actions/quiz';

interface CategoryBarProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  className?: string;
}

export default function CategoryBar({
  selectedCategory,
  onSelectCategory,
  className = '',
}: CategoryBarProps) {
  const [topics, setTopics] = useState<Array<{ name: string; questionCount: number }>>([]);

  useEffect(() => {
    let cancelled = false;
    getTopics()
      .then((result) => {
        if (!cancelled) setTopics(result);
      })
      .catch(() => {
        if (!cancelled) setTopics([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const options = [
    { id: 'All', name: 'Tất Cả Chủ Đề', questionCount: undefined },
    ...topics.map((t) => ({ id: t.name, name: t.name, questionCount: t.questionCount })),
  ];

  return (
    <div
      className={`w-full flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar p-1.5 bg-cyber-violet/85 border border-cyber-border/80 backdrop-blur-md rounded-2xl shadow-inner ${className}`}
      role="tablist"
      aria-label="Quiz Categories"
    >
      {options.map((cat) => {
        const isSelected = selectedCategory === cat.id;
        const Icon = cat.id === 'All' ? Layers : Hash;

        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold font-heading whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange ${
              isSelected
                ? 'bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange text-white font-black scale-[1.02] shadow-[0_0_16px_rgba(255,107,0,0.45)] ring-1 ring-bright-orange/60'
                : 'bg-cyber-violet-light/50 hover:bg-cyber-violet-light border border-cyber-border/60 hover:border-vivid-orange/40 text-slate-300 hover:text-white'
            }`}
          >
            {/* Active Orange Indicator Dot */}
            {isSelected ? (
              <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#fff] animate-pulse shrink-0" />
            ) : (
              <Icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            )}
            <span>{cat.name}</span>
            {typeof cat.questionCount === 'number' && (
              <span
                className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold ${
                  isSelected
                    ? 'bg-deep-space/40 text-white'
                    : 'bg-cyber-violet text-slate-400'
                }`}
              >
                {cat.questionCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
