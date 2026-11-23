'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Zap, PlusCircle, Swords, Ghost, CheckCircle2, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { Button, Card, CardContent, Badge } from '@heizdoobert/quickquiz-ui';

interface HomeHeroProps {
  onPlayClick?: () => void;
  onCreateQuizClick?: () => void;
}

export default function HomeHero({ onPlayClick, onCreateQuizClick }: HomeHeroProps) {
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);

  useEffect(() => {
    if (isValidating) {
      const t = setTimeout(() => setIsValidating(false), 3000);
      return () => clearTimeout(t);
    }
  }, [isValidating]);

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Sanitize: alphanumeric only, max 6 characters, uppercase
    const cleaned = raw.replace(/[^a-zA-Z0-9]/g, '').slice(0, 6).toUpperCase();
    setPin(cleaned);
    setPinError(null);
  };

  const handleJoinChallenge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length !== 6) {
      setPinError('Mã PIN thách đấu phải gồm đúng 6 ký tự.');
      return;
    }

    setIsValidating(true);
    setPinError(null);

    try {
      // Navigate to challenge room with PIN
      router.push(`/challenge?pin=${encodeURIComponent(pin)}`);
    } catch {
      setPinError('Không thể kết nối phòng thách đấu. Vui lòng thử lại.');
      setIsValidating(false);
    }
  };

  const scrollToQuiz = () => {
    if (onPlayClick) {
      onPlayClick();
      return;
    }
    const el = document.getElementById('quiz-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCreateQuiz = () => {
    if (onCreateQuizClick) {
      onCreateQuizClick();
      return;
    }
    const el = document.getElementById('custom-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isPinComplete = pin.length === 6;

  return (
    <section className="w-full flex flex-col items-center text-center py-6 sm:py-10 px-4 max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-fade-in">
      {/* Top Tagline Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-vivid-orange/15 border border-vivid-orange/40 shadow-[0_0_15px_rgba(255,107,0,0.25)]">
        <Sparkles className="w-4 h-4 text-bright-orange animate-pulse" />
        <span className="font-heading font-black text-xs uppercase tracking-widest text-bright-orange">
          Đấu Trường Trivia Trực Tuyến #1
        </span>
      </div>

      {/* Hero Russo One Heading with Vivid Orange Gradient */}
      <div className="space-y-3">
        <h1
          className="font-russo font-black text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange bg-clip-text text-transparent drop-shadow-sm select-none"
          style={{ fontFamily: "'Russo One', var(--font-heading), sans-serif" }}
        >
          QUICK QUIZ
        </h1>
        <p className="font-heading font-bold text-lg sm:text-2xl text-slate-200 tracking-wide">
          ĐẤU TRÍ THẦN TỐC — BỨT PHÁ GIỚI HẠN
        </p>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Thử thách kiến thức trivia đa chủ đề, duy trì chuỗi thắng bùng nổ, leo bảng xếp hạng toàn cầu
          và đối đầu bạn bè qua chế độ <span className="text-bright-orange font-bold">Ghost Duel</span> thời gian thực.
        </p>
      </div>

      {/* High-Energy Call-To-Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full pt-1">
        <Button
          variant="primary"
          size="lg"
          onClick={scrollToQuiz}
          icon={<Zap className="w-5 h-5 fill-white text-white" />}
          className="font-heading font-black uppercase tracking-wider text-sm sm:text-base px-6 sm:px-8 py-3 shadow-[0_0_24px_rgba(255,107,0,0.45)] hover:shadow-[0_0_32px_rgba(255,107,0,0.6)] transform hover:-translate-y-0.5 transition-all"
        >
          Chơi Ngay
        </Button>

        <Button
          variant="outline-glow"
          size="lg"
          onClick={scrollToCreateQuiz}
          icon={<PlusCircle className="w-5 h-5 text-bright-orange" />}
          className="font-heading font-black uppercase tracking-wider text-sm sm:text-base px-6 sm:px-8 py-3"
        >
          Tạo Quiz
        </Button>
      </div>

      {/* Ghost PIN Entry Bar with Instant Validation Feedback */}
      <div className="w-full max-w-xl mx-auto pt-2">
        <Card
          variant="glass"
          padding="md"
          className="bg-cyber-violet/90 border border-cyber-border/90 hover:border-vivid-orange/50 shadow-2xl backdrop-blur-xl rounded-2xl transition-all"
        >
          <CardContent className="space-y-4">
            {/* Bar Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-vivid-orange/20 border border-vivid-orange/40 text-bright-orange">
                  <Ghost className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <h2 className="text-xs sm:text-sm font-black font-heading text-white tracking-wide uppercase">
                    Ghost Duel Challenge PIN
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Nhập mã PIN 6 ký tự để tham gia đấu đối kháng
                  </p>
                </div>
              </div>
              <Badge variant="warning" size="sm" className="font-mono text-[10px] bg-vivid-orange/20 text-bright-orange border-vivid-orange/40 font-bold">
                6 KÝ TỰ
              </Badge>
            </div>

            {/* PIN Form Input Group */}
            <form onSubmit={handleJoinChallenge} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative flex-1">
                <input
                  type="text"
                  inputMode="text"
                  maxLength={6}
                  value={pin}
                  onChange={handlePinChange}
                  placeholder="VÍ DỤ: 849201"
                  aria-label="Mã PIN thách đấu 6 ký tự"
                  className={`w-full px-4 py-2.5 rounded-xl bg-cyber-violet-light/70 border text-white font-mono font-black text-center sm:text-left text-sm tracking-widest placeholder:text-slate-500 placeholder:tracking-normal outline-none transition-all focus:ring-2 ${
                    isPinComplete
                      ? 'border-neo-mint/80 focus:ring-neo-mint/50 shadow-[0_0_12px_rgba(0,245,212,0.25)]'
                      : pin.length > 0
                      ? 'border-bright-orange/70 focus:ring-bright-orange/40'
                      : 'border-cyber-border focus:border-vivid-orange focus:ring-vivid-orange/30'
                  }`}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] text-slate-400 pointer-events-none">
                  {pin.length}/6
                </span>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={!isPinComplete || isValidating}
                loading={isValidating}
                icon={<Swords className="w-4 h-4" />}
                className="font-heading font-black text-xs uppercase tracking-wider shrink-0 py-2.5 px-5 shadow-md shadow-vivid-orange/30"
              >
                Vào Thách Đấu
              </Button>
            </form>

            {/* Instant Validation Feedback Indicator */}
            <div className="flex items-center gap-1.5 text-xs text-left min-h-5" aria-live="polite">
              {pinError ? (
                <div className="flex items-center gap-1.5 text-pop-coral font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{pinError}</span>
                </div>
              ) : isPinComplete ? (
                <div className="flex items-center gap-1.5 text-neo-mint font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Mã PIN hợp lệ! Sẵn sàng vào thách đấu.</span>
                </div>
              ) : pin.length > 0 ? (
                <div className="flex items-center gap-1.5 text-bright-orange font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Đang nhập mã PIN (còn thiếu {6 - pin.length} ký tự).</span>
                </div>
              ) : (
                <span className="text-slate-500 text-[11px]">
                  Mời nhập mã PIN gồm đúng 6 ký tự để tranh tài trực tiếp.
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
