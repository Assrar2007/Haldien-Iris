'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface ReserveContextValue {
  isOpen: boolean;
  openReserve: () => void;
  closeReserve: () => void;
}

const ReserveContext = createContext<ReserveContextValue | null>(null);

export function ReserveProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openReserve = useCallback(() => setIsOpen(true), []);
  const closeReserve = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({
      isOpen,
      openReserve,
      closeReserve,
    }),
    [isOpen, openReserve, closeReserve]
  );

  return (
    <ReserveContext.Provider value={value}>
      {children}
    </ReserveContext.Provider>
  );
}

export function useReserve(): ReserveContextValue {
  const ctx = useContext(ReserveContext);
  if (!ctx) {
    throw new Error('useReserve must be used within ReserveProvider');
  }
  return ctx;
}
