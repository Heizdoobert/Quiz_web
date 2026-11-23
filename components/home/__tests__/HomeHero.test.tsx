import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import HomeHero from '../HomeHero';

const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe('HomeHero component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders Russo One heading with vivid orange gradient and tagline', () => {
    render(<HomeHero />);
    const heading = screen.getByRole('heading', { level: 1, name: 'QUICK QUIZ' });
    expect(heading).toBeDefined();
    expect(heading.className).toContain('from-bright-orange');
    expect(screen.getByText(/ĐẤU TRÍ THẦN TỐC/i)).toBeDefined();
  });

  it('renders high-energy CTAs ("Chơi Ngay" and "Tạo Quiz")', () => {
    const onPlayClick = vi.fn();
    const onCreateQuizClick = vi.fn();
    render(<HomeHero onPlayClick={onPlayClick} onCreateQuizClick={onCreateQuizClick} />);

    const playBtn = screen.getByRole('button', { name: /Chơi Ngay/i });
    expect(playBtn).toBeDefined();
    fireEvent.click(playBtn);
    expect(onPlayClick).toHaveBeenCalledTimes(1);

    const createBtn = screen.getByRole('button', { name: /Tạo Quiz/i });
    expect(createBtn).toBeDefined();
    fireEvent.click(createBtn);
    expect(onCreateQuizClick).toHaveBeenCalledTimes(1);
  });

  it('handles Ghost PIN entry with instant validation feedback and enables Vào Thách Đấu at 6 digits', () => {
    render(<HomeHero />);

    const input = screen.getByLabelText(/Mã PIN thách đấu 6 ký tự/i) as HTMLInputElement;
    const submitBtn = screen.getByRole('button', { name: /Vào Thách Đấu/i });

    // Initially button disabled
    expect(submitBtn.hasAttribute('disabled')).toBe(true);
    expect(screen.getByText(/Mời nhập mã PIN gồm đúng 6 ký tự/i)).toBeDefined();

    // Partial input: 3 digits
    fireEvent.change(input, { target: { value: '123' } });
    expect(input.value).toBe('123');
    expect(submitBtn.hasAttribute('disabled')).toBe(true);
    expect(screen.getByText(/còn thiếu 3 ký tự/i)).toBeDefined();

    // Complete input: 6 digits (sanitized and uppercased)
    fireEvent.change(input, { target: { value: 'ab92x1' } });
    expect(input.value).toBe('AB92X1');
    expect(submitBtn.hasAttribute('disabled')).toBe(false);
    expect(screen.getByText(/Mã PIN hợp lệ! Sẵn sàng vào thách đấu/i)).toBeDefined();

    // Submit PIN
    fireEvent.click(submitBtn);
    expect(mockPush).toHaveBeenCalledWith('/challenge?pin=AB92X1');
  });
});
