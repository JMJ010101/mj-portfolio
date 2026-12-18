import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface PortfolioState {
  /** 월드맵에서 선택된 스테이지 index */
  selected: number;
  /** 일반 모드(게임 UI 끄기) */
  plainMode: boolean;
  select: (index: number) => void;
  move: (delta: number, total: number) => number;
  togglePlain: () => void;
}

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set, get) => ({
      selected: 0,
      plainMode: false,
      select: (index) => set({ selected: index }),
      move: (delta, total) => {
        const next = (get().selected + delta + total) % total;
        set({ selected: next });
        return next;
      },
      togglePlain: () => set({ plainMode: !get().plainMode }),
    }),
    {
      name: 'minjoo-portfolio',
      // 다음 방문 때도 유지할 값은 일반 모드 하나뿐
      partialize: (s) => ({ plainMode: s.plainMode }),
      // 서버 렌더 결과와 어긋나지 않도록, 브라우저에서 마운트된 뒤에 복원한다
      skipHydration: true,
    },
  ),
);
