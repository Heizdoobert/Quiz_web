'use client';

import React, { useState } from 'react';
import {
  Swords,
  Sparkles,
  Copy,
  Check,
  Share2,
  ChevronDown,
  ChevronUp,
  Trophy,
  XCircle,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@heizdoobert/quickquiz-ui';

export interface RemixChallengeCardProps {
  pin?: string;
  challengeUrl?: string;
  ghostName?: string;
  outcome?: 'won' | 'lost' | 'tied';
  onRemix?: (remixData: { pin: string; questions: string[] }) => void;
  onShare?: (url: string) => void;
  initialQuestions?: string[];
  className?: string;
}

export default function RemixChallengeCard({
  pin = 'QQ-789X',
  challengeUrl,
  ghostName = 'Ghost Benchmark',
  outcome = 'won',
  onRemix,
  onShare,
  initialQuestions = [
    'Thủ đô của Việt Nam là gì?',
    'Đỉnh núi nào cao nhất Việt Nam?',
  ],
  className = '',
}: RemixChallengeCardProps) {
  const [activePin, setActivePin] = useState(pin);
  const [copiedPin, setCopiedPin] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isRemixExpanded, setIsRemixExpanded] = useState(false);

  // 2-question remix options per ghost-duel-remix.md
  const [question1, setQuestion1] = useState(initialQuestions[0] || 'Câu hỏi 1 (Tùy chỉnh)');
  const [question2, setQuestion2] = useState(initialQuestions[1] || 'Câu hỏi 2 (Tùy chỉnh)');

  const generatedLink = challengeUrl || `https://quickquiz.app/challenge?pin=${encodeURIComponent(activePin.trim())}`;

  const handleCopyPin = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activePin);
        setCopiedPin(true);
        setTimeout(() => setCopiedPin(false), 2000);
      }
    } catch {
      // Graceful fallback for non-secure / test environments
    }
  };

  const handleShareChallenge = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(generatedLink);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      // Graceful fallback
    }
    onShare?.(generatedLink);
  };

  const handleTriggerRemix = () => {
    setIsRemixExpanded(true);
    onRemix?.({ pin: activePin, questions: [question1, question2] });
  };

  const handleGenerateFreshPin = () => {
    let randomChars = '';
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(2);
      crypto.getRandomValues(bytes);
      randomChars = Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
    } else {
      randomChars = Math.floor(Math.random() * 65536)
        .toString(16)
        .padStart(4, '0')
        .toUpperCase();
    }
    const freshPin = `QQ-${randomChars}`;
    setActivePin(freshPin);
    onRemix?.({ pin: freshPin, questions: [question1, question2] });
  };

  return (
    <div
      role="region"
      aria-label="Thách đấu Ghost Duel và Remix"
      className={`w-full rounded-3xl bg-cyber-violet/95 border border-cyber-border p-5 sm:p-6 shadow-2xl backdrop-blur-md transition-all ${className}`}
    >
      {/* Header with Outcome Badge & PIN */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-cyber-border/70">
        <div className="flex items-center gap-3">
          {/* Outcome Badge */}
          {outcome === 'won' && (
            <div
              data-testid="outcome-badge"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black font-heading bg-[#FFD166]/15 text-[#FFD166] border border-[#FFD166]/40 shadow-sm shadow-[#FFD166]/20"
            >
              <Trophy className="w-3.5 h-3.5 text-[#FFD166]" />
              <span>Chiến Thắng Ghost</span>
            </div>
          )}

          {outcome === 'lost' && (
            <div
              data-testid="outcome-badge"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black font-heading bg-[#FF4757]/15 text-[#FF4757] border border-[#FF4757]/40 shadow-sm shadow-[#FF4757]/20"
            >
              <XCircle className="w-3.5 h-3.5 text-[#FF4757]" />
              <span>Bị Ghost Đánh Bại</span>
            </div>
          )}

          {outcome === 'tied' && (
            <div
              data-testid="outcome-badge"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black font-heading bg-[#FFD166]/15 text-[#FFD166] border border-[#FFD166]/40 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFD166]" />
              <span>Hòa Ghost</span>
            </div>
          )}

          <span className="text-xs text-slate-400 font-mono">vs {ghostName}</span>
        </div>

        {/* Challenge PIN Display & Copy Button */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-deep-space/90 border border-cyber-border font-mono text-sm font-bold text-bright-orange shadow-inner">
            <span className="text-[11px] text-slate-400 font-sans uppercase">PIN:</span>
            <span data-testid="challenge-pin-text" className="text-vivid-orange font-mono tracking-wider">
              {activePin}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyPin}
            aria-label="Sao chép mã PIN thách đấu"
            data-testid="copy-pin-button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-deep-space/80 hover:bg-cyber-violet border border-cyber-border hover:border-vivid-orange/50 text-xs font-bold font-heading text-slate-200 transition-all cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vivid-orange"
          >
            {copiedPin ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#00F5D4]" />
                <span className="text-[#00F5D4]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-300" />
                <span>Copy PIN</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Description / Viral Hook */}
      <div className="my-4">
        <h4 className="text-base sm:text-lg font-bold font-heading text-white">
          Thách Đấu Lại Bạn Bè với Ghost Record
        </h4>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
          Chia sẻ mã PIN hoặc tùy chỉnh nhanh 2 câu hỏi để gửi lời thách đấu ngược lại. Không cần đăng nhập!
        </p>
      </div>

      {/* Action Buttons: Primary Remix CTA + Secondary Share Button */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        {/* Primary CTA: Remix & Thách Đấu Lại */}
        <Button
          variant="cyber-accent"
          size="md"
          icon={<Swords className="w-4 h-4 text-white" />}
          onClick={handleTriggerRemix}
          data-testid="remix-cta-button"
          className="flex-1 sm:flex-none font-heading font-black shadow-lg shadow-vivid-orange/30"
        >
          Remix & Thách Đấu Lại
        </Button>

        {/* Secondary CTA: Chia Sẻ Thách Đấu */}
        <Button
          variant="outline-glow"
          size="md"
          icon={copiedLink ? <Check className="w-4 h-4 text-[#00F5D4]" /> : <Share2 className="w-4 h-4" />}
          onClick={handleShareChallenge}
          data-testid="share-challenge-button"
          className="flex-1 sm:flex-none font-heading font-bold"
        >
          {copiedLink ? 'Đã sao chép link!' : 'Chia Sẻ Thách Đấu'}
        </Button>

        {/* Accordion Toggle indicator */}
        <button
          type="button"
          onClick={() => setIsRemixExpanded((prev) => !prev)}
          aria-expanded={isRemixExpanded}
          aria-controls="remix-accordion-panel"
          data-testid="toggle-remix-accordion"
          className="ml-auto inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors p-2"
        >
          <span>Tùy chỉnh 2 câu</span>
          {isRemixExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Expandable Accordion: Quick 2-Question Remix per ghost-duel-remix.md */}
      {isRemixExpanded && (
        <div
          id="remix-accordion-panel"
          role="region"
          aria-label="Tùy chỉnh câu hỏi Remix"
          data-testid="remix-accordion-panel"
          className="mt-4 pt-4 border-t border-cyber-border/70 space-y-3.5 animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold font-heading text-bright-orange">
              <Sparkles className="w-3.5 h-3.5 text-bright-orange" />
              <span>Tùy Chỉnh Nhanh 2 Câu Hỏi (Remix Pack)</span>
            </div>
            <button
              type="button"
              onClick={handleGenerateFreshPin}
              data-testid="generate-fresh-pin-button"
              className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-300 hover:text-vivid-orange transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Đổi mã PIN mới</span>
            </button>
          </div>

          {/* Question 1 Input */}
          <div className="space-y-1">
            <label htmlFor="remix-q1" className="text-xs font-mono text-slate-300 flex items-center gap-1">
              <span>Câu hỏi 1:</span>
            </label>
            <input
              id="remix-q1"
              type="text"
              maxLength={120}
              value={question1}
              onChange={(e) => setQuestion1(e.target.value)}
              placeholder="Nhập câu hỏi 1 thay thế..."
              className="w-full px-3.5 py-2 rounded-xl bg-deep-space/90 border border-cyber-border focus:border-vivid-orange focus:ring-1 focus:ring-vivid-orange text-xs text-white placeholder-slate-500 font-sans outline-none transition-all"
            />
          </div>

          {/* Question 2 Input */}
          <div className="space-y-1">
            <label htmlFor="remix-q2" className="text-xs font-mono text-slate-300 flex items-center gap-1">
              <span>Câu hỏi 2:</span>
            </label>
            <input
              id="remix-q2"
              type="text"
              maxLength={120}
              value={question2}
              onChange={(e) => setQuestion2(e.target.value)}
              placeholder="Nhập câu hỏi 2 thay thế..."
              className="w-full px-3.5 py-2 rounded-xl bg-deep-space/90 border border-cyber-border focus:border-vivid-orange focus:ring-1 focus:ring-vivid-orange text-xs text-white placeholder-slate-500 font-sans outline-none transition-all"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-slate-400">
              Link thách đấu mới: <code className="text-[#00F5D4] font-mono">{generatedLink}</code>
            </span>
            <Button
              variant="cyber-accent"
              size="sm"
              onClick={() => onRemix?.({ pin: activePin, questions: [question1, question2] })}
              data-testid="apply-remix-button"
              className="font-heading text-xs"
            >
              Lưu & Gửi Thách Đấu
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
