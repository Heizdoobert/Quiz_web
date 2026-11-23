import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import GhostDuelBar, { computeSplitDelta } from '../GhostDuelBar';

describe('GhostDuelBar Component (Sunset Cyber)', () => {
  it('renders region container with accessible aria-label', () => {
    render(<GhostDuelBar />);
    const region = screen.getByRole('region', { name: /So sánh đối đầu Ghost Duel/i });
    expect(region).toBeDefined();
  });

  it('renders default player side with "You" and ghost side with "Ghost Benchmark"', () => {
    render(<GhostDuelBar playerTimeMs={9500} ghostTimeMs={10000} />);

    // Player side
    const playerSide = screen.getByTestId('player-side');
    expect(within(playerSide).getByText('You')).toBeDefined();
    expect(within(playerSide).getByText('YOU')).toBeDefined();
    expect(within(playerSide).getByText('9.5s')).toBeDefined();

    // Ghost side
    const ghostSide = screen.getByTestId('ghost-side');
    expect(within(ghostSide).getByText('Ghost Benchmark')).toBeDefined();
    expect(within(ghostSide).getByText('10.0s')).toBeDefined();
  });

  it('renders custom player and creator names when provided', () => {
    render(
      <GhostDuelBar
        playerName="Alex"
        ghostName="CyberPro"
        playerTimeMs={8200}
        ghostTimeMs={9000}
      />
    );

    expect(screen.getByText('Alex')).toBeDefined();
    expect(screen.getByText('CyberPro')).toBeDefined();
  });

  it('displays "+0.8s Ahead" in Neo Mint when player is faster than ghost', () => {
    render(<GhostDuelBar playerTimeMs={9200} ghostTimeMs={10000} />);

    const badge = screen.getByTestId('split-difference-badge');
    expect(badge.textContent).toContain('+0.8s Ahead');
    expect(badge.className).toContain('text-neo-mint');
    expect(badge.className).toContain('bg-neo-mint/15');
  });

  it('displays "-1.2s Behind" in Pop Coral when player is slower than ghost', () => {
    render(<GhostDuelBar playerTimeMs={11200} ghostTimeMs={10000} />);

    const badge = screen.getByTestId('split-difference-badge');
    expect(badge.textContent).toContain('-1.2s Behind');
    expect(badge.className).toContain('text-pop-coral');
    expect(badge.className).toContain('bg-pop-coral/15');
  });

  it('displays "0.0s Tied" in Crypto Gold when delta is 0', () => {
    render(<GhostDuelBar playerTimeMs={10000} ghostTimeMs={10000} />);

    const badge = screen.getByTestId('split-difference-badge');
    expect(badge.textContent).toContain('0.0s Tied');
    expect(badge.className).toContain('text-crypto-gold');
    expect(badge.className).toContain('bg-crypto-gold/15');
  });

  it('renders dual progress bars for Player and Ghost with progressbar roles', () => {
    render(
      <GhostDuelBar
        currentQuestion={3}
        totalQuestions={5}
        playerProgress={60}
        ghostProgress={40}
      />
    );

    const playerBar = screen.getByRole('progressbar', { name: /Tiến độ người chơi/i });
    expect(playerBar).toBeDefined();
    expect(playerBar.getAttribute('aria-valuenow')).toBe('60');

    const ghostBar = screen.getByRole('progressbar', { name: /Tiến độ Ghost/i });
    expect(ghostBar).toBeDefined();
    expect(ghostBar.getAttribute('aria-valuenow')).toBe('40');
  });

  describe('computeSplitDelta helper unit tests', () => {
    it('calculates positive delta from ghostTimeMs - playerTimeMs', () => {
      const res = computeSplitDelta({ playerTimeMs: 9200, ghostTimeMs: 10000 });
      expect(res.status).toBe('ahead');
      expect(res.formattedText).toBe('+0.8s Ahead');
      expect(res.deltaSeconds).toBeCloseTo(0.8);
    });

    it('calculates negative delta from ghostTimeMs - playerTimeMs', () => {
      const res = computeSplitDelta({ playerTimeMs: 11200, ghostTimeMs: 10000 });
      expect(res.status).toBe('behind');
      expect(res.formattedText).toBe('-1.2s Behind');
      expect(res.deltaSeconds).toBeCloseTo(-1.2);
    });

    it('handles direct splitDeltaSeconds override', () => {
      const resAhead = computeSplitDelta({ splitDeltaSeconds: 1.5 });
      expect(resAhead.status).toBe('ahead');
      expect(resAhead.formattedText).toBe('+1.5s Ahead');

      const resBehind = computeSplitDelta({ splitDeltaSeconds: -0.5 });
      expect(resBehind.status).toBe('behind');
      expect(resBehind.formattedText).toBe('-0.5s Behind');
    });

    it('handles direct splitDeltaMs override', () => {
      const res = computeSplitDelta({ splitDeltaMs: 800 });
      expect(res.status).toBe('ahead');
      expect(res.formattedText).toBe('+0.8s Ahead');
    });

    it('returns tied when no parameters or equal values are provided', () => {
      const res = computeSplitDelta({});
      expect(res.status).toBe('tied');
      expect(res.formattedText).toBe('0.0s Tied');
    });
  });
});
