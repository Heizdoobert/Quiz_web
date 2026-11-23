'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';

export interface SearchBoxProps {
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: (query: string) => void;
  onClear?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
  size?: 'sm' | 'md' | 'lg';
  debounceMs?: number;
  showShortcut?: boolean;
  className?: string;
}

export default function SearchBox({
  defaultValue = '',
  value: controlledValue,
  onChange,
  onSubmit,
  onClear,
  placeholder = 'Search questions & trivia...',
  autoFocus = false,
  size = 'md',
  debounceMs = 300,
  showShortcut = true,
  className = '',
}: SearchBoxProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);

  const currentValue = isControlled ? controlledValue : internalValue;

  // Sync internal state if controlled value changes
  useEffect(() => {
    if (isControlled) {
      setInternalValue(controlledValue);
    }
  }, [isControlled, controlledValue]);

  // Clean up debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  // Keyboard shortcut listener: press '/' to focus search input
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const activeElement = document.activeElement;
        const tagName = activeElement?.tagName.toLowerCase();
        const isEditable = (activeElement as HTMLElement)?.isContentEditable;

        if (tagName !== 'input' && tagName !== 'textarea' && !isEditable) {
          event.preventDefault();
          inputRef.current?.focus();
        }
      } else if (event.key === 'Escape' && document.activeElement === inputRef.current) {
        inputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerChange = useCallback(
    (newValue: string) => {
      if (onChange) {
        if (debounceTimerRef.current) {
          clearTimeout(debounceTimerRef.current);
        }
        debounceTimerRef.current = setTimeout(() => {
          onChange(newValue);
        }, debounceMs);
      }
    },
    [onChange, debounceMs]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    if (!isControlled) {
      setInternalValue(nextVal);
    }
    triggerChange(nextVal);
  };

  const handleClear = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    if (!isControlled) {
      setInternalValue('');
    }
    onChange?.('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    const query = currentValue.trim();
    if (onSubmit) {
      onSubmit(query);
    } else if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  // Size styling tokens
  const sizeStyles = {
    sm: {
      wrapper: 'px-2.5 py-1.5 text-xs',
      icon: 'w-3.5 h-3.5',
      kbd: 'min-w-4 h-4 text-[10px] px-1',
    },
    md: {
      wrapper: 'px-3.5 py-2 text-sm',
      icon: 'w-4 h-4',
      kbd: 'min-w-5 h-5 text-[11px] px-1.5',
    },
    lg: {
      wrapper: 'px-4 py-3 text-base sm:text-lg',
      icon: 'w-5 h-5',
      kbd: 'min-w-6 h-6 text-xs px-2',
    },
  }[size];

  return (
    <form
      action="/search"
      method="GET"
      role="search"
      onSubmit={handleSubmit}
      className={`glass group relative flex items-center gap-2.5 rounded-xl border transition-all duration-200 ${
        isFocused
          ? 'border-vivid-orange/70 bg-cyber-violet/90 ring-2 ring-vivid-orange/25 shadow-[0_0_20px_rgba(255,107,0,0.2)]'
          : 'border-cyber-border bg-cyber-violet/70 hover:border-vivid-orange/40 hover:bg-cyber-violet/80 shadow-md shadow-deep-space/40'
      } ${sizeStyles.wrapper} ${className}`}
    >
      {/* Search Icon with glowing accent when focused */}
      <Search
        className={`shrink-0 transition-colors duration-200 ${sizeStyles.icon} ${
          isFocused ? 'text-bright-orange' : 'text-slate-400 group-hover:text-slate-300'
        }`}
        aria-hidden="true"
      />

      {/* Omni-search Input */}
      <input
        ref={inputRef}
        type="search"
        name="q"
        value={currentValue}
        onChange={handleInputChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        aria-label="Search questions and topics"
        autoFocus={autoFocus}
        autoComplete="off"
        className="w-full bg-transparent font-medium text-slate-100 placeholder:text-slate-400/80 outline-none transition-all"
      />

      {/* Suffix icons: Clear button or Keyboard shortcut indicator */}
      <div className="flex items-center gap-1.5 shrink-0">
        {currentValue ? (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search query"
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-cyber-violet-light/80 transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange"
          >
            <X className={sizeStyles.icon} />
          </button>
        ) : showShortcut ? (
          <kbd
            className={`hidden sm:inline-flex items-center justify-center font-mono font-bold text-slate-400 bg-cyber-violet-light/80 border border-cyber-border rounded shadow-xs pointer-events-none select-none transition-opacity ${sizeStyles.kbd} ${
              isFocused ? 'opacity-30' : 'opacity-80'
            }`}
            title="Press / to focus search"
          >
            /
          </kbd>
        ) : null}
      </div>
    </form>
  );
}
