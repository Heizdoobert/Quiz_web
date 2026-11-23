import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SearchResultList, { SearchResultSkeleton } from '../SearchResultList';
import { SearchResult } from '@/lib/types';

describe('SearchResultList', () => {
  const mockResults: SearchResult[] = [
    {
      id: 'q-12345678-abcd',
      prompt: 'What is the consensus mechanism used by Bitcoin?',
      category: 'Blockchain',
      authorName: 'Satoshi',
      createdAt: '2026-10-01T00:00:00Z',
      score: 10,
    },
    {
      id: 'q-87654321-efgh',
      prompt: 'Which planet is known as the Red Planet?',
      category: 'Astronomy',
      authorName: 'Galileo',
      createdAt: '2026-10-02T00:00:00Z',
      score: 0,
    },
  ];

  it('renders a responsive list of search result cards with Cyber styling', () => {
    render(<SearchResultList results={mockResults} />);

    expect(screen.getByRole('region', { name: /search results/i })).toBeDefined();

    // Verify Prompts
    expect(
      screen.getByText('What is the consensus mechanism used by Bitcoin?')
    ).toBeDefined();
    expect(
      screen.getByText('Which planet is known as the Red Planet?')
    ).toBeDefined();

    // Verify Categories in Badges
    expect(screen.getByText('Blockchain')).toBeDefined();
    expect(screen.getByText('Astronomy')).toBeDefined();

    // Verify Authors
    expect(screen.getByText('Satoshi')).toBeDefined();
    expect(screen.getByText('Galileo')).toBeDefined();

    // Verify Play links
    const playLinks = screen.getAllByRole('link', { name: /chơi quiz/i });
    expect(playLinks.length).toBe(2);

    // Verify links to quiz questions
    const hrefs = playLinks.map((l) => l.getAttribute('href'));
    expect(hrefs).toContain('/q/q-12345678-abcd');
    expect(hrefs).toContain('/q/q-87654321-efgh');
  });

  it('renders cyber empty state when no results are found', () => {
    render(<SearchResultList results={[]} emptyQuery="nonexistent" />);

    expect(screen.getByText(/no quizzes found for "nonexistent"/i)).toBeDefined();
    expect(
      screen.getByRole('link', { name: /khám phá các chủ đề|browse all topics/i })
    ).toBeDefined();
  });

  it('renders skeleton loading state when loading is true', () => {
    render(<SearchResultList results={[]} loading={true} />);

    const skeleton = screen.getByRole('status');
    expect(skeleton).toBeDefined();
    expect(skeleton.getAttribute('aria-busy')).toBe('true');
    expect(screen.getByText(/loading search results/i)).toBeDefined();
  });

  it('SearchResultSkeleton renders standalone with aria attributes', () => {
    render(<SearchResultSkeleton count={4} />);

    const skeleton = screen.getByRole('status');
    expect(skeleton).toBeDefined();
    expect(skeleton.getAttribute('aria-busy')).toBe('true');
  });
});
