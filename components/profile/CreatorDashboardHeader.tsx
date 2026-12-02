'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Check, PlusCircle, Sparkles, Users, Star, Award } from 'lucide-react';
import { Button, Badge, Card, CardContent } from '@heizdoobert/quickquiz-ui';

export interface CreatorDashboardHeaderProps {
  quizCount: number;
  exporting: boolean;
  exportSuccess: boolean;
  onExport: () => void;
  tier?: string;
  totalPlays?: number;
  avgRating?: number;
  onCreateQuiz?: () => void;
}

export default function CreatorDashboardHeader({
  quizCount,
  exporting,
  exportSuccess,
  onExport,
  tier = 'Cyber Creator',
  totalPlays = 0,
  avgRating = 5.0,
  onCreateQuiz,
}: CreatorDashboardHeaderProps) {
  const handleCreateQuiz = () => {
    if (onCreateQuiz) {
      onCreateQuiz();
    } else {
      window.location.href = '/?create=true#create-quiz-section';
    }
  };

  return (
    <div className="flex flex-col gap-6 mb-8 pb-6 border-b border-cyber-border">
      {/* Top Bar: Back Link & Action CTAs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-neo-mint transition-colors text-xs font-heading font-bold uppercase tracking-wider rounded-lg p-1 -ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-mint"
          aria-label="Quay lại Trang Chủ"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Về Trang Chủ</span>
        </Link>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Export JSON Button */}
          <Button
            type="button"
            variant={exportSuccess ? 'outline-glow' : 'secondary'}
            size="md"
            onClick={onExport}
            loading={exporting}
            icon={
              exportSuccess ? (
                <Check className="w-4 h-4 text-neo-mint" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4 text-bright-orange" aria-hidden="true" />
              )
            }
            className="cursor-pointer active:scale-95"
            aria-label="Sao lưu dữ liệu quiz và lịch sử dưới dạng JSON"
          >
            {exportSuccess ? 'Đã Tải Sao Lưu' : 'Sao Lưu Dữ Liệu'}
          </Button>

          {/* Create Quiz CTA Button */}
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleCreateQuiz}
            icon={<PlusCircle className="w-4 h-4 text-deep-space" aria-hidden="true" />}
            className="cursor-pointer active:scale-95 shadow-[0_0_15px_rgba(255,107,0,0.35)]"
            aria-label="Tạo câu hỏi quiz mới"
          >
            Tạo Quiz Mới
          </Button>
        </div>
      </div>

      {/* Main Title & Description */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-black text-white font-heading tracking-tight">
              Bảng Điều Khiển Creator
            </h1>
            <Badge variant="warning" size="md" className="font-heading font-bold uppercase tracking-wider">
              {tier}
            </Badge>
          </div>
          <p className="text-slate-400 text-sm mt-1.5 leading-relaxed max-w-xl">
            Trung tâm quản lý các gói câu hỏi cộng đồng, theo dõi tiến độ người chơi và kiểm soát hiệu suất sáng tạo của bạn.
          </p>
        </div>
      </div>

      {/* High-level Creator Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-2">
        {/* Tier Status Card */}
        <Card
          variant="interactive"
          padding="sm"
          className="bg-cyber-violet/60 border border-cyber-border hover:border-vivid-orange/40 transition-all rounded-xl"
        >
          <CardContent className="flex items-center gap-3 p-1">
            <div className="p-2.5 rounded-xl bg-vivid-orange/15 border border-vivid-orange/30 text-bright-orange shrink-0">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Hạng Creator</p>
              <p className="font-heading font-bold text-sm sm:text-base text-white tracking-wide">
                {tier}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Total Quizzes Card */}
        <Card
          variant="interactive"
          padding="sm"
          className="bg-cyber-violet/60 border border-cyber-border hover:border-neo-mint/40 transition-all rounded-xl"
        >
          <CardContent className="flex items-center gap-3 p-1">
            <div className="p-2.5 rounded-xl bg-neo-mint/15 border border-neo-mint/30 text-neo-mint shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Tổng Quizzes</p>
              <p className="font-heading font-black text-base sm:text-lg text-white font-mono">
                {quizCount}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Total Plays Card */}
        <Card
          variant="interactive"
          padding="sm"
          className="bg-cyber-violet/60 border border-cyber-border hover:border-electric-indigo/40 transition-all rounded-xl"
        >
          <CardContent className="flex items-center gap-3 p-1">
            <div className="p-2.5 rounded-xl bg-electric-indigo/15 border border-electric-indigo/30 text-electric-indigo shrink-0">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Lượt Chơi</p>
              <p className="font-heading font-black text-base sm:text-lg text-white font-mono">
                {totalPlays.toLocaleString('vi-VN')}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Average Rating Card */}
        <Card
          variant="interactive"
          padding="sm"
          className="bg-cyber-violet/60 border border-cyber-border hover:border-crypto-gold/40 transition-all rounded-xl"
        >
          <CardContent className="flex items-center gap-3 p-1">
            <div className="p-2.5 rounded-xl bg-crypto-gold/15 border border-crypto-gold/30 text-crypto-gold shrink-0">
              <Star className="w-5 h-5 fill-crypto-gold" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Đánh Giá TB</p>
              <p className="font-heading font-black text-base sm:text-lg text-white font-mono">
                {avgRating.toFixed(1)} / 5.0
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Screen Reader Live Status Announcement */}
      <div role="status" aria-live="polite" className="sr-only">
        {exporting
          ? 'Đang chuẩn bị tải về bản sao lưu dữ liệu...'
          : exportSuccess
          ? 'Đã tải xuống bản sao lưu dữ liệu thành công.'
          : ''}
      </div>
    </div>
  );
}
