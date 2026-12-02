import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import QuarantineList from '@/components/admin/QuarantineList';
import { listQuarantineAction, resolveQuarantineAction } from '@/lib/actions/admin-actions';
import type { QuarantinedQuestion } from '@/lib/db/questions';

vi.mock('@/lib/actions/admin-actions', () => ({
  listQuarantineAction: vi.fn(),
  resolveQuarantineAction: vi.fn(),
}));

const mockQuestion: QuarantinedQuestion = {
  id: 'q-test-1',
  category: 'History',
  prompt: 'In which year did the Apollo 11 moon landing occur?',
  options: ['1967', '1969', '1971', '1973'],
  correct_index: 1,
  explanation: 'Apollo 11 landed humans on the Moon on July 20, 1969.',
  dispute_count: 2,
  created_at: '2026-05-01',
  disputes: [
    { id: 'disp-1', reason: 'Typo in prompt options', created_at: '2026-05-02' },
    { id: 'disp-2', reason: 'Ambiguous wording', created_at: '2026-05-03' },
  ],
};

describe('QuarantineList & QuarantineItem', () => {
  beforeEach(() => {
    vi.mocked(listQuarantineAction).mockReset();
    vi.mocked(resolveQuarantineAction).mockReset();
  });

  it('renders empty state when there are no quarantined questions', () => {
    render(<QuarantineList initial={[]} />);
    expect(screen.getByText('Nothing awaiting moderation.')).toBeTruthy();
  });

  it('renders question details, status chips, options, and disputes', () => {
    render(<QuarantineList initial={[mockQuestion]} />);

    expect(screen.getByText('In which year did the Apollo 11 moon landing occur?')).toBeTruthy();
    expect(screen.getByText('quarantined')).toBeTruthy();
    expect(screen.getByText('pending')).toBeTruthy();
    expect(screen.getByText('2 disputes')).toBeTruthy();
    expect(screen.getByText('1969')).toBeTruthy();
    expect(screen.getByText('(correct)')).toBeTruthy();
    expect(screen.getByText('Typo in prompt options')).toBeTruthy();
    expect(screen.getByText('Ambiguous wording')).toBeTruthy();
  });

  it('provides Duyệt (Restore) and Xóa (Retire) action buttons', () => {
    render(<QuarantineList initial={[mockQuestion]} />);

    expect(screen.getByRole('button', { name: /Duyệt/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Xóa/i })).toBeTruthy();
    expect(screen.getByText('Restore')).toBeTruthy();
    expect(screen.getByText('Retire')).toBeTruthy();
  });

  it('approves/restores a question via Duyệt button', async () => {
    vi.mocked(resolveQuarantineAction).mockResolvedValue({
      success: true,
      data: { questionId: 'q-test-1', outcome: 'restored' },
    });

    render(<QuarantineList initial={[mockQuestion]} />);

    const approveBtn = screen.getByRole('button', { name: /Duyệt/i });
    fireEvent.click(approveBtn);

    await waitFor(() => {
      expect(screen.queryByText('In which year did the Apollo 11 moon landing occur?')).toBeNull();
    });
    expect(resolveQuarantineAction).toHaveBeenCalledWith('q-test-1', 'restore', '');
    expect(screen.getByRole('status').textContent).toContain('restored');
  });

  it('retires a question via Xóa button with optional note', async () => {
    vi.mocked(resolveQuarantineAction).mockResolvedValue({
      success: true,
      data: { questionId: 'q-test-1', outcome: 'retired' },
    });

    render(<QuarantineList initial={[mockQuestion]} />);

    const noteInput = screen.getByLabelText(/Note \(optional\)/i);
    fireEvent.change(noteInput, { target: { value: 'Removed due to duplicate' } });

    const rejectBtn = screen.getByRole('button', { name: /Xóa/i });
    fireEvent.click(rejectBtn);

    await waitFor(() => {
      expect(screen.queryByText('In which year did the Apollo 11 moon landing occur?')).toBeNull();
    });
    expect(resolveQuarantineAction).toHaveBeenCalledWith(
      'q-test-1',
      'retire',
      'Removed due to duplicate'
    );
    expect(screen.getByRole('status').textContent).toContain('retired');
  });

  it('displays error message if resolve action fails', async () => {
    vi.mocked(resolveQuarantineAction).mockResolvedValue({
      success: false,
      error: { code: 'SERVER_ERROR', message: 'Failed to resolve moderation dispute' },
    });

    render(<QuarantineList initial={[mockQuestion]} />);

    const approveBtn = screen.getByRole('button', { name: /Duyệt/i });
    fireEvent.click(approveBtn);

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent).toContain('Failed to resolve moderation dispute');
    });
    expect(screen.getByText('In which year did the Apollo 11 moon landing occur?')).toBeTruthy();
  });
});
