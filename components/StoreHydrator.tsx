'use client';

import { useEffect } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

/** localStorage 값을 복원하고, 일반 모드를 <html data-mode>에 반영한다 */
export default function StoreHydrator() {
  const plainMode = usePortfolioStore((s) => s.plainMode);

  useEffect(() => {
    usePortfolioStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.mode = plainMode ? 'plain' : 'game';
  }, [plainMode]);

  return null;
}
