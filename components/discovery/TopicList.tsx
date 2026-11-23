'use client';

import React from 'react';
import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Badge,
  Button,
} from '@heizdoobert/quickquiz-ui';
import { Hash, Layers, Clock, ArrowRight, Sparkles, FolderOpen } from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils/format';

export interface TopicItem {
  name: string;
  questionCount: number;
  latestAt?: string;
  slug?: string;
  category?: string;
}

export interface TopicFilterChipsProps {
  topics: TopicItem[];
  selectedTopic?: string;
  onSelectTopic?: (topicName: string) => void;
  showAllOption?: boolean;
  allLabel?: string;
  totalAllCount?: number;
  className?: string;
}

/**
 * Filter chips displaying active glow outline and badge counts
 */
export function TopicFilterChips({
  topics,
  selectedTopic = 'All',
  onSelectTopic,
  showAllOption = true,
  allLabel = 'All Topics',
  totalAllCount,
  className = '',
}: TopicFilterChipsProps) {
  const calculatedTotal =
    totalAllCount ?? topics.reduce((sum, t) => sum + (t.questionCount || 0), 0);

  const chips = [
    ...(showAllOption
      ? [{ name: 'All', displayName: allLabel, questionCount: calculatedTotal, isAll: true }]
      : []),
    ...topics.map((t) => ({
      name: t.name,
      displayName: t.name,
      questionCount: t.questionCount,
      isAll: false,
      slug: t.slug,
    })),
  ];

  return (
    <nav
      aria-label="Bộ lọc chủ đề"
      className={`flex items-center gap-2 overflow-x-auto no-scrollbar py-2 px-0.5 ${className}`}
    >
      {chips.map((chip) => {
        const isActive =
          selectedTopic.toLowerCase() === chip.name.toLowerCase() ||
          (chip.isAll && (selectedTopic === 'All' || !selectedTopic));

        const Icon = chip.isAll ? Layers : Hash;

        const chipContent = (
          <>
            <span
              className={`flex items-center justify-center shrink-0 transition-colors ${
                isActive ? 'text-bright-orange' : 'text-slate-400 group-hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </span>
            <span className="truncate max-w-[140px] sm:max-w-none">{chip.displayName}</span>
            <Badge
              variant={isActive ? 'warning' : 'default'}
              size="sm"
              className={`ml-0.5 text-[10px] font-mono px-1.5 py-0.2 rounded-full transition-all ${
                isActive
                  ? 'bg-vivid-orange/30 text-white border border-vivid-orange/60 font-black'
                  : 'bg-cyber-violet-light/90 text-slate-400 border border-cyber-border'
              }`}
            >
              {chip.questionCount}
            </Badge>
          </>
        );

        const activeClasses =
          'border-2 border-vivid-orange bg-vivid-orange/20 text-white shadow-[0_0_15px_rgba(255,107,0,0.45)] ring-2 ring-vivid-orange/30 scale-[1.02]';
        const inactiveClasses =
          'border border-cyber-border bg-cyber-violet/70 hover:bg-cyber-violet hover:border-vivid-orange/40 text-slate-300 hover:text-white shadow-sm';

        if (onSelectTopic) {
          return (
            <button
              key={chip.name}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectTopic(chip.name)}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-heading font-bold whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange ${
                isActive ? activeClasses : inactiveClasses
              }`}
            >
              {chipContent}
            </button>
          );
        }

        // When no onSelectTopic is passed, clicking navigates
        const href = chip.isAll
          ? '/topics'
          : `/topics/${encodeURIComponent(('slug' in chip && typeof chip.slug === 'string' ? chip.slug : '') || chip.name)}`;

        return (
          <Link
            key={chip.name}
            href={href}
            aria-current={isActive ? 'page' : undefined}
            className={`group flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-heading font-bold whitespace-nowrap transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange ${
              isActive ? activeClasses : inactiveClasses
            }`}
          >
            {chipContent}
          </Link>
        );
      })}
    </nav>
  );
}

