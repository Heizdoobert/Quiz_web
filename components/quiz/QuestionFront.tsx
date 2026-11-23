'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ClientQuestion } from '@/lib/types';
import { useQuestionFront } from '@/hooks/quiz/use-question-front';
import { Timer, Settings2, Sparkles, FastForward, Loader2, Users, ShieldCheck, ExternalLink, Rocket } from 'lucide-react';

interface QuestionFrontProps {
  question: ClientQuestion;
  timeLeft: number;
  onSelectAnswer: (index: number) => void;
  onOpenTimerSettings: () => void;
  onUse5050: () => void;
  onUseSkip: () => void;
  fiftyFiftyUsed: boolean;
  skipUsed: boolean;
  eliminatedIndices: number[];
  isSubmitting: boolean;
  isFlipped?: boolean;
  isUnlocked?: boolean;
  onUnlock?: () => void;
}

export default function QuestionFront({
  question,
  timeLeft,
  onSelectAnswer,
  onOpenTimerSettings,
  onUse5050,
  onUseSkip,
  fiftyFiftyUsed,
  skipUsed,
  eliminatedIndices,
  isSubmitting,
  isFlipped = false,
  isUnlocked = true,
  onUnlock,
}: QuestionFrontProps) {
  const shouldReduceMotion = useReducedMotion();
  const { clickedIdx, getCategoryBadge, handleOptionClick } = useQuestionFront({
    questionId: question.id,
    optionsLength: question.options.length,
    isFlipped,
    isSubmitting,
    isUnlocked,
    eliminatedIndices,
    onSelectAnswer,
  });

  return (
    <div className="flex flex-col h-full justify-between p-6 sm:p-8 glass glass-border glass-edge rounded-3xl shadow-2xl">
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-cyber-border">
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 border rounded-full text-xs font-bold font-heading tracking-wider uppercase select-none ${getCategoryBadge(question.category)}`}>
            {question.category || 'Trivia'}
          </span>
          {question.created_by ? (
            <span
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-crypto-gold/10 border border-crypto-gold/30 text-[10px] font-mono text-crypto-gold"
              title="Submitted by a community member"
            >
              <Users className="w-3 h-3" />
              <span>Community</span>
            </span>
          ) : (
            <span
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-vivid-orange/10 border border-vivid-orange/30 text-[10px] font-heading font-bold text-bright-orange"
              title="Verified Core Question"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Verified</span>
            </span>
          )}
        </div>

        {/* Timer Badge */}
        <div
          role="timer"
          aria-label={`Time remaining: ${Math.max(0, timeLeft)} seconds`}
          className={`flex items-center gap-1.5 px-3 py-1 border rounded-full shadow-inner select-none transition-colors ${
            timeLeft <= 5
              ? 'text-pop-coral border-pop-coral/70 bg-pop-coral/15 shadow-[0_0_12px_rgba(255,71,87,0.3)] animate-pulse'
              : 'bg-deep-space/80 border-cyber-border text-slate-200'
          }`}
        >
          <Timer className={`w-3.5 h-3.5 ${timeLeft <= 5 ? 'text-pop-coral' : 'text-electric-indigo'}`} />
          <span
            className={`font-heading text-xs tracking-wider tabular-nums ${
              timeLeft <= 5 ? 'text-pop-coral font-black' : 'text-slate-200 font-bold'
            }`}
          >
            {Math.floor(timeLeft / 60)
              .toString()
              .padStart(2, '0')}
            :{(timeLeft % 60).toString().padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onOpenTimerSettings}
            className="text-slate-400 hover:text-white ml-1 p-0.5 rounded transition-colors active:scale-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-bright-orange cursor-pointer"
            title="Timer Settings"
            aria-label="Timer Settings"
          >
            <Settings2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Power-ups */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={fiftyFiftyUsed || isSubmitting}
            onClick={onUse5050}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg border border-cyber-border bg-deep-space/80 hover:bg-cyber-violet-light hover:border-vivid-orange hover:text-bright-orange text-slate-300 disabled:opacity-30 disabled:pointer-events-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange transition-all cursor-pointer"
            title="Eliminate 2 wrong options"
          >
            <Sparkles className="w-3 h-3 text-bright-orange" /> 50:50
          </button>
          <button
            type="button"
            disabled={skipUsed || isSubmitting}
            onClick={onUseSkip}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg border border-cyber-border bg-deep-space/80 hover:bg-cyber-violet-light hover:border-vivid-orange hover:text-bright-orange text-slate-300 disabled:opacity-30 disabled:pointer-events-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange transition-all cursor-pointer"
            title="Skip this question"
          >
            <FastForward className="w-3 h-3 text-electric-indigo" /> Skip
          </button>
        </div>
      </div>

      {/* Question Heading */}
      <div className="my-6 text-center">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-relaxed tracking-wide">
          {question.prompt}
        </h2>
      </div>

      {/* Options Grid or Unlock Sponsor CTA */}
      {!isUnlocked ? (
        <div className="flex flex-col items-center justify-center p-6 sm:p-8 bg-deep-space/85 border border-vivid-orange/40 rounded-2xl text-center backdrop-blur-md my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crypto-gold/15 border border-crypto-gold/40 text-crypto-gold text-xs font-bold font-heading uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Unlock Question</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white mb-2">
            Ready for the challenge?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mb-6 leading-relaxed">
            Click the button below to <span className="text-bright-orange font-bold">open our sponsor tab</span> and activate the countdown timer!
          </p>

          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            onClick={onUnlock}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-black font-heading rounded-2xl bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange hover:opacity-95 text-white cursor-pointer shadow-lg shadow-vivid-orange/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange"
          >
            <Rocket className="w-5 h-5 text-white" />
            <span>START ANSWERING</span>
            <ExternalLink className="w-4 h-4 text-white opacity-80" />
          </motion.button>

          <span className="text-[11px] text-slate-400 mt-3 font-medium">
            🛡️ Opens in new tab • No page reload • 100% sponsor guarantee
          </span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-auto" role="radiogroup" aria-label="Answer options">
          {question.options.map((opt, idx) => {
            const isEliminated = eliminatedIndices.includes(idx);
            const isClicked = clickedIdx === idx;
            const letter = String.fromCharCode(65 + idx);

            return (
              <motion.button
                key={idx}
                type="button"
                role="radio"
                aria-checked={isClicked}
                disabled={isEliminated || isSubmitting}
                onClick={() => handleOptionClick(idx)}
                whileHover={
                  shouldReduceMotion || isEliminated || isSubmitting
                    ? undefined
                    : { scale: 1.015, filter: 'brightness(1.08)' }
                }
                whileTap={
                  shouldReduceMotion || isEliminated || isSubmitting
                    ? undefined
                    : { scale: 0.97 }
                }
                transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                className={`flex items-center gap-3.5 p-4 rounded-2xl border text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange ${
                  isEliminated
                    ? 'opacity-20 bg-deep-space border-cyber-border/40 cursor-not-allowed pointer-events-none line-through'
                    : isClicked && isSubmitting
                    ? 'bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange text-white border-bright-orange ring-2 ring-bright-orange shadow-[0_0_18px_rgba(255,107,0,0.5)] cursor-wait'
                    : isSubmitting
                    ? 'bg-[#131428]/60 border-cyber-border/60 opacity-60 cursor-not-allowed'
                    : 'bg-[#131428]/80 border-cyber-border hover:border-vivid-orange/70 hover:bg-vivid-orange/10 hover:shadow-[0_0_12px_rgba(255,107,0,0.25)] text-slate-200 transition-all cursor-pointer'
                }`}
              >
                <span className={`w-8 h-8 flex items-center justify-center rounded-xl border text-xs font-black font-heading transition-all shrink-0 ${
                  isClicked && isSubmitting
                    ? 'bg-white/20 border-white text-white'
                    : isEliminated
                    ? 'bg-deep-space border-cyber-border/40 text-slate-500'
                    : 'bg-cyber-violet border-cyber-border text-slate-300 group-hover:bg-vivid-orange group-hover:text-white group-hover:border-bright-orange'
                }`}>
                  {isClicked && isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    letter
                  )}
                </span>
                <span className={`text-sm font-medium transition-colors ${
                  isClicked && isSubmitting
                    ? 'text-white font-bold'
                    : isEliminated
                    ? 'text-slate-500 line-through'
                    : 'text-slate-200 group-hover:text-white'
                }`}>
                  {opt}
                </span>
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}
