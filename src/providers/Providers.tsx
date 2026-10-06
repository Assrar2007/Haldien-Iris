'use client';

import React from 'react';
import { ProductStateProvider } from './ProductStateProvider';
import { ReserveProvider } from './ReserveProvider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ProductStateProvider>
      <ReserveProvider>
        {children}
      </ReserveProvider>
    </ProductStateProvider>
  );
}
