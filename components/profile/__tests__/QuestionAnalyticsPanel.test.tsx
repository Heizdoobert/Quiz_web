import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, cleanup } from '@testing-library/react';
import { QuestionAnalyticsPanel } from '../QuestionAnalyticsPanel';
import * as usersActions from '@/lib/actions/users';

vi.mock('@/lib/actions/users', () => ({
  getQuestionAnalytics: vi.fn(),
}));

const mockAnalytics = [
  {
    question_id: 'q1',
    prompt: 'Ethereum ra mắt vào năm nào?',
    play_count: 100,
    accuracy_rate: 85.5,
  },
  {
    question_id: 'q2',
    prompt: 'Cơ chế đồng thuận của Bitcoin là gì?',
    play_count: 50,
    accuracy_rate: 42.0,
  },
];

describe('QuestionAnalyticsPanel Component', () => {
  beforeEach(() => {
    vi.mocked(usersActions.getQuestionAnalytics).mockReset();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders empty state when analytics list is empty', () => {
    render(<QuestionAnalyticsPanel initialData={[]} />);

    expect(screen.getByText('Chưa Có Dữ Liệu Phân Tích')).toBeDefined();
  });

  it('renders question analytics list with prompt and accuracy badge', () => {
    render(<QuestionAnalyticsPanel initialData={mockAnalytics} />);

    expect(screen.getByText('Ethereum ra mắt vào năm nào?')).toBeDefined();
    expect(screen.getByText('Cơ chế đồng thuận của Bitcoin là gì?')).toBeDefined();
    expect(screen.getAllByText('85.5%').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('42.0%').length).toBeGreaterThanOrEqual(1);
  });

  it('renders accessible progress bars with correct attributes', () => {
    render(<QuestionAnalyticsPanel initialData={mockAnalytics} />);

    const progressbars = screen.getAllByRole('progressbar');
    expect(progressbars.length).toBe(2);

    expect(progressbars[0].getAttribute('aria-valuenow')).toBe('86');
    expect(progressbars[0].getAttribute('aria-valuemin')).toBe('0');
    expect(progressbars[0].getAttribute('aria-valuemax')).toBe('100');
    expect(progressbars[0].getAttribute('aria-label')).toBe('Tỉ lệ đúng: 85.5%');

    expect(progressbars[1].getAttribute('aria-valuenow')).toBe('42');
    expect(progressbars[1].getAttribute('aria-valuemin')).toBe('0');
    expect(progressbars[1].getAttribute('aria-valuemax')).toBe('100');
  });

  it('displays accurate plays, correct answers, and dispute metrics', () => {
    render(<QuestionAnalyticsPanel initialData={mockAnalytics} />);

    // Total attempts across questions
    expect(screen.getByText('150')).toBeDefined();

    // Question 1: 100 plays, 86 correct
    expect(screen.getByText('86/100 đúng')).toBeDefined();
    // Question 2: 50 plays, 21 correct
    expect(screen.getByText('21/50 đúng')).toBeDefined();
  });

  it('loads data asynchronously when initialData is not provided', async () => {
    vi.mocked(usersActions.getQuestionAnalytics).mockResolvedValue({
      success: true,
      data: mockAnalytics,
    });

    render(<QuestionAnalyticsPanel />);

    expect(screen.getByRole('status')).toBeDefined();

    await waitFor(() => {
      expect(screen.getByText('Ethereum ra mắt vào năm nào?')).toBeDefined();
    });
  });
});
