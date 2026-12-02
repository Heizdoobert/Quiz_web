'use client';

import React, { useEffect, useState } from 'react';
import { getQuestionAnalytics, QuestionAnalytics } from '@/lib/actions/users';
import { Loader2, Users, Target, CheckCircle2, AlertTriangle, BarChart3, HelpCircle } from 'lucide-react';
import { Card, CardContent, Badge } from '@heizdoobert/quickquiz-ui';

export interface QuestionAnalyticsPanelProps {
  initialData?: QuestionAnalytics[];
}

export function QuestionAnalyticsPanel({ initialData }: QuestionAnalyticsPanelProps) {
  const [analytics, setAnalytics] = useState<QuestionAnalytics[]>(initialData || []);
  const [loading, setLoading] = useState<boolean>(!initialData);

  useEffect(() => {
    if (initialData) {
      setAnalytics(initialData);
      setLoading(false);
      return;
    }

    let isMounted = true;
    async function load() {
      try {
        const res = await getQuestionAnalytics();
        if (isMounted) {
          if (res.success && res.data) {
            setAnalytics(res.data);
          }
          setLoading(false);
        }
      } catch {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    load();

    return () => {
      isMounted = false;
    };
  }, [initialData]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-400" role="status">
        <Loader2 className="w-8 h-8 text-bright-orange animate-spin" aria-hidden="true" />
        <span className="text-sm font-heading font-medium tracking-wide">
          Đang tải dữ liệu phân tích...
        </span>
      </div>
    );
  }

  if (analytics.length === 0) {
    return (
      <Card
        variant="default"
        padding="lg"
        className="text-center bg-cyber-violet/30 border border-cyber-border rounded-2xl max-w-xl mx-auto py-12"
      >
        <CardContent className="flex flex-col items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyber-violet border border-cyber-border text-slate-400">
            <HelpCircle className="w-8 h-8" aria-hidden="true" />
          </div>
          <h3 className="text-base font-heading font-bold text-white">Chưa Có Dữ Liệu Phân Tích</h3>
          <p className="text-slate-400 text-sm max-w-md leading-relaxed">
            Chưa có thông số cho câu hỏi nào. Hãy tạo các câu hỏi mới và đợi người chơi khác tham gia trả lời!
          </p>
        </CardContent>
      </Card>
    );
  }

  // Calculate summary metrics
  const totalAttempts = analytics.reduce((acc, q) => acc + (q.play_count || 0), 0);
  const avgAccuracy =
    analytics.length > 0
      ? analytics.reduce((acc, q) => acc + Number(q.accuracy_rate || 0), 0) / analytics.length
      : 0;

  return (
    <div className="space-y-6">
      {/* Panel Overview Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-cyber-violet/50 border border-cyber-border">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-vivid-orange/15 border border-vivid-orange/30 text-bright-orange">
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading font-bold text-base text-white">
              Phân Tích Hiệu Suất Câu Hỏi
            </h3>
            <p className="text-xs text-slate-400">
              {analytics.length} câu hỏi được theo dõi bởi hệ thống
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-deep-space border border-cyber-border">
            <span className="text-slate-400">Tổng lượt trả lời:</span>
            <span className="font-bold text-white">{totalAttempts.toLocaleString('vi-VN')}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-deep-space border border-cyber-border">
            <span className="text-slate-400">Độ chính xác TB:</span>
            <span className="font-bold text-neo-mint">{avgAccuracy.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* List of Analyzed Questions */}
      <div className="space-y-4">
        {analytics.map((stat) => {
          const accuracy = Number(stat.accuracy_rate) || 0;
          const attempts = stat.play_count || 0;
          const correctAnswers = Math.round(attempts * (accuracy / 100));
          const disputeCount = (stat as unknown as { dispute_count?: number }).dispute_count ?? 0;

          // Accuracy badge color
          const badgeVariant = accuracy >= 70 ? 'success' : accuracy >= 40 ? 'warning' : 'danger';

          return (
            <Card
              key={stat.question_id}
              variant="interactive"
              padding="md"
              className="bg-cyber-violet/40 border border-cyber-border hover:border-vivid-orange/40 transition-all rounded-xl"
            >
              <CardContent className="space-y-4">
                {/* Question Prompt */}
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-medium text-white text-sm sm:text-base leading-snug line-clamp-2">
                    {stat.prompt}
                  </h4>
                  <Badge variant={badgeVariant} size="sm" className="font-mono font-bold shrink-0">
                    {accuracy.toFixed(1)}%
                  </Badge>
                </div>

                {/* Cyber Progress Bar for Success Rate */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-heading font-medium tracking-wide">
                      Tỉ Lệ Trả Lời Đúng
                    </span>
                    <span className="font-mono font-bold text-slate-200">
                      {correctAnswers}/{attempts} đúng
                    </span>
                  </div>

                  <div className="relative w-full h-2.5 rounded-full bg-deep-space/90 border border-cyber-border overflow-hidden">
                    <div
                      role="progressbar"
                      aria-valuenow={Math.round(accuracy)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Tỉ lệ đúng: ${accuracy.toFixed(1)}%`}
                      style={{ width: `${Math.min(100, Math.max(0, accuracy))}%` }}
                      className="h-full rounded-full bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange transition-all duration-500 shadow-[0_0_10px_rgba(255,107,0,0.5)]"
                    />
                  </div>
                </div>

                {/* Metrics Breakdown Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-cyber-border/60 text-xs">
                  {/* Total Attempts */}
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-deep-space/60 border border-cyber-border/60">
                    <Users className="w-4 h-4 text-neon-cyan shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-slate-400 font-medium">Lượt Trả Lời</p>
                      <p className="font-mono font-bold text-white">{attempts.toLocaleString('vi-VN')}</p>
                    </div>
                  </div>

                  {/* Correct Answers */}
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-deep-space/60 border border-cyber-border/60">
                    <CheckCircle2 className="w-4 h-4 text-neo-mint shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-slate-400 font-medium">Trả Lời Đúng</p>
                      <p className="font-mono font-bold text-white">{correctAnswers.toLocaleString('vi-VN')}</p>
                    </div>
                  </div>

                  {/* Accuracy Rate */}
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-deep-space/60 border border-cyber-border/60">
                    <Target className="w-4 h-4 text-crypto-gold shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-slate-400 font-medium">Độ Chính Xác</p>
                      <p className="font-mono font-bold text-white">{accuracy.toFixed(1)}%</p>
                    </div>
                  </div>

                  {/* Dispute Count */}
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-deep-space/60 border border-cyber-border/60">
                    <AlertTriangle className="w-4 h-4 text-pop-coral shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-slate-400 font-medium">Phản Ánh</p>
                      <p className="font-mono font-bold text-white">{disputeCount}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionAnalyticsPanel;
