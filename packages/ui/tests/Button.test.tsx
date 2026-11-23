import React, { createRef } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button, type ButtonVariant, type ButtonSize } from '../src/components/Button';

describe('Button Primitive (Sunset Cyber Design System)', () => {
  it('renders button with label and defaults to primary variant and md size', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeDefined();
    expect(button.className).toContain('qq-btn');
    expect(button.className).toContain('qq-btn--primary');
    expect(button.className).toContain('qq-btn--md');
    expect((button as HTMLButtonElement).type).toBe('button');
    expect((button as HTMLButtonElement).disabled).toBe(false);
  });

  it('renders all Sunset Cyber variants correctly', () => {
    const variants: ButtonVariant[] = [
      'primary',
      'secondary',
      'outline',
      'outline-glow',
      'ghost',
      'danger',
      'destructive',
      'cyber-accent',
    ];

    variants.forEach((variant) => {
      const { unmount } = render(<Button variant={variant}>{variant}</Button>);
      const button = screen.getByRole('button', { name: variant });
      expect(button.className).toContain(`qq-btn--${variant}`);
      unmount();
    });
  });

  it('renders all sizes correctly including icon', () => {
    const sizes: ButtonSize[] = ['sm', 'md', 'lg', 'icon'];

    sizes.forEach((size) => {
      const { unmount } = render(
        <Button size={size} aria-label={`size-${size}`}>
          {size}
        </Button>
      );
      const button = screen.getByLabelText(`size-${size}`);
      expect(button.className).toContain(`qq-btn--${size}`);
      unmount();
    });
  });

  it('handles click events when enabled', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Submit</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disables button when disabled prop is true and does not fire click', () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Disabled</Button>);
    const button = screen.getByRole('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('shows loading spinner, sets aria-busy, adds loading class, and disables button when loading is true', () => {
    const handleClick = vi.fn();
    render(
      <Button
        loading
        onClick={handleClick}
        icon={<span data-testid="test-icon">★</span>}
      >
        Loading Action
      </Button>
    );
    const button = screen.getByRole('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.className).toContain('qq-btn--loading');
    expect(button.querySelector('.qq-btn__spinner')).toBeDefined();
    // Icon should not render while loading
    expect(screen.queryByTestId('test-icon')).toBeNull();

    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('renders left and right icon slots', () => {
    render(
      <Button
        icon={<span data-testid="left-icon">★</span>}
        iconRight={<span data-testid="right-icon">→</span>}
      >
        Icon Button
      </Button>
    );
    expect(screen.getByTestId('left-icon')).toBeDefined();
    expect(screen.getByTestId('right-icon')).toBeDefined();
    expect(screen.getByRole('button').querySelector('.qq-btn__icon')).toBeDefined();
    expect(screen.getByRole('button').querySelector('.qq-btn__icon-right')).toBeDefined();
  });

  it('renders icon button variant with size="icon"', () => {
    render(
      <Button size="icon" aria-label="Favorite">
        <span data-testid="heart-icon">♥</span>
      </Button>
    );
    const button = screen.getByRole('button', { name: /favorite/i });
    expect(button.className).toContain('qq-btn--icon');
    expect(screen.getByTestId('heart-icon')).toBeDefined();
  });

  it('hides children in size="icon" when loading to prevent layout overflow', () => {
    render(
      <Button size="icon" loading aria-label="Loading Favorite">
        <span data-testid="heart-icon">♥</span>
      </Button>
    );
    expect(screen.queryByTestId('heart-icon')).toBeNull();
    const button = screen.getByRole('button', { name: /loading favorite/i });
    expect(button.querySelector('.qq-btn__spinner')).toBeDefined();
  });

  it('correctly forwards ref to native HTMLButtonElement', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Ref Button</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current?.textContent).toContain('Ref Button');
  });

  it('supports custom className and button type', () => {
    render(
      <Button className="custom-class-123" type="submit">
        Submit Form
      </Button>
    );
    const button = screen.getByRole('button') as HTMLButtonElement;
    expect(button.className).toContain('custom-class-123');
    expect(button.type).toBe('submit');
  });
});
