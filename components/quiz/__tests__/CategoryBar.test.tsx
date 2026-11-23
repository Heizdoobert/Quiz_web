import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CategoryBar from '../CategoryBar';

const mockGetTopics = vi.fn();
vi.mock('@/lib/actions/quiz', () => ({
  getTopics: () => mockGetTopics(),
}));

describe('CategoryBar component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetTopics.mockResolvedValue([
      { name: 'Lịch Sử', questionCount: 12 },
      { name: 'Khoa Học', questionCount: 8 },
    ]);
  });

  it('renders All Topics and fetched topics with dark cyber background', async () => {
    const onSelect = vi.fn();
    render(<CategoryBar selectedCategory="All" onSelectCategory={onSelect} />);

    expect(screen.getByText('Tất Cả Chủ Đề')).toBeDefined();

    await waitFor(() => {
      expect(screen.getByText('Lịch Sử')).toBeDefined();
      expect(screen.getByText('Khoa Học')).toBeDefined();
      expect(screen.getByText('12')).toBeDefined();
      expect(screen.getByText('8')).toBeDefined();
    });
  });

  it('highlights the selected category with active orange indicator', async () => {
    const onSelect = vi.fn();
    render(<CategoryBar selectedCategory="Lịch Sử" onSelectCategory={onSelect} />);

    await waitFor(() => {
      const activeBtn = screen.getByRole('tab', { name: /Lịch Sử/i });
      expect(activeBtn.getAttribute('aria-selected')).toBe('true');
      expect(activeBtn.className).toContain('from-bright-orange');
    });
  });

  it('calls onSelectCategory when another topic tab is clicked', async () => {
    const onSelect = vi.fn();
    render(<CategoryBar selectedCategory="All" onSelectCategory={onSelect} />);

    await waitFor(() => {
      expect(screen.getByText('Khoa Học')).toBeDefined();
    });

    const topicBtn = screen.getByRole('tab', { name: /Khoa Học/i });
    fireEvent.click(topicBtn);
    expect(onSelect).toHaveBeenCalledWith('Khoa Học');
  });
});