export function TopicListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading topics"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 w-full"
    >
      <span className="sr-only">Loading topics...</span>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="glass rounded-2xl border border-cyber-border/70 bg-cyber-violet/50 p-5 flex flex-col justify-between h-44 animate-pulse shadow-md"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="h-8 w-8 bg-cyber-violet-light rounded-xl" />
              <div className="h-5 w-16 bg-cyber-violet-light/70 rounded-full" />
            </div>
            <div className="h-5 bg-cyber-violet-light rounded-md w-3/4 mb-2" />
            <div className="h-4 bg-cyber-violet-light/60 rounded-md w-1/2" />
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-cyber-border/40 mt-3">
            <div className="h-4 w-20 bg-cyber-violet-light/50 rounded-md" />
            <div className="h-7 w-20 bg-vivid-orange/20 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export interface TopicListProps {
  topics: TopicItem[];
  selectedTopic?: string;
  onSelectTopic?: (topicName: string) => void;
  layout?: 'grid' | 'chips' | 'list';
  loading?: boolean;
  className?: string;
}

export default function TopicList({
  topics,
  selectedTopic,
  onSelectTopic,
  layout = 'grid',
  loading = false,
  className = '',
}: TopicListProps) {
  if (loading) {
    return <TopicListSkeleton />;
  }

  if (layout === 'chips') {
    return (
      <TopicFilterChips
        topics={topics}
        selectedTopic={selectedTopic}
        onSelectTopic={onSelectTopic}
        className={className}
      />
    );
  }

  if (topics.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-cyber-border/80 bg-cyber-violet/40 glass">
        <div className="w-14 h-14 rounded-2xl bg-vivid-orange/15 border border-vivid-orange/30 text-bright-orange flex items-center justify-center mb-4 shadow-lg shadow-vivid-orange/15">
          <FolderOpen className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-heading font-black text-slate-100 mb-2">No Topics Available</h3>
        <p className="text-sm text-slate-400 max-w-md leading-relaxed">
          Questions are constantly verified by our community. Check back soon for new topics!
        </p>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 w-full ${className}`}
      role="region"
      aria-label="Topic list"
    >
      {topics.map((topic) => {
        const isSelected = selectedTopic && selectedTopic.toLowerCase() === topic.name.toLowerCase();
        const topicSlug = topic.slug || encodeURIComponent(topic.name);

        return (
          <Link
            key={topic.name}
            href={`/topics/${topicSlug}`}
            className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange rounded-2xl"
          >
            <Card
              variant="interactive"
              padding="none"
              className={`glass h-full p-5 flex flex-col justify-between rounded-2xl border transition-all duration-300 ${
                isSelected
                  ? 'border-2 border-vivid-orange bg-vivid-orange/15 shadow-[0_0_24px_rgba(255,107,0,0.35)] ring-2 ring-vivid-orange/30 scale-[1.02]'
                  : 'border-cyber-border bg-cyber-violet/75 hover:border-vivid-orange/60 hover:shadow-[0_0_24px_rgba(255,107,0,0.22)]'
              }`}
            >
              <CardHeader className="p-0 pb-3">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-vivid-orange/15 border border-vivid-orange/30 text-bright-orange group-hover:scale-105 group-hover:bg-vivid-orange/25 transition-all">
                    <Hash className="w-5 h-5" />
                  </div>
                  <Badge
                    variant={isSelected ? 'warning' : 'default'}
                    size="sm"
                    className="font-bold tracking-wide"
                  >
                    {topic.questionCount} {topic.questionCount === 1 ? 'quiz' : 'quizzes'}
                  </Badge>
                </div>

                <CardTitle
                  as="h3"
                  className="text-lg font-heading font-black text-slate-100 group-hover:text-bright-orange truncate transition-colors"
                >
                  {topic.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 py-1">
                {topic.latestAt ? (
                  <CardDescription className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span suppressHydrationWarning>Updated {formatRelativeTime(topic.latestAt)}</span>
                  </CardDescription>
                ) : (
                  <CardDescription className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Sparkles className="w-3.5 h-3.5 text-crypto-gold shrink-0" />
                    <span>Community Curated</span>
                  </CardDescription>
                )}
              </CardContent>

              <CardFooter className="p-0 pt-4 mt-3 border-t border-cyber-border/40 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200 transition-colors">
                  Explore Topic
                </span>
                <span className="p-1 rounded-lg text-slate-400 group-hover:text-bright-orange group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </CardFooter>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
