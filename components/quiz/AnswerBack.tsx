'use client';

import React, { useEffect, useRef } from 'react';
import { AnswerSubmissionResult, ClientQuestion, UserStats, GhostBenchmarkData } from '@/lib/types';
import { ArrowRight, CheckCircle2, XCircle, Flag } from 'lucide-react';
import { Button } from '@heizdoobert/quickquiz-ui';
import { CommunityDiscussion } from './CommunityDiscussion';
import { SocialShare } from '../community/SocialShare';
import RemixChallengeCard from './RemixChallengeCard';

interface AnswerBackProps {
  question: ClientQuestion;
  result: AnswerSubmissionResult;
  stats?: UserStats;
  onNext: () => void;
  onOpenDispute?: () => void;
  ghostBenchmark?: GhostBenchmarkData;
  onRemix?: (remixData: { pin: string; questions: string[] }) => void;
}

export default function AnswerBack({
  question,
  result,
  stats,
  onNext,
  onOpenDispute,
  ghostBenchmark,
  onRemix,
}: AnswerBackProps) {
  const letters = ['A', 'B', 'C', 'D'];
  const nextRef = useRef<HTMLButtonElement>(null);

  // The answered option sat on the face that just turned away, so focus would drop to <body>;
  // put it on the next step instead. A no-op while this face is still inert.
  useEffect(() => {
    nextRef.current?.focus({ preventScroll: true });
  }, []);

  const notSavedMessage: Record<NonNullable<AnswerSubmissionResult['notSavedReason']>, string> = {
    'signed-out': 'Sign in so this counts.',
    'already-answered': 'Already answered — this one only counts once.',
    'own-question': "You wrote this question, so it doesn't count for you.",
    'rate-limited': 'Too many answers from this connection. Try again in a while.',
    error: 'Not saved — something went wrong, try again.',
  };

  // Advance to next question on Enter
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable || target?.tagName === 'BUTTON') return;

      if (e.key === 'Enter') {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext]);

  return (
    <div
      data-testid="answer-back"
      className="flex flex-col h-full justify-between p-6 sm:p-8 glass glass-border glass-edge rounded-3xl shadow-2xl"
    >
      {/* Top Banner */}
      <div
        role="status"
        aria-live="polite"
        className={`flex items-center gap-3.5 p-4 rounded-2xl border ${
          result.isCorrect
            ? 'bg-neo-mint/15 border-neo-mint/50 text-neo-mint shadow-[0_0_15px_rgba(0,245,212,0.15)]'
            : 'bg-pop-coral/15 border-pop-coral/50 text-pop-coral shadow-[0_0_15px_rgba(255,71,87,0.15)]'
        }`}
      >
        {result.isCorrect ? (
          <CheckCircle2 className="w-8 h-8 text-neo-mint shrink-0" />
        ) : (
          <XCircle className="w-8 h-8 text-pop-coral shrink-0" />
        )}
        <div>
          <h3 className="text-lg font-bold tracking-wide">
            {result.isCorrect ? 'Correct! Well Done!' : 'Incorrect! Keep Going!'}
          </h3>
          <p className="text-xs font-semibold opacity-90">
            {result.recorded
              ? result.isCorrect
                ? '+1 Score point'
                : 'Streak reset to 0'
              : notSavedMessage[result.notSavedReason ?? 'error']}
          </p>
        </div>
      </div>

      {/* Answer & Explanation Box */}
      <div className="my-6 p-5 rounded-2xl bg-deep-space/90 border border-cyber-border space-y-3">
        <div>
          <span className="text-xs font-bold font-heading text-slate-400 uppercase tracking-wider">
            Correct Answer:
          </span>
          <p className="text-base font-bold font-heading text-bright-orange mt-0.5">
            {letters[result.correctIndex]}: {question.options[result.correctIndex]}
          </p>
        </div>

        {result.explanation && (
          <div className="pt-3 border-t border-[#1C1E3A]">
            <span className="text-xs font-bold font-heading text-slate-400 uppercase tracking-wider">
              Explanation:
            </span>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {result.explanation}
            </p>
          </div>
        )}
      </div>

      <CommunityDiscussion questionId={question.id} />

      {/* Ghost Duel & Remix Challenge Card */}
      {ghostBenchmark && (
        <div className="my-4">
          <RemixChallengeCard
            pin={ghostBenchmark.pin}
            ghostName={ghostBenchmark.ghostName || ghostBenchmark.creatorName}
            outcome={ghostBenchmark.outcome}
            onRemix={onRemix}
          />
        </div>
      )}

      {/* Next Button & Dispute Footer */}
      <div className="pt-4 border-t border-cyber-border">
        <div className="flex items-center justify-between mb-4">
          {onOpenDispute ? (
            <button
              type="button"
              onClick={onOpenDispute}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-pop-coral hover:bg-pop-coral/10 border border-transparent hover:border-pop-coral/30 transition-all cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pop-coral"
              title="Challenge or report this question"
            >
              <Flag className="w-3.5 h-3.5 text-pop-coral/70" />
              <span className="hidden sm:inline">Dispute Question</span>
            </button>
          ) : (
            <div />
          )}

          <Button
            ref={nextRef}
            variant="primary"
            size="lg"
            onClick={onNext}
            iconRight={<ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />}
            className="font-heading font-black text-sm uppercase tracking-wider shadow-lg shadow-vivid-orange/30 group"
          >
            <span className="flex items-center gap-2">
              <span>Next Question</span>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono bg-black/25 text-white/90 rounded border border-white/20">
                Enter ↵
              </kbd>
            </span>
          </Button>
        </div>
        
        {stats && (
          <SocialShare score={stats.score} streak={stats.streak} />
        )}
      </div>
    </div>
  );
}
