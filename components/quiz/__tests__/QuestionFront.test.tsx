import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import QuestionFront from '../QuestionFront';
import { ClientQuestion } from '@/lib/types';

const mockQuestion: ClientQuestion = {
  id: 'q-123',
  prompt: 'Thủ đô của Việt Nam là gì?',
  options: ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Huế'],
  category: 'Địa Lý',
};

describe('QuestionFront Component', () => {
  const defaultProps = {
    question: mockQuestion,
    timeLeft: 20,
    onSelectAnswer: vi.fn(),
    onOpenTimerSettings: vi.fn(),
    onUse5050: vi.fn(),
    onUseSkip: vi.fn(),
    fiftyFiftyUsed: false,
    skipUsed: false,
    eliminatedIndices: [],
    isSubmitting: false,
    isFlipped: false,
    isUnlocked: true,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders question prompt, category badge, and 4 option buttons in idle state', () => {
    render(<QuestionFront {...defaultProps} />);

    expect(screen.getByText('Thủ đô của Việt Nam là gì?')).toBeDefined();
    expect(screen.getByText('Địa Lý')).toBeDefined();

    const options = screen.getAllByRole('radio');
    expect(options).toHaveLength(4);

    // Verify option text and letters
    expect(screen.getByText('Hà Nội')).toBeDefined();
    expect(screen.getByText('TP. Hồ Chí Minh')).toBeDefined();
    expect(screen.getByText('Đà Nẵng')).toBeDefined();
    expect(screen.getByText('Huế')).toBeDefined();

    // Idle styling check
    const firstOption = options[0];
    expect(firstOption.className).toContain('bg-[#131428]/80');
    expect(firstOption.className).toContain('border-cyber-border');
    expect(firstOption.className).toContain('hover:border-vivid-orange/70');
    expect(firstOption.className).toContain('hover:bg-vivid-orange/10');
    expect(firstOption.className).toContain('hover:shadow-[0_0_12px_rgba(255,107,0,0.25)]');
  });

  it('calls onSelectAnswer when an option button is clicked', () => {
    render(<QuestionFront {...defaultProps} />);

    const options = screen.getAllByRole('radio');
    fireEvent.click(options[0]);

    expect(defaultProps.onSelectAnswer).toHaveBeenCalledTimes(1);
    expect(defaultProps.onSelectAnswer).toHaveBeenCalledWith(0);
  });

  it('renders selected and submitting state with vivid orange gradient and loader', () => {
    const { rerender } = render(<QuestionFront {...defaultProps} isSubmitting={false} />);

    const options = screen.getAllByRole('radio');
    fireEvent.click(options[1]); // Click option B
    expect(defaultProps.onSelectAnswer).toHaveBeenCalledWith(1);

    // Now re-render with isSubmitting=true
    rerender(<QuestionFront {...defaultProps} isSubmitting={true} />);

    const updatedOptions = screen.getAllByRole('radio');
    const selectedBtn = updatedOptions[1];

    // Selected & Submitting styles
    expect(selectedBtn.className).toContain('bg-linear-to-r');
    expect(selectedBtn.className).toContain('from-bright-orange');
    expect(selectedBtn.className).toContain('via-vivid-orange');
    expect(selectedBtn.className).toContain('to-deep-orange');
    expect(selectedBtn.className).toContain('cursor-wait');

    // Other options should be disabled
    const nonSelectedBtn = updatedOptions[0];
    expect(nonSelectedBtn.className).toContain('opacity-60');
    expect(nonSelectedBtn.className).toContain('cursor-not-allowed');
  });

  it('renders eliminated options (50:50) with reduced opacity and line-through', () => {
    render(
      <QuestionFront
        {...defaultProps}
        eliminatedIndices={[1, 3]} // Eliminate options B and D
      />
    );

    const options = screen.getAllByRole('radio');
    const optionB = options[1];
    const optionD = options[3];

    // Check eliminated styles
    expect(optionB.className).toContain('opacity-20');
    expect(optionB.className).toContain('bg-deep-space');
    expect(optionB.className).toContain('cursor-not-allowed');
    expect(optionB.className).toContain('pointer-events-none');
    expect(optionB.className).toContain('line-through');

    expect(optionD.className).toContain('line-through');
    expect(optionB.hasAttribute('disabled')).toBe(true);
    expect(optionD.hasAttribute('disabled')).toBe(true);

    // Clicking eliminated option should not trigger onSelectAnswer
    fireEvent.click(optionB);
    expect(defaultProps.onSelectAnswer).not.toHaveBeenCalled();
  });

  it('displays normal countdown timer badge when timeLeft > 5', () => {
    render(<QuestionFront {...defaultProps} timeLeft={12} />);

    const timer = screen.getByRole('timer');
    expect(timer).toBeDefined();
    expect(timer.getAttribute('aria-label')).toBe('Time remaining: 12 seconds');
    expect(timer.getAttribute('aria-live')).toBeNull();
    expect(timer.getAttribute('aria-atomic')).toBeNull();
    expect(timer.className).toContain('bg-deep-space/80');
    expect(timer.className).toContain('border-cyber-border');
    expect(screen.getByText('00:12')).toBeDefined();
  });

  it('shifts countdown timer dynamically to pop-coral warning when timeLeft <= 5', () => {
    render(<QuestionFront {...defaultProps} timeLeft={4} />);

    const timer = screen.getByRole('timer');
    expect(timer.getAttribute('aria-label')).toBe('Time remaining: 4 seconds');

    // Warning alert styles
    expect(timer.className).toContain('text-pop-coral');
    expect(timer.className).toContain('border-pop-coral/70');
    expect(timer.className).toContain('bg-pop-coral/15');
    expect(timer.className).toContain('animate-pulse');

    const timeSpan = screen.getByText('00:04');
    expect(timeSpan.className).toContain('text-pop-coral');
    expect(timeSpan.className).toContain('font-black');
  });

  it('handles power-up buttons (50:50 and Skip)', () => {
    const { rerender } = render(<QuestionFront {...defaultProps} />);

    const fiftyBtn = screen.getByRole('button', { name: /50:50/i });
    const skipBtn = screen.getByRole('button', { name: /skip/i });

    fireEvent.click(fiftyBtn);
    expect(defaultProps.onUse5050).toHaveBeenCalledTimes(1);

    fireEvent.click(skipBtn);
    expect(defaultProps.onUseSkip).toHaveBeenCalledTimes(1);

    // Disable state check
    rerender(<QuestionFront {...defaultProps} fiftyFiftyUsed={true} skipUsed={true} />);
    expect(screen.getByRole('button', { name: /50:50/i }).hasAttribute('disabled')).toBe(true);
    expect(screen.getByRole('button', { name: /skip/i }).hasAttribute('disabled')).toBe(true);
  });

  it('renders unlock question CTA when isUnlocked=false and triggers onUnlock', () => {
    const onUnlock = vi.fn();
    render(<QuestionFront {...defaultProps} isUnlocked={false} onUnlock={onUnlock} />);

    expect(screen.getByText('Ready for the challenge?')).toBeDefined();
    const unlockBtn = screen.getByRole('button', { name: /start answering/i });
    expect(unlockBtn).toBeDefined();

    fireEvent.click(unlockBtn);
    expect(onUnlock).toHaveBeenCalledTimes(1);
  });
});
