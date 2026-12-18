'use client';

import { usePortfolioStore } from '@/store/usePortfolioStore';

/** 일반 모드 스위치 — 켜면 게임 연출 없이 프로젝트 카드와 이력만 보여 준다 */
export default function ModeToggle({ variant = 'compact' }: { variant?: 'compact' | 'full' }) {
  const plain = usePortfolioStore((s) => s.plainMode);
  const toggle = usePortfolioStore((s) => s.togglePlain);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={plain}
      className={`px-btn-dark flex min-h-11 items-center gap-3 ${variant === 'full' ? 'px-4 py-2.5' : 'px-3 py-2'}`}
    >
      <span aria-hidden className={`relative block h-[22px] w-11 shadow-[0_0_0_3px_#1b1530] ${plain ? 'bg-[#6fd08a]' : 'bg-line'}`}>
        <span className={`absolute top-[3px] block size-4 bg-cream transition-[left] duration-150 ${plain ? 'left-[25px]' : 'left-[3px]'}`} />
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span className="font-title text-lg">일반 모드 {plain ? 'ON' : 'OFF'}</span>
        {variant === 'full' && <span className="text-xs text-muted">게임 UI 없이 프로젝트·이력만 보기</span>}
      </span>
    </button>
  );
}
