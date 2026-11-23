import React, { createRef } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  type CardVariant,
  type CardPadding,
} from '../src/components/Card';

describe('Card Primitive (Sunset Cyber Design System)', () => {
  it('renders card with composite header, content, and footer with correct class names', () => {
    render(
      <Card data-testid="test-card">
        <CardHeader data-testid="card-header">
          <CardTitle>Quiz Title</CardTitle>
          <CardDescription>Topic Description</CardDescription>
        </CardHeader>
        <CardContent data-testid="card-content">Main question content</CardContent>
        <CardFooter data-testid="card-footer">Action button here</CardFooter>
      </Card>
    );

    const card = screen.getByTestId('test-card');
    expect(card).toBeDefined();
    expect(card.className).toContain('qq-card');
    expect(card.className).toContain('qq-card--default');
    expect(card.className).toContain('qq-card--p-md');

    const header = screen.getByTestId('card-header');
    expect(header.className).toContain('qq-card__header');

    const title = screen.getByRole('heading', { level: 3, name: 'Quiz Title' });
    expect(title).toBeDefined();
    expect(title.className).toContain('qq-card__title');

    const description = screen.getByText('Topic Description');
    expect(description).toBeDefined();
    expect(description.className).toContain('qq-card__description');

    const content = screen.getByTestId('card-content');
    expect(content.className).toContain('qq-card__content');
    expect(content.textContent).toBe('Main question content');

    const footer = screen.getByTestId('card-footer');
    expect(footer.className).toContain('qq-card__footer');
    expect(footer.textContent).toBe('Action button here');
  });

  it('renders all variants correctly', () => {
    const variants: CardVariant[] = [
      'default',
      'bordered',
      'flat',
      'interactive',
      'glass',
      'elevated',
    ];

    const { rerender } = render(
      <Card variant="default" data-testid="variant-card">
        Content
      </Card>
    );

    for (const variant of variants) {
      rerender(
        <Card variant={variant} data-testid="variant-card">
          Content
        </Card>
      );
      const card = screen.getByTestId('variant-card');
      expect(card.className).toContain(`qq-card--${variant}`);
    }
  });

  it('renders all padding scale options correctly', () => {
    const paddings: CardPadding[] = ['none', 'sm', 'md', 'lg'];

    const { rerender } = render(
      <Card padding="md" data-testid="padding-card">
        Content
      </Card>
    );

    for (const padding of paddings) {
      rerender(
        <Card padding={padding} data-testid="padding-card">
          Content
        </Card>
      );
      const card = screen.getByTestId('padding-card');
      expect(card.className).toContain(`qq-card--p-${padding}`);
    }
  });

  it('supports custom heading levels in CardTitle', () => {
    const levels = [
      { as: 'h1' as const, level: 1 },
      { as: 'h2' as const, level: 2 },
      { as: 'h3' as const, level: 3 },
      { as: 'h4' as const, level: 4 },
      { as: 'h5' as const, level: 5 },
      { as: 'h6' as const, level: 6 },
    ];

    for (const { as, level } of levels) {
      const { unmount } = render(<CardTitle as={as}>Heading Level {level}</CardTitle>);
      const heading = screen.getByRole('heading', { level, name: `Heading Level ${level}` });
      expect(heading).toBeDefined();
      expect(heading.tagName.toLowerCase()).toBe(`h${level}`);
      unmount();
    }
  });

  it('forwards refs correctly to all subcomponents', () => {
    const cardRef = createRef<HTMLDivElement>();
    const headerRef = createRef<HTMLDivElement>();
    const titleRef = createRef<HTMLHeadingElement>();
    const descRef = createRef<HTMLParagraphElement>();
    const contentRef = createRef<HTMLDivElement>();
    const footerRef = createRef<HTMLDivElement>();

    render(
      <Card ref={cardRef}>
        <CardHeader ref={headerRef}>
          <CardTitle ref={titleRef}>Title</CardTitle>
          <CardDescription ref={descRef}>Description</CardDescription>
        </CardHeader>
        <CardContent ref={contentRef}>Content</CardContent>
        <CardFooter ref={footerRef}>Footer</CardFooter>
      </Card>
    );

    expect(cardRef.current).toBeInstanceOf(HTMLDivElement);
    expect(headerRef.current).toBeInstanceOf(HTMLDivElement);
    expect(titleRef.current).toBeInstanceOf(HTMLHeadingElement);
    expect(descRef.current).toBeInstanceOf(HTMLParagraphElement);
    expect(contentRef.current).toBeInstanceOf(HTMLDivElement);
    expect(footerRef.current).toBeInstanceOf(HTMLDivElement);
  });

  it('merges custom className and forwards native HTML attributes', () => {
    const handleClick = vi.fn();
    render(
      <Card
        className="custom-card-class"
        data-testid="custom-card"
        id="unique-card-id"
        aria-label="Interactive Card"
        onClick={handleClick}
      >
        <CardHeader className="custom-header">
          <CardTitle className="custom-title">Title</CardTitle>
          <CardDescription className="custom-desc">Desc</CardDescription>
        </CardHeader>
        <CardContent className="custom-content">Body</CardContent>
        <CardFooter className="custom-footer">Footer</CardFooter>
      </Card>
    );

    const card = screen.getByTestId('custom-card');
    expect(card.className).toContain('custom-card-class');
    expect(card.className).toContain('qq-card');
    expect(card.id).toBe('unique-card-id');
    expect(card.getAttribute('aria-label')).toBe('Interactive Card');

    fireEvent.click(card);
    expect(handleClick).toHaveBeenCalledTimes(1);

    expect(document.querySelector('.custom-header')).toBeDefined();
    expect(document.querySelector('.custom-title')).toBeDefined();
    expect(document.querySelector('.custom-desc')).toBeDefined();
    expect(document.querySelector('.custom-content')).toBeDefined();
    expect(document.querySelector('.custom-footer')).toBeDefined();
  });
});
