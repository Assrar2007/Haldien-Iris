'use client';

import React from 'react';

interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  /**
   * Maps a tab id to the id of the element it controls. Omit when no single
   * element is the panel — a dangling `aria-controls` is worse than none.
   */
  panelIdFor?: (id: string) => string;
  className?: string;
}

export function Tabs({
  tabs,
  activeId,
  onChange,
  ariaLabel,
  panelIdFor,
  className = '',
}: TabsProps) {
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    const nextTab = tabs[nextIndex];
    if (nextTab) {
      onChange(nextTab.id);
      document.getElementById(`tab-${nextTab.id}`)?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '4px',
        backgroundColor: 'var(--surface)',
        borderRadius: 'var(--r-pill)',
        border: '1px solid var(--line)',
        gap: '4px',
        maxWidth: '100%',
      }}
    >
      {tabs.map((tab, idx) => {
        const isActive = activeId === tab.id;
        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            className="tab"
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={panelIdFor ? panelIdFor(tab.id) : undefined}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            style={{
              padding: '10px 18px',
              minHeight: '40px',
              borderRadius: 'var(--r-pill)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8125rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: isActive ? 'var(--c-void)' : 'var(--text-2)',
              backgroundColor: isActive ? 'var(--c-ember)' : 'transparent',
              boxShadow: isActive ? 'var(--glow-ember)' : 'none',
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
