'use client';

import React from 'react';
import Link from 'next/link';
import { ClientQuestion } from '@/lib/types';
import { CheckCircle2, Clock, AlertTriangle, ListChecks, Users, Eye, Edit3 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, Badge, Button } from '@heizdoobert/quickquiz-ui';

export interface CreatorQuizCardProps {
  quiz: ClientQuestion;
  onView?: (quiz: ClientQuestion) => void;
  onEdit?: (quiz: ClientQuestion) => void;
}

export default function CreatorQuizCard({ quiz, onView, onEdit }: CreatorQuizCardProps) {
  const getCategoryStyles = (category?: string) => {
    const cat = category?.toLowerCase() || '';
    if (cat.includes('defi')) {
      return 'bg-cat-defi/15 text-cat-defi border-cat-defi/30';
    }
    if (cat.includes('nft')) {
      return 'bg-cat-nft/15 text-cat-nft border-cat-nft/30';
    }
    if (cat.includes('l1') || cat.includes('layer')) {
      return 'bg-cat-l1/15 text-cat-l1 border-cat-l1/30';
    }
    return 'bg-electric-indigo/15 text-electric-indigo border-electric-indigo/30';
  };

  const renderStatusBadge = (status?: ClientQuestion['status']) => {
    switch (status) {
      case 'verified':
        return (
          <Badge variant="success" size="sm" className="font-heading font-bold text-[10px] gap-1">
            <CheckCircle2 className="w-3 h-3 text-neo-mint" aria-hidden="true" />
            Đã Duyệt
          </Badge>
        );
      case 'quarantined':
      case 'rejected':
        return (
          <Badge variant="danger" size="sm" className="font-heading font-bold text-[10px] gap-1">
            <AlertTriangle className="w-3 h-3 text-pop-coral" aria-hidden="true" />
            {status === 'quarantined' ? 'Cách Ly' : 'Từ Chối'}
          </Badge>
        );
      case 'pending':
      default:
        return (
          <Badge variant="warning" size="sm" className="font-heading font-bold text-[10px] gap-1">
            <Clock className="w-3 h-3 text-crypto-gold" aria-hidden="true" />
            Chờ Duyệt
          </Badge>
        );
    }
  };

  const formattedDate = quiz.created_at
    ? new Date(quiz.created_at).toLocaleDateString('vi-VN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  const playCount =
    (quiz as unknown as { play_count?: number; plays?: number }).play_count ??
    (quiz as unknown as { play_count?: number; plays?: number }).plays ??
    0;
  const optionsCount = quiz.options?.length || 0;

  const handleView = () => {
    if (onView) {
      onView(quiz);
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(quiz);
    }
  };

  return (
    <li className="list-none h-full">
      <Card
        variant="interactive"
        padding="md"
        className="h-full flex flex-col justify-between rounded-2xl border border-cyber-border bg-cyber-violet/50 hover:bg-cyber-violet/80 hover:border-vivid-orange/50 transition-all group focus-within:ring-2 focus-within:ring-neo-mint"
      >
        <div>
          <CardHeader className="flex flex-row items-center justify-between gap-2 mb-3 pb-0">
            <span
              className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-heading font-bold uppercase tracking-wider ${getCategoryStyles(
                quiz.category
              )}`}
            >
              {quiz.category || 'Chung'}
            </span>
            {renderStatusBadge(quiz.status)}
          </CardHeader>

          <CardContent className="space-y-3">
            <CardTitle as="h3" className="text-white font-medium text-sm leading-relaxed line-clamp-3 group-hover:text-slate-100 transition-colors">
              {quiz.prompt}
            </CardTitle>

            {/* Quick Metrics: Options & Play Count */}
            <div className="flex items-center gap-2 flex-wrap pt-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-deep-space/80 border border-cyber-border font-mono text-[11px] text-slate-300">
                <ListChecks className="w-3.5 h-3.5 text-neo-mint" aria-hidden="true" />
                <span>{optionsCount} Lựa chọn</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-deep-space/80 border border-cyber-border font-mono text-[11px] text-slate-300">
                <Users className="w-3.5 h-3.5 text-bright-orange" aria-hidden="true" />
                <span>{playCount} Lượt chơi</span>
              </span>
            </div>
          </CardContent>
        </div>

        {/* Card Footer: Date & Actions */}
        <CardFooter className="flex flex-col gap-3 pt-3.5 border-t border-cyber-border/70 mt-3">
          <div className="flex items-center justify-between w-full text-xs">
            {formattedDate && (
              <span className="text-[11px] text-slate-500 font-medium">
                {formattedDate}
              </span>
            )}
            <span className="text-[10px] font-mono text-slate-500 ml-auto">
              ID: {quiz.id?.slice(0, 8)}
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 w-full">
            {onView ? (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleView}
                icon={<Eye className="w-3.5 h-3.5" aria-hidden="true" />}
                className="cursor-pointer text-xs"
              >
                Xem
              </Button>
            ) : (
              <Link href={`/q/${quiz.id}`} className="inline-block">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  icon={<Eye className="w-3.5 h-3.5" aria-hidden="true" />}
                  className="cursor-pointer text-xs"
                >
                  Xem
                </Button>
              </Link>
            )}

            <Button
              type="button"
              variant="outline-glow"
              size="sm"
              onClick={handleEdit}
              icon={<Edit3 className="w-3.5 h-3.5" aria-hidden="true" />}
              className="cursor-pointer text-xs"
              aria-label={`Chỉnh sửa câu hỏi ${quiz.id}`}
            >
              Chỉnh sửa
            </Button>
          </div>
        </CardFooter>
      </Card>
    </li>
  );
}
