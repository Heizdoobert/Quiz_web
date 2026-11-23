import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RemixChallengeCard from '../RemixChallengeCard';

describe('RemixChallengeCard Component (Sunset Cyber & Remix Flow)', () => {
  const writeTextMock = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    vi.clearAllMocks();
    Object.assign(navigator, {
      clipboard: {
        writeText: writeTextMock,
      },
    });
  });

  it('renders default PIN and outcome badge "Chiến Thắng Ghost" with star gold accent', () => {
    render(<RemixChallengeCard pin="QQ-789X" outcome="won" />);

    expect(screen.getByTestId('challenge-pin-text').textContent).toBe('QQ-789X');

    const badge = screen.getByTestId('outcome-badge');
    expect(badge.textContent).toContain('Chiến Thắng Ghost');
    expect(badge.className).toContain('text-[#FFD166]');
    expect(badge.className).toContain('bg-[#FFD166]/15');
  });

  it('renders "Bị Ghost Đánh Bại" outcome badge when outcome is lost', () => {
    render(<RemixChallengeCard outcome="lost" />);

    const badge = screen.getByTestId('outcome-badge');
    expect(badge.textContent).toContain('Bị Ghost Đánh Bại');
    expect(badge.className).toContain('text-[#FF4757]');
  });

  it('copies PIN to clipboard and displays "Copied!" with Neo Mint styling', async () => {
    render(<RemixChallengeCard pin="QQ-999Z" />);

    const copyBtn = screen.getByTestId('copy-pin-button');
    expect(copyBtn.textContent).toContain('Copy PIN');

    fireEvent.click(copyBtn);

    expect(writeTextMock).toHaveBeenCalledWith('QQ-999Z');

    await waitFor(() => {
      expect(copyBtn.textContent).toContain('Copied!');
      expect(copyBtn.innerHTML).toContain('text-[#00F5D4]');
    });
  });

  it('triggers onRemix callback and expands accordion when "Remix & Thách Đấu Lại" is clicked', () => {
    const handleRemix = vi.fn();
    render(<RemixChallengeCard pin="QQ-789X" onRemix={handleRemix} />);

    // Initially accordion panel is not visible
    expect(screen.queryByTestId('remix-accordion-panel')).toBeNull();

    const remixBtn = screen.getByTestId('remix-cta-button');
    expect(remixBtn.textContent).toContain('Remix & Thách Đấu Lại');

    fireEvent.click(remixBtn);

    // Accordion opens
    expect(screen.getByTestId('remix-accordion-panel')).toBeDefined();

    // Callback called with pin and questions
    expect(handleRemix).toHaveBeenCalledTimes(1);
    expect(handleRemix).toHaveBeenCalledWith(
      expect.objectContaining({
        pin: 'QQ-789X',
        questions: expect.any(Array),
      })
    );
  });

  it('triggers onShare and copies challenge link when "Chia Sẻ Thách Đấu" is clicked', async () => {
    const handleShare = vi.fn();
    render(<RemixChallengeCard pin="QQ-555A" onShare={handleShare} />);

    const shareBtn = screen.getByTestId('share-challenge-button');
    fireEvent.click(shareBtn);

    const expectedUrl = 'https://quickquiz.app/challenge?pin=QQ-555A';

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith(expectedUrl);
      expect(handleShare).toHaveBeenCalledWith(expectedUrl);
      expect(shareBtn.textContent).toContain('Đã sao chép link!');
    });
  });

  it('allows editing 2 questions and generating fresh PIN in remix accordion', async () => {
    const handleRemix = vi.fn();
    render(
      <RemixChallengeCard
        pin="QQ-1234"
        onRemix={handleRemix}
        initialQuestions={['Q1 ban đầu', 'Q2 ban đầu']}
      />
    );

    // Toggle accordion
    const toggleBtn = screen.getByTestId('toggle-remix-accordion');
    fireEvent.click(toggleBtn);

    const q1Input = screen.getByLabelText(/Câu hỏi 1/i) as HTMLInputElement;
    const q2Input = screen.getByLabelText(/Câu hỏi 2/i) as HTMLInputElement;

    expect(q1Input.value).toBe('Q1 ban đầu');
    expect(q2Input.value).toBe('Q2 ban đầu');
    expect(q1Input.maxLength).toBe(120);
    expect(q2Input.maxLength).toBe(120);

    fireEvent.change(q1Input, { target: { value: 'Q1 đã sửa đổi' } });
    fireEvent.change(q2Input, { target: { value: 'Q2 đã sửa đổi' } });

    // Click "Đổi mã PIN mới"
    const freshPinBtn = screen.getByTestId('generate-fresh-pin-button');
    fireEvent.click(freshPinBtn);

    const pinText = screen.getByTestId('challenge-pin-text').textContent || '';
    expect(pinText.startsWith('QQ-')).toBe(true);

    // Click "Lưu & Gửi Thách Đấu"
    const applyBtn = screen.getByTestId('apply-remix-button');
    fireEvent.click(applyBtn);

    expect(handleRemix).toHaveBeenCalledWith(
      expect.objectContaining({
        pin: pinText,
        questions: ['Q1 đã sửa đổi', 'Q2 đã sửa đổi'],
      })
    );
  });
});
