import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TopicList, { TopicFilterChips, TopicListSkeleton, TopicItem } from '../TopicList';

describe('TopicList & TopicFilterChips', () => {
  const mockTopics: TopicItem[] = [
    {
      name: 'Cryptocurrency',
      questionCount: 42,
      latestAt: '2026-10-15T12:00:00Z',
      slug: 'crypto',
    },
    {
      name: 'Space Science',
      questionCount: 18,
      latestAt: '2026-10-16T14:30:00Z',
      slug: 'space',
    },
  ];

  it('renders topics in responsive cyber card grid', () => {
    render(<TopicList topics={mockTopics} layout="grid" />);

    expect(screen.getByRole('region', { name: /topic list/i })).toBeDefined();

    // Verify topic titles
    expect(screen.getByText('Cryptocurrency')).toBeDefined();
    expect(screen.getByText('Space Science')).toBeDefined();

    // Verify badge counts
    expect(screen.getByText('42 quizzes')).toBeDefined();
    expect(screen.getByText('18 quizzes')).toBeDefined();

    // Verify links
    const links = screen.getAllByRole('link');
    const hrefs = links.map((l) => l.getAttribute('href'));
    expect(hrefs).toContain('/topics/crypto');
    expect(hrefs).toContain('/topics/space');
  });

  it('renders TopicFilterChips with badge counts and active glow outline', () => {
    const handleSelect = vi.fn();
    render(
      <TopicFilterChips
        topics={mockTopics}
        selectedTopic="Cryptocurrency"
        onSelectTopic={handleSelect}
        showAllOption={true}
      />
    );

    expect(screen.getByRole('navigation', { name: /bộ lọc chủ đề/i })).toBeDefined();

    // "All Topics" chip
    const allBtn = screen.getByRole('button', { name: /all topics/i });
    expect(allBtn.getAttribute('aria-pressed')).toBe('false');

    // "Cryptocurrency" chip should be selected
    const cryptoBtn = screen.getByRole('button', { name: /cryptocurrency/i });
    expect(cryptoBtn.getAttribute('aria-pressed')).toBe('true');
    expect(cryptoBtn.className).toContain('border-vivid-orange');

    // Click Space Science chip
    const spaceBtn = screen.getByRole('button', { name: /space science/i });
    fireEvent.click(spaceBtn);
    expect(handleSelect).toHaveBeenCalledWith('Space Science');
  });

  it('renders TopicFilterChips with navigation links when onSelectTopic is omitted', () => {
    render(
      <TopicFilterChips
        topics={mockTopics}
        selectedTopic="All"
      />
    );

    const links = screen.getAllByRole('link');
    const hrefs = links.map((l) => l.getAttribute('href'));
    expect(hrefs).toContain('/topics');
    expect(hrefs).toContain('/topics/crypto');
    expect(hrefs).toContain('/topics/space');

    const activeLink = links.find((l) => l.getAttribute('href') === '/topics');
    expect(activeLink?.getAttribute('aria-current')).toBe('page');
  });

  it('renders skeleton loading state when loading is true', () => {
    render(<TopicList topics={[]} loading={true} />);

    const skeleton = screen.getByRole('status');
    expect(skeleton).toBeDefined();
    expect(skeleton.getAttribute('aria-busy')).toBe('true');
  });

  it('renders empty state when topics array is empty', () => {
    render(<TopicList topics={[]} />);

    expect(screen.getByText(/no topics available/i)).toBeDefined();
  });
});
