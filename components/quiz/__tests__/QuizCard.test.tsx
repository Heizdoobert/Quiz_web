import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import QuizCard from '../QuizCard';
import { ClientQuestion, AnswerSubmissionResult } from '@/lib/types';

let mockReducedMotion = false;

// Mock dependencies
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual<typeof import('framer-motion')>('framer-motion');
  return {
    ...actual,
    useReducedMotion: () => mockReducedMotion,
  };
});

vi.mock('use-sound', () => ({
  default: () => [vi.fn()],
}));

vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

vi.mock('../CommunityDiscussion', () => ({
  CommunityDiscussion: () => <div data-testid="mock-community-discussion" />,
}));

const mockQuestion: ClientQuestion = {
  id: 'q-456',
  prompt: 'Mặt trời mọc ở hướng nào?',
  options: ['Đông', 'Tây', 'Nam', 'Bắc'],
  category: 'Khoa Học',
};

const mockCorrectResult: AnswerSubmissionResult = {
  isCorrect: true,
  correctIndex: 0,
  explanation: 'Mặt trời mọc ở hướng Đông do chiều tự quay của Trái Đất.',
  recorded: true,
};

const mockIncorrectResult: AnswerSubmissionResult = {
  isCorrect: false,
  correctIndex: 0,
  explanation: 'Mặt trời mọc ở hướng Đông do chiều tự quay của Trái Đất.',
  recorded: true,
};

describe('QuizCard Component', () => {
  const defaultProps = {
    question: mockQuestion,
    isFlipped: false,
    timeLeft: 15,
    result: null,
    stats: { score: 10, streak: 3 },
    onSelectAnswer: vi.fn(),
    onNextQuestion: vi.fn(),
    onOpenTimerSettings: vi.fn(),
    onUse5050: vi.fn(),
    onUseSkip: vi.fn(),
    fiftyFiftyUsed: false,
    skipUsed: false,
    eliminatedIndices: [],
    isSubmitting: false,
    onAddQuestionClick: vi.fn(),
    onOpenDispute: vi.fn(),
    isUnlocked: true,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockReducedMotion = false;
  });

  it('renders empty state when question is null and handles add question CTA', () => {
    render(<QuizCard {...defaultProps} question={null} />);

    expect(screen.getByText('No Quiz Questions Yet')).toBeDefined();
    const addBtn = screen.getByRole('button', { name: /add first question/i });
    expect(addBtn).toBeDefined();

    fireEvent.click(addBtn);
    expect(defaultProps.onAddQuestionClick).toHaveBeenCalledTimes(1);
  });

  it('renders front question face when isFlipped is false', () => {
    render(<QuizCard {...defaultProps} isFlipped={false} />);

    const frontFace = screen.getByTestId('quiz-card-front');
    expect(frontFace).toBeDefined();
    expect(frontFace.getAttribute('inert')).toBeNull();

    expect(screen.getByText('Mặt trời mọc ở hướng nào?')).toBeDefined();
    expect(within(frontFace).getByText('Đông')).toBeDefined();
  });

  it('renders back answer face when isFlipped is true with correct result', () => {
    render(
      <QuizCard
        {...defaultProps}
        isFlipped={true}
        result={mockCorrectResult}
      />
    );

    const backFace = screen.getByTestId('quiz-card-back');
    expect(backFace).toBeDefined();
    expect(backFace.getAttribute('inert')).toBeNull();

    // Verify Result Banner for Correct Answer
    expect(within(backFace).getByText('Correct! Well Done!')).toBeDefined();
    expect(within(backFace).getByText('+1 Score point')).toBeDefined();

    // Verify Correct Answer & Explanation
    expect(within(backFace).getByText('Correct Answer:')).toBeDefined();
    expect(within(backFace).getByText('A: Đông')).toBeDefined();
    expect(within(backFace).getByText('Mặt trời mọc ở hướng Đông do chiều tự quay của Trái Đất.')).toBeDefined();

    // Verify Next Question Button with Enter shortcut badge
    const nextBtn = within(backFace).getByRole('button', { name: /next question/i });
    expect(nextBtn).toBeDefined();
    expect(within(backFace).getByText('Enter ↵')).toBeDefined();

    fireEvent.click(nextBtn);
    expect(defaultProps.onNextQuestion).toHaveBeenCalledTimes(1);
  });

  it('renders back answer face with incorrect banner styling when result is wrong', () => {
    render(
      <QuizCard
        {...defaultProps}
        isFlipped={true}
        result={mockIncorrectResult}
      />
    );

    const backFace = screen.getByTestId('quiz-card-back');
    expect(within(backFace).getByText('Incorrect! Keep Going!')).toBeDefined();
    expect(within(backFace).getByText('Streak reset to 0')).toBeDefined();
  });

  it('triggers onNextQuestion when pressing Enter on the window while back face is active', () => {
    render(
      <QuizCard
        {...defaultProps}
        isFlipped={true}
        result={mockCorrectResult}
      />
    );

    fireEvent.keyDown(window, { key: 'Enter', code: 'Enter' });
    expect(defaultProps.onNextQuestion).toHaveBeenCalledTimes(1);
  });

  it('handles dispute modal trigger if onOpenDispute is provided', () => {
    render(
      <QuizCard
        {...defaultProps}
        isFlipped={true}
        result={mockCorrectResult}
      />
    );

    const disputeBtn = screen.getByRole('button', { name: /dispute question/i });
    expect(disputeBtn).toBeDefined();

    fireEvent.click(disputeBtn);
    expect(defaultProps.onOpenDispute).toHaveBeenCalledTimes(1);
  });

  it('respects prefers-reduced-motion by avoiding 3D transform classes', () => {
    mockReducedMotion = true;

    const { container } = render(
      <QuizCard
        {...defaultProps}
        isFlipped={true}
        result={mockCorrectResult}
      />
    );

    // Outer container should not have perspective-1000
    const outer = container.firstChild as HTMLElement;
    expect(outer.className).not.toContain('perspective-1000');

    // Front face should have opacity-0 pointer-events-none when isFlipped
    const front = screen.getByTestId('quiz-card-front');
    expect(front.className).toContain('opacity-0');
    expect(front.className).toContain('pointer-events-none');

    // Back face should have opacity-100 and no rotate-y-180
    const back = screen.getByTestId('quiz-card-back');
    expect(back.className).toContain('opacity-100');
    expect(back.className).not.toContain('rotate-y-180');
  });
});
