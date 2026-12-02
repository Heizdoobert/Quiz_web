import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CreatorDashboardHeader from '../CreatorDashboardHeader';

describe('CreatorDashboardHeader Component', () => {
  afterEach(() => {
    cleanup();
  });
  const defaultProps = {
    quizCount: 8,
    totalPlays: 1250,
    avgRating: 4.8,
    tier: 'Cyber Master',
    exporting: false,
    exportSuccess: false,
    onExport: vi.fn(),
    onCreateQuiz: vi.fn(),
  };

  it('renders title, tier badge, and navigation back link', () => {
    render(<CreatorDashboardHeader {...defaultProps} />);

    expect(screen.getByRole('heading', { name: /Bảng Điều Khiển Creator/i })).toBeDefined();
    expect(screen.getAllByText('Cyber Master').length).toBeGreaterThanOrEqual(1);
    const link = screen.getByRole('link', { name: /Quay lại Trang Chủ/i });
    expect(link.getAttribute('href')).toBe('/');
  });

  it('displays accurate summary stats for quizzes, plays, and rating', () => {
    render(<CreatorDashboardHeader {...defaultProps} />);

    expect(screen.getByText('8')).toBeDefined();
    expect(screen.getByText('1.250')).toBeDefined();
    expect(screen.getByText('4.8 / 5.0')).toBeDefined();
  });

  it('triggers onExport when backup button is clicked', () => {
    render(<CreatorDashboardHeader {...defaultProps} />);

    const exportBtn = screen.getByRole('button', { name: /Sao lưu dữ liệu/i });
    fireEvent.click(exportBtn);

    expect(defaultProps.onExport).toHaveBeenCalledTimes(1);
  });

  it('triggers onCreateQuiz when create quiz button is clicked', () => {
    render(<CreatorDashboardHeader {...defaultProps} />);

    const createBtn = screen.getByRole('button', { name: /Tạo câu hỏi quiz mới/i });
    fireEvent.click(createBtn);

    expect(defaultProps.onCreateQuiz).toHaveBeenCalledTimes(1);
  });

  it('displays loading state while exporting backup', () => {
    render(<CreatorDashboardHeader {...defaultProps} exporting={true} />);

    const exportBtn = screen.getByRole('button', { name: /Sao lưu dữ liệu/i });
    expect(exportBtn.hasAttribute('disabled')).toBe(true);
    expect(exportBtn.getAttribute('aria-busy')).toBe('true');
    expect(screen.getByText('Đang chuẩn bị tải về bản sao lưu dữ liệu...')).toBeDefined();
  });

  it('displays success badge when export completes', () => {
    render(<CreatorDashboardHeader {...defaultProps} exportSuccess={true} />);

    expect(screen.getByText('Đã Tải Sao Lưu')).toBeDefined();
    expect(screen.getByText('Đã tải xuống bản sao lưu dữ liệu thành công.')).toBeDefined();
  });
});
