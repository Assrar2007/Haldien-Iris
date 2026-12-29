'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useReserve } from '@/providers/ReserveProvider';
import { useSectionSpy } from '@/hooks/useSectionSpy';
import { NAV_ITEMS, NAV_SECTION_IDS } from '@/content/nav';
import { Button } from '@/components/ui/Button';

export function GlobalNav() {
  const { openReserve } = useReserve();
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Only spy on sections that exist on this route.
  const activeSection = useSectionSpy(isHome ? NAV_SECTION_IDS : []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Escape closes the drawer and returns focus to the control that opened it.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        !drawerRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [menuOpen]);

  // A resize past the desktop breakpoint leaves no way to close the drawer.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const isCurrent = (sectionId: string | null, href: string) => {
    if (sectionId === null) return pathname === href;
    return isHome && activeSection === sectionId;
  };

  return (
    <header
      className="nav-root"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 'var(--nav-h)',
        zIndex: 'var(--z-nav)',
        backgroundColor: 'rgba(11, 11, 13, 0.82)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--sp-5)',
        }}
      >
        <Link
          href="/"
          className="nav-brand"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9375rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: 'var(--c-ivory)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flex: '0 0 auto',
          }}
        >
          <span className="nav-brand__dot" aria-hidden="true" />
          HALDEN IRIS
        </Link>

        <nav
          aria-label="Primary"
          className="nav-desktop"
          style={{ alignItems: 'center', gap: 'var(--sp-5)' }}
        >
          {NAV_ITEMS.map((item) => {
            const current = isCurrent(item.sectionId, item.href);
            // In-page jumps must stay native anchors so the hash lands.
            return item.sectionId === null ? (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={current ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={current ? 'true' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '0 0 auto' }}>
          <Button size="sm" variant="primary" onClick={openReserve}>
            Reserve
          </Button>

          <button
            ref={toggleRef}
            type="button"
            className="nav-menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls={drawerId}
          >
            <span className="nav-menu-btn__bar" aria-hidden="true" />
            <span className="nav-menu-btn__bar" aria-hidden="true" />
            <span className="nav-menu-btn__bar" aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id={drawerId}
          ref={drawerRef}
          aria-label="Mobile"
          className="nav-drawer"
        >
          {NAV_ITEMS.map((item) => {
            const current = isCurrent(item.sectionId, item.href);
            return item.sectionId === null ? (
              <Link
                key={item.href}
                href={item.href}
                className="nav-drawer__link"
                onClick={closeMenu}
                aria-current={current ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="nav-drawer__link"
                onClick={closeMenu}
                aria-current={current ? 'true' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
