import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../Header';

const mockToggleSound = vi.fn();
const mockRequireSignIn = vi.fn();
const mockClearSession = vi.fn();

vi.mock('@/hooks/shared/use-sound-toggle', () => ({
  useSoundToggle: () => ({
    isMuted: false,
    handleToggleSound: mockToggleSound,
  }),
}));

let mockAccount: { id: string; email?: string } | null = null;

vi.mock('@/hooks/shared/use-session', () => ({
  useSession: () => ({
    account: mockAccount,
    requireSignIn: mockRequireSignIn,
    clearSession: mockClearSession,
  }),
}));

vi.mock('@/lib/actions/auth', () => ({
  signOut: vi.fn().mockResolvedValue(undefined),
}));

describe('Header component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAccount = null;
  });

  it('renders brand logo with Quick Quiz text and gradient styling', () => {
    render(<Header />);
    const brand = screen.getByLabelText('Quick Quiz Home');
    expect(brand).toBeDefined();
    expect(screen.getByText('Quick Quiz')).toBeDefined();
  });

  it('renders navigation pills seamlessly', () => {
    render(<Header />);
    expect(screen.getByText('Trang Chủ')).toBeDefined();
    expect(screen.getByText('Chủ Đề')).toBeDefined();
    expect(screen.getByText('Xếp Hạng')).toBeDefined();
    expect(screen.getByText('RCM')).toBeDefined();
  });

  it('displays streak indicator with correct count', () => {
    const { rerender } = render(<Header streak={0} />);
    expect(screen.getByText('0')).toBeDefined();

    rerender(<Header streak={5} />);
    expect(screen.getByText('5')).toBeDefined();
    const streakElement = screen.getByLabelText('Chuỗi thắng: 5');
    expect(streakElement).toBeDefined();
  });

  it('toggles sound when sound button is clicked', () => {
    render(<Header />);
    const soundBtn = screen.getByLabelText(/Sound Effects/i);
    fireEvent.click(soundBtn);
    expect(mockToggleSound).toHaveBeenCalledTimes(1);
  });

  it('shows Sign In button when user is a guest', () => {
    mockAccount = null;
    render(<Header />);
    const signInBtn = screen.getByRole('button', { name: 'Đăng Nhập' });
    expect(signInBtn).toBeDefined();
    fireEvent.click(signInBtn);
    expect(mockRequireSignIn).toHaveBeenCalledTimes(1);
  });

  it('shows Profile and Sign Out buttons when user is authenticated', () => {
    mockAccount = { id: 'user-1', email: 'test@quickquiz.app' };
    const onOpenProfile = vi.fn();
    render(<Header onOpenProfile={onOpenProfile} />);

    const profileBtn = screen.getByLabelText('Player Profile');
    expect(profileBtn).toBeDefined();
    fireEvent.click(profileBtn);
    expect(onOpenProfile).toHaveBeenCalledTimes(1);

    const signOutBtn = screen.getByLabelText('Sign Out');
    expect(signOutBtn).toBeDefined();
  });
});
