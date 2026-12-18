'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

/**
 * 마우스 위치를 -1~1 값으로 바꿔 부모 요소의 CSS 변수(--px, --py)에 넣는다.
 * 레이어는 .parallax-layer + style={{'--d': 깊이}} 로 움직인다.
 * state를 쓰지 않아서 마우스를 움직여도 React 리렌더가 일어나지 않는다.
 */
export function useParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const frame = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const plain = usePortfolioStore((s) => s.plainMode);
  const disabled = reduced || plain;

  const set = useCallback((x: number, y: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--px', x.toFixed(3));
    el.style.setProperty('--py', y.toFixed(3));
  }, []);

  useEffect(() => {
    if (disabled) set(0, 0);
  }, [disabled, set]);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      if (disabled || e.pointerType === 'touch') return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * -2));
      const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * -2));
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => set(x, y));
    },
    [disabled, set],
  );

  const onPointerLeave = useCallback(() => set(0, 0), [set]);

  return { ref, onPointerMove, onPointerLeave };
}

/** 레이어 깊이를 style 로 넘길 때 쓰는 헬퍼 */
export const depth = (d: number) => ({ '--d': d }) as React.CSSProperties;
