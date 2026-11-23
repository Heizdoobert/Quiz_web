import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Sidebar from '../Sidebar';
import { UserStats, HistoryItem } from '@/lib/types';

describe('Sidebar component', () => {
  const mockStats: UserStats = {
    score: 120,
    streak: 4,
    bestStreak: 7,
    accuracy: 85,
    totalAnswered: 20,
  };

  const mockHistory: HistoryItem[] = [
    { questionId: 'q-1', prompt: 'Thủ đô của Việt Nam là gì?', isCorrect: true, userChoice: 'Hà Nội' },
    { questionId: 'q-2', prompt: 'Hành tinh nào gần Mặt Trời nhất?', isCorrect: false, userChoice: 'Sao Hỏa' },
  ];

  it('renders live scoreboard header with active orange indicator and LIVE badge', () => {
    const onOpenReview = vi.fn();
    render(<Sidebar stats={mockStats} history={mockHistory} onOpenReview={onOpenReview} />);

    expect(screen.getByText('Bảng Điểm Trực Tiếp')).toBeDefined();
    expect(screen.getByText('LIVE')).toBeDefined();
  });

  it('displays user statistics accurately in StatsPanel', () => {
    const onOpenReview = vi.fn();
    render(<Sidebar stats={mockStats} history={mockHistory} onOpenReview={onOpenReview} />);

    expect(screen.getByText('120')).toBeDefined();
    expect(screen.getByText('4')).toBeDefined();
    expect(screen.getByText('85%')).toBeDefined();
    expect(screen.getByText('Best: 7')).toBeDefined();
    expect(screen.getByText('20 total')).toBeDefined();
  });

  it('displays history items and triggers review callback', () => {
    const onOpenReview = vi.fn();
    render(<Sidebar stats={mockStats} history={mockHistory} onOpenReview={onOpenReview} />);

    expect(screen.getByText('Thủ đô của Việt Nam là gì?')).toBeDefined();
    expect(screen.getByText('Hành tinh nào gần Mặt Trời nhất?')).toBeDefined();
    expect(screen.getByText('PASS')).toBeDefined();
    expect(screen.getByText('FAIL')).toBeDefined();

    const reviewBtn = screen.getByRole('button', { name: /Review All/i });
    fireEvent.click(reviewBtn);
    expect(onOpenReview).toHaveBeenCalledTimes(1);
  });

  it('renders safely when stats is null or undefined without throwing', () => {
    const onOpenReview = vi.fn();
    const { rerender } = render(<Sidebar stats={null} history={[]} onOpenReview={onOpenReview} />);

    // Default destructured stats should be 0
    expect(screen.getByText('0%')).toBeDefined();
    expect(screen.getByText('Best: 0')).toBeDefined();
    expect(screen.getByText('0 total')).toBeDefined();

    rerender(<Sidebar stats={undefined} history={[]} onOpenReview={onOpenReview} />);
    expect(screen.getByText('0%')).toBeDefined();
  });
});
