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
} from '@heizdoobert/quickquiz-ui';
import { Play, Sparkles, User, Clock, SearchX, ArrowRight } from 'lucide-react';
import { SearchResult } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils/format';

export interface SearchResultListProps {
  results: SearchResult[];
  loading?: boolean;
  className?: string;
  emptyQuery?: string;
}

export function SearchResultSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading search results"
      className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 w-full"
    >
      <span className="sr-only">Loading search results...</span>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="glass rounded-2xl border border-cyber-border/70 bg-cyber-violet/50 p-5 flex flex-col justify-between h-48 animate-pulse shadow-md"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="h-5 w-24 bg-cyber-violet-light rounded-full" />
              <div className="h-4 w-14 bg-cyber-violet-light/60 rounded-md" />
            </div>
            <div className="space-y-2 mt-2">
              <div className="h-4 bg-cyber-violet-light rounded-md w-full" />
              <div className="h-4 bg-cyber-violet-light/80 rounded-md w-5/6" />
              <div className="h-4 bg-cyber-violet-light/50 rounded-md w-3/5" />
            </div>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-cyber-border/40 mt-4">
            <div className="h-4 w-28 bg-cyber-violet-light/60 rounded-md" />
            <div className="h-8 w-24 bg-vivid-orange/20 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SearchResultList({
  results,
  loading = false,
  className = '',
  emptyQuery,
}: SearchResultListProps) {
  if (loading) {
    return <SearchResultSkeleton />;
  }

  if (results.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-cyber-border/80 bg-cyber-violet/40 glass">
        <div className="w-14 h-14 rounded-2xl bg-vivid-orange/15 border border-vivid-orange/30 text-bright-orange flex items-center justify-center mb-4 shadow-lg shadow-vivid-orange/15">
          <SearchX className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-heading font-black text-slate-100 mb-2">
          {emptyQuery ? `No quizzes found for "${emptyQuery}"` : 'No quizzes found'}
        </h3>
        <p className="text-sm text-slate-400 max-w-md mb-6 leading-relaxed">
          We couldn&apos;t find any questions matching your query. Try searching for different keywords or explore our curated topics.
        </p>
        <Link
          href="/topics"
          className="qq-btn qq-btn--primary qq-btn--md font-heading font-black inline-flex items-center gap-1.5 shadow-md shadow-vivid-orange/20 hover:shadow-vivid-orange/40 active:scale-95"
        >
          <span>Khám Phá Các Chủ Đề</span>
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 w-full ${className}`}
      role="region"
      aria-label="Search results"
    >
      {results.map((result) => (
        <Card
          key={result.id}
          variant="interactive"
          padding="none"
          className="glass bg-cyber-violet/75 border border-cyber-border hover:border-vivid-orange/60 hover:shadow-[0_0_24px_rgba(255,107,0,0.22)] transition-all duration-300 flex flex-col justify-between group rounded-2xl overflow-hidden"
        >
          <CardHeader className="p-5 pb-3">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <Badge
                variant="warning"
                size="sm"
                className="bg-vivid-orange/15 text-bright-orange border border-vivid-orange/35 font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-full"
              >
                {result.category || 'General'}
              </Badge>

              {result.score !== undefined && result.score > 0 && (
                <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-crypto-gold bg-crypto-gold/10 px-2 py-0.5 rounded-md border border-crypto-gold/25">
                  <Sparkles className="w-3.5 h-3.5 text-crypto-gold" />
                  <span>{result.score >= 1 ? `+${Math.round(result.score)} pts` : `${Math.round(result.score * 100)}% match`}</span>
                </span>
              )}
            </div>

            <CardTitle
              as="h3"
              className="text-base sm:text-lg font-heading font-bold text-slate-100 group-hover:text-white line-clamp-3 leading-snug transition-colors"
            >
              {result.prompt}
            </CardTitle>
          </CardHeader>

          <CardContent className="px-5 py-0">
            <CardDescription className="flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1 truncate max-w-[150px]">
                <User className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{result.authorName || 'Player'}</span>
              </span>
              <span className="text-slate-600">·</span>
              <span className="flex items-center gap-1 shrink-0">
                <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span suppressHydrationWarning>Updated {formatRelativeTime(result.createdAt)}</span>
              </span>
            </CardDescription>
          </CardContent>

          <CardFooter className="p-5 pt-4 mt-2 border-t border-cyber-border/40 flex items-center justify-between gap-3 bg-cyber-violet/30">
            <span className="text-[11px] font-mono text-slate-500 truncate">
              ID: {result.id.slice(0, 8)}
            </span>
            <Link
              href={`/q/${result.id}`}
              className="qq-btn qq-btn--primary qq-btn--sm font-heading font-black shrink-0 shadow-md shadow-vivid-orange/20 hover:shadow-vivid-orange/40 active:scale-95"
              aria-label={`Chơi quiz: ${result.prompt}`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play</span>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
