import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import SearchBox from '../SearchBox';

// Mock next/navigation
const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe('SearchBox', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders search input with role="search" and glassmorphic container', () => {
    render(<SearchBox placeholder="Search trivia..." />);

    const form = screen.getByRole('search');
    expect(form).toBeDefined();

    const input = screen.getByRole('searchbox');
    expect(input).toBeDefined();
    expect(input.getAttribute('placeholder')).toBe('Search trivia...');
  });

  it('renders keyboard shortcut hint "/" when input is empty', () => {
    render(<SearchBox showShortcut={true} />);

    const kbd = screen.getByText('/');
    expect(kbd).toBeDefined();
  });

  it('focuses the input when "/" key is pressed on window', () => {
    render(<SearchBox />);

    const input = screen.getByRole('searchbox');
    expect(document.activeElement).not.toBe(input);

    fireEvent.keyDown(window, { key: '/' });
    expect(document.activeElement).toBe(input);
  });

  it('does not focus search input when typing "/" inside another text input', () => {
    render(
      <div>
        <input data-testid="other-input" />
        <SearchBox />
      </div>
    );

    const otherInput = screen.getByTestId('other-input');
    otherInput.focus();
    expect(document.activeElement).toBe(otherInput);

    fireEvent.keyDown(otherInput, { key: '/' });
    const searchInput = screen.getByRole('searchbox');
    expect(document.activeElement).not.toBe(searchInput);
    expect(document.activeElement).toBe(otherInput);
  });

  it('debounces the onChange callback', () => {
    const handleChange = vi.fn();
    render(<SearchBox onChange={handleChange} debounceMs={300} />);

    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'science' } });

    // Should not fire immediately
    expect(handleChange).not.toHaveBeenCalled();

    // Fast-forward 200ms -> still not called
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(handleChange).not.toHaveBeenCalled();

    // Fast-forward remaining 100ms -> called with value
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(handleChange).toHaveBeenCalledWith('science');
  });

  it('displays clear button when text is present and clears text on click', () => {
    const handleChange = vi.fn();
    const handleClear = vi.fn();
    render(
      <SearchBox
        defaultValue="web3"
        onChange={handleChange}
        onClear={handleClear}
      />
    );

    const input = screen.getByRole('searchbox') as HTMLInputElement;
    expect(input.value).toBe('web3');

    // Clear button should be present
    const clearButton = screen.getByRole('button', { name: /clear search query/i });
    expect(clearButton).toBeDefined();

    fireEvent.click(clearButton);

    expect(input.value).toBe('');
    expect(handleChange).toHaveBeenCalledWith('');
    expect(handleClear).toHaveBeenCalledTimes(1);
  });

  it('calls onSubmit on form submit', () => {
    const handleSubmit = vi.fn();
    render(<SearchBox defaultValue="history" onSubmit={handleSubmit} />);

    const form = screen.getByRole('search');
    fireEvent.submit(form);

    expect(handleSubmit).toHaveBeenCalledWith('history');
  });

  it('navigates to /search?q=... when no onSubmit prop is provided', () => {
    render(<SearchBox defaultValue="defi" />);

    const form = screen.getByRole('search');
    fireEvent.submit(form);

    expect(mockPush).toHaveBeenCalledWith('/search?q=defi');
  });
});
