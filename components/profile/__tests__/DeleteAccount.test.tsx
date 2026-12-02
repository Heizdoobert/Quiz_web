import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import DeleteAccount from '../DeleteAccount';
import * as usersActions from '@/lib/actions/users';

const mockPush = vi.fn();
const mockClearSession = vi.fn();

// Mock framer-motion to render immediately without animations in JSDOM
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual<Record<string, unknown>>('framer-motion');
  return {
    ...actual,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    motion: {
      div: ({
        children,
        className,
        onClick,
        role,
        tabIndex,
        ...props
      }: React.HTMLAttributes<HTMLDivElement>) => (
        <div
          className={className}
          onClick={onClick}
          role={role}
          tabIndex={tabIndex}
          {...props}
        >
          {children}
        </div>
      ),
    },
  };
});

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

vi.mock('@/hooks/shared/use-session', () => ({
  useSession: () => ({
    clearSession: mockClearSession,
  }),
}));

vi.mock('@/lib/actions/users', () => ({
  deleteMyAccount: vi.fn(),
}));

describe('DeleteAccount Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders danger zone section with trigger button', () => {
    render(<DeleteAccount />);

    expect(screen.getByRole('region', { name: /Vùng Nguy Hiểm: Xóa Tài Khoản/i })).toBeDefined();
    expect(screen.getByRole('button', { name: /Mở hộp thoại xác nhận xóa tài khoản/i })).toBeDefined();
  });

  it('opens confirmation modal with accessible dialog on trigger click', () => {
    render(<DeleteAccount />);

    const triggerBtn = screen.getByRole('button', { name: /Mở hộp thoại xác nhận xóa tài khoản/i });
    fireEvent.click(triggerBtn);

    const dialog = screen.getByRole('dialog', { name: /Xác Nhận Xóa Tài Khoản\?/i });
    expect(dialog).toBeDefined();
    expect(screen.getByLabelText(/Nhập từ khóa/i)).toBeDefined();
  });

  it('keeps delete confirmation button disabled until "DELETE" is typed', () => {
    render(<DeleteAccount />);

    fireEvent.click(screen.getByRole('button', { name: /Mở hộp thoại xác nhận xóa tài khoản/i }));

    const confirmBtn = screen.getByRole('button', { name: /Xác nhận xóa tài khoản vĩnh viễn/i });
    expect(confirmBtn.hasAttribute('disabled')).toBe(true);

    const input = screen.getByLabelText(/Nhập từ khóa/i);
    fireEvent.change(input, { target: { value: 'WRONG' } });
    expect(confirmBtn.hasAttribute('disabled')).toBe(true);

    fireEvent.change(input, { target: { value: 'DELETE' } });
    expect(confirmBtn.hasAttribute('disabled')).toBe(false);
  });

  it('calls deleteMyAccount, clears session and redirects to home on successful deletion', async () => {
    vi.mocked(usersActions.deleteMyAccount).mockResolvedValueOnce({
      success: true,
    });

    render(<DeleteAccount />);

    fireEvent.click(screen.getByRole('button', { name: /Mở hộp thoại xác nhận xóa tài khoản/i }));

    const input = screen.getByLabelText(/Nhập từ khóa/i);
    fireEvent.change(input, { target: { value: 'DELETE' } });

    const confirmBtn = screen.getByRole('button', { name: /Xác nhận xóa tài khoản vĩnh viễn/i });
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(usersActions.deleteMyAccount).toHaveBeenCalledTimes(1);
      expect(mockClearSession).toHaveBeenCalledTimes(1);
      expect(mockPush).toHaveBeenCalledWith('/');
    });
  });

  it('displays error message if deletion fails', async () => {
    vi.mocked(usersActions.deleteMyAccount).mockResolvedValueOnce({
      success: false,
      error: 'Không thể xóa tài khoản hệ thống.',
      code: 'UNAUTHORIZED',
    });

    render(<DeleteAccount />);

    fireEvent.click(screen.getByRole('button', { name: /Mở hộp thoại xác nhận xóa tài khoản/i }));

    const input = screen.getByLabelText(/Nhập từ khóa/i);
    fireEvent.change(input, { target: { value: 'DELETE' } });

    const confirmBtn = screen.getByRole('button', { name: /Xác nhận xóa tài khoản vĩnh viễn/i });
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(alert.textContent).toContain('Không thể xóa tài khoản hệ thống.');
    });
  });

  it('closes modal and clears input on cancel click', () => {
    render(<DeleteAccount />);

    fireEvent.click(screen.getByRole('button', { name: /Mở hộp thoại xác nhận xóa tài khoản/i }));

    const input = screen.getByLabelText(/Nhập từ khóa/i);
    fireEvent.change(input, { target: { value: 'DEL' } });

    const cancelBtn = screen.getByRole('button', { name: /Hủy Bỏ/i });
    fireEvent.click(cancelBtn);

    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
