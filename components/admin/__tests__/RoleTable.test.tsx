import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RoleTable from '@/components/admin/RoleTable';
import { listAccountsAction, setRoleAction } from '@/lib/actions/admin-actions';
import type { AccountRow } from '@/lib/db/roles';

vi.mock('@/lib/actions/admin-actions', () => ({
  listAccountsAction: vi.fn(),
  setRoleAction: vi.fn(),
}));

const ME_ID = '00000000-0000-4000-8000-000000000001';
const ADMIN_USER: AccountRow = {
  id: ME_ID,
  display_name: 'SuperAdmin',
  role: 'admin',
  created_at: '2026-01-01',
};
const MOD_USER: AccountRow = {
  id: '00000000-0000-4000-8000-000000000002',
  display_name: 'ModAlice',
  role: 'moderator',
  created_at: '2026-02-01',
};
const REGULAR_USER: AccountRow = {
  id: '00000000-0000-4000-8000-000000000003',
  display_name: 'BobPlayer',
  role: 'user',
  created_at: '2026-03-01',
};

describe('RoleTable & RoleRow', () => {
  beforeEach(() => {
    vi.mocked(listAccountsAction).mockReset();
    vi.mocked(setRoleAction).mockReset();
  });

  it('renders table headers and role badges correctly', () => {
    render(<RoleTable initial={[ADMIN_USER, MOD_USER, REGULAR_USER]} selfId={ME_ID} />);

    expect(screen.getByText('User Account')).toBeTruthy();
    expect(screen.getByText('Current Role')).toBeTruthy();
    expect(screen.getByText('Actions')).toBeTruthy();

    expect(screen.getByText('SuperAdmin')).toBeTruthy();
    expect(screen.getByText('ModAlice')).toBeTruthy();
    expect(screen.getByText('BobPlayer')).toBeTruthy();

    expect(screen.getByText('Admin')).toBeTruthy();
    expect(screen.getByText('Moderator')).toBeTruthy();
    expect(screen.getByText('Player')).toBeTruthy();
  });

  it('disables role select for own account (isSelf) and marks with You pill', () => {
    render(<RoleTable initial={[ADMIN_USER, REGULAR_USER]} selfId={ME_ID} />);

    expect(screen.getByText('You')).toBeTruthy();
    expect(screen.getByLabelText(/Role of SuperAdmin/).hasAttribute('disabled')).toBe(true);
    expect(screen.getByLabelText(/Role of BobPlayer/).hasAttribute('disabled')).toBe(false);
  });

  it('changes role with confirm and cancel buttons', async () => {
    vi.mocked(setRoleAction).mockResolvedValue({
      success: true,
      data: { accountId: REGULAR_USER.id, role: 'moderator' },
    });

    render(<RoleTable initial={[REGULAR_USER]} selfId={ME_ID} />);

    const select = screen.getByLabelText(/Role of BobPlayer/);
    fireEvent.change(select, { target: { value: 'moderator' } });

    expect(screen.getByText(/Change to/i)).toBeTruthy();
    const confirmBtn = screen.getByRole('button', { name: /Confirm/i });
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(screen.getByText(/is now moderator/i)).toBeTruthy();
    });
    expect(setRoleAction).toHaveBeenCalledWith(REGULAR_USER.id, 'moderator');
  });

  it('provides a quick Revoke button for non-user accounts', async () => {
    render(<RoleTable initial={[MOD_USER]} selfId={ME_ID} />);

    const revokeBtn = screen.getByRole('button', { name: /Revoke/i });
    expect(revokeBtn).toBeTruthy();

    fireEvent.click(revokeBtn);
    expect(screen.getByText(/Change to/i)).toBeTruthy();
  });

  it('searches users by display name and renders results', async () => {
    vi.mocked(listAccountsAction).mockResolvedValue({
      success: true,
      data: { accounts: [REGULAR_USER], limit: 20, offset: 0 },
    });

    render(<RoleTable initial={[]} selfId={ME_ID} />);
    expect(screen.getByText('No accounts match.')).toBeTruthy();

    const searchInput = screen.getByPlaceholderText(/Display name/i);
    fireEvent.change(searchInput, { target: { value: 'Bob' } });
    fireEvent.submit(screen.getByRole('search'));

    await waitFor(() => {
      expect(screen.getByText('BobPlayer')).toBeTruthy();
    });
    expect(listAccountsAction).toHaveBeenCalledWith('Bob', 0);
  });
});
