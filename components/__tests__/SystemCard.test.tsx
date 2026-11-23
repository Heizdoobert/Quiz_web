import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import SystemCard from '../SystemCard';
import type { System } from '@/lib/supabaseClient';

describe('SystemCard', () => {
  const healthySystem: System = {
    id: 'sys-1',
    name: 'Auth Cluster',
    type: 'Security Service',
    status: { healthy: true },
    last_updated: '2026-10-26T10:00:00Z',
  };

  const degradedSystem: System = {
    id: 'sys-2',
    name: 'Payment Gateway',
    type: 'Billing Service',
    status: { healthy: false },
    last_updated: '2026-10-26T10:00:00Z',
  };

  it('renders system information and healthy status', () => {
    const handleAction = vi.fn();
    render(
      <SystemCard
        system={healthySystem}
        canControl={false}
        onAction={handleAction}
      />
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Auth Cluster' })).toBeDefined();
    expect(screen.getByText('Type: Security Service')).toBeDefined();
    expect(screen.getByText('Healthy')).toBeDefined();
    expect(screen.getByText('Operational')).toBeDefined();
    expect(screen.queryByRole('button', { name: 'Restart' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Stop' })).toBeNull();
  });

  it('renders degraded status when healthy is false', () => {
    const handleAction = vi.fn();
    render(
      <SystemCard
        system={degradedSystem}
        canControl={false}
        onAction={handleAction}
      />
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Payment Gateway' })).toBeDefined();
    expect(screen.getByText('Degraded')).toBeDefined();
    expect(screen.getByText('Action Required')).toBeDefined();
  });

  it('renders control action buttons and triggers callbacks when canControl is true', () => {
    const handleAction = vi.fn();
    render(
      <SystemCard
        system={healthySystem}
        canControl={true}
        onAction={handleAction}
      />
    );

    const restartBtn = screen.getByRole('button', { name: 'Restart' });
    const stopBtn = screen.getByRole('button', { name: 'Stop' });

    expect(restartBtn).toBeDefined();
    expect(stopBtn).toBeDefined();

    fireEvent.click(restartBtn);
    expect(handleAction).toHaveBeenCalledWith('restart');

    fireEvent.click(stopBtn);
    expect(handleAction).toHaveBeenCalledWith('stop');
  });
});
