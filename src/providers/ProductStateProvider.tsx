'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { ProductState, DEFAULT_PRODUCT_STATE } from '@/lib/product/types';
import { ModelId } from '@/content/models';
import { FinishId, KitId, CardId } from '@/content/options';
import { resolveCompatibilityWithReport } from '@/lib/product/compatibility';
import { serializeStateToQuery, parseQueryToState } from '@/lib/product/codec';

interface ProductStateContextValue {
  state: ProductState;
  /**
   * Notes describing any option the last change had to rewrite for
   * compatibility. Empty when the change was applied as asked.
   */
  conflicts: string[];
  dismissConflicts: () => void;
  setModel: (model: ModelId) => void;
  setFinish: (finish: FinishId) => void;
  setKit: (kit: KitId) => void;
  setCard: (card: CardId) => void;
}

const ProductStateContext = createContext<ProductStateContextValue | null>(null);

export function ProductStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProductState>(DEFAULT_PRODUCT_STATE);
  const [conflicts, setConflicts] = useState<string[]>([]);

  // Hydrate from the URL once on mount, and follow back/forward navigation.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    setState(parseQueryToState(window.location.search));

    const onPopState = () => {
      setState(parseQueryToState(window.location.search));
      setConflicts([]);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Mirror state onto the document and the query string, so a build is
  // shareable and the CSS finish hooks stay in sync.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('data-model', state.model);
    root.setAttribute('data-finish', state.finish);
    root.setAttribute('data-kit', state.kit);
    root.setAttribute('data-card', state.card);

    const query = serializeStateToQuery(state);
    if (window.location.search !== `?${query}`) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}?${query}${window.location.hash}`
      );
    }
  }, [state]);

  const applyChange = useCallback((patch: Partial<ProductState>) => {
    setState((prev) => {
      const { state: next, changes } = resolveCompatibilityWithReport({
        ...prev,
        ...patch,
      });
      setConflicts(changes);
      return next;
    });
  }, []);

  const setModel = useCallback((model: ModelId) => applyChange({ model }), [applyChange]);
  const setFinish = useCallback((finish: FinishId) => applyChange({ finish }), [applyChange]);
  const setKit = useCallback((kit: KitId) => applyChange({ kit }), [applyChange]);
  const setCard = useCallback((card: CardId) => applyChange({ card }), [applyChange]);
  const dismissConflicts = useCallback(() => setConflicts([]), []);

  const value = useMemo(
    () => ({
      state,
      conflicts,
      dismissConflicts,
      setModel,
      setFinish,
      setKit,
      setCard,
    }),
    [state, conflicts, dismissConflicts, setModel, setFinish, setKit, setCard]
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
