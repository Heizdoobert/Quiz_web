import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import AdminNav from '@/components/admin/AdminNav';

let currentPath = '/admin/reports';
vi.mock('next/navigation', () => ({
  usePathname: () => currentPath,
}));

const testItems = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/reports', label: 'Reports' },
  { href: '/admin/roles', label: 'Roles' },
  { href: '/admin/quarantine', label: 'Quarantine' },
  { href: '/admin/config', label: 'Config' },
];

describe('AdminNav', () => {
  beforeEach(() => {
    currentPath = '/admin/reports';
  });

  it('renders the header with QUICK QUIZ ADMIN title and shield icon', () => {
    render(<AdminNav items={testItems} />);
    expect(screen.getByText('QUICK QUIZ ADMIN')).toBeTruthy();
    expect(screen.getByTestId('admin-shield-icon')).toBeTruthy();
  });

  it('renders all provided navigation links', () => {
    render(<AdminNav items={testItems} />);
    expect(screen.getAllByRole('link').map((l) => l.textContent)).toEqual([
      'Overview',
      'Reports',
      'Roles',
      'Quarantine',
      'Config',
    ]);
  });

  it('marks the active route with vivid-orange border and bright-orange text', () => {
    currentPath = '/admin/reports';
    render(<AdminNav items={testItems} />);
    const activeLink = screen.getByRole('link', { name: /Reports/i });
    expect(activeLink.className).toContain('border-vivid-orange');
    expect(activeLink.className).toContain('text-bright-orange');
    expect(activeLink.className).toContain('bg-vivid-orange/15');
  });

  it('applies inactive styles to non-active routes', () => {
    currentPath = '/admin/reports';
    render(<AdminNav items={testItems} />);
    const inactiveLink = screen.getByRole('link', { name: /Roles/i });
    expect(inactiveLink.className).toContain('text-slate-400');
    expect(inactiveLink.className).toContain('border-transparent');
  });

  it('handles empty navigation items gracefully', () => {
    render(<AdminNav items={[]} />);
    expect(screen.getByText('QUICK QUIZ ADMIN')).toBeTruthy();
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });
});
