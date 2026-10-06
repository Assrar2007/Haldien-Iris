'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { ProductState, DEFAULT_PRODUCT_STATE } from '@/lib/product/types';
import { ModelId } from '@/content/models';
import { FinishId, KitId, CardId } from '@/content/options';
import { resolveCompatibility } from '@/lib/product/compatibility';
import { serializeStateToQuery, parseQueryToState } from '@/lib/product/codec';

interface ProductStateContextValue {
  state: ProductState;
  setModel: (model: ModelId) => void;
  setFinish: (finish: FinishId) => void;
  setKit: (kit: KitId) => void;
  setCard: (card: CardId) => void;
}

const ProductStateContext = createContext<ProductStateContextValue | null>(null);

export function ProductStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProductState>(DEFAULT_PRODUCT_STATE);

  // Initialize from URL on client mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlState = parseQueryToState(window.location.search);
    setState(urlState);

    const onPopState = () => {
      setState(parseQueryToState(window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync state to HTML attributes and URL query
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('data-model', state.model);
    root.setAttribute('data-finish', state.finish);
    root.setAttribute('data-kit', state.kit);
    root.setAttribute('data-card', state.card);

    const query = serializeStateToQuery(state);
    const newUrl = `${window.location.pathname}?${query}${window.location.hash}`;
    if (window.location.search !== `?${query}`) {
      window.history.replaceState(null, '', newUrl);
    }
  }, [state]);

  const setModel = useCallback((model: ModelId) => {
    setState((prev) => resolveCompatibility({ ...prev, model }));
  }, []);

  const setFinish = useCallback((finish: FinishId) => {
    setState((prev) => resolveCompatibility({ ...prev, finish }));
  }, []);

  const setKit = useCallback((kit: KitId) => {
    setState((prev) => resolveCompatibility({ ...prev, kit }));
  }, []);

  const setCard = useCallback((card: CardId) => {
    setState((prev) => resolveCompatibility({ ...prev, card }));
  }, []);

  const value = useMemo(
    () => ({
      state,
      setModel,
      setFinish,
      setKit,
      setCard,
    }),
    [state, setModel, setFinish, setKit, setCard]
  );

  return (
    <ProductStateContext.Provider value={value}>
      {children}
    </ProductStateContext.Provider>
  );
}

export function useProductState(): ProductStateContextValue {
  const ctx = useContext(ProductStateContext);
  if (!ctx) {
    throw new Error('useProductState must be used within ProductStateProvider');
  }
  return ctx;
}
