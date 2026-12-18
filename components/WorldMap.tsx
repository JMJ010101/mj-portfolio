'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Pixel from './Pixel';
import QuestBadge from './QuestBadge';
import { projects, type Project } from '@/data/projects';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useParallax, depth } from '@/hooks/useParallax';

/** 디자인 시안의 맵 무대 크기. 안쪽 좌표는 모두 이 기준(px)이고, 화면에 맞춰 통째로 확대·축소한다. */
const STAGE_W = 1440;
const STAGE_H = 828;
const LIFT = 10; // 선택된 섬이 튀어오르는 높이

/** 섬 위에서 캐릭터가 서는 자리 (화살표 마커 포함) */
const charPos = (p: Project) =>
  p.kind === 'main' ? { left: p.map.x + 192, top: p.map.y + 104 } : { left: p.map.x + 112, top: p.map.y + 40 };

/** 무대를 감싼 영역 크기에 맞춰 scale 값을 계산한다 */
function useFitScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.max(0.4, Math.min(width / STAGE_W, height / STAGE_H)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return { ref, scale };
}

export default function WorldMap() {
  const selected = usePortfolioStore((s) => s.selected);
  const select = usePortfolioStore((s) => s.select);
  const move = usePortfolioStore((s) => s.move);
  const islandRefs = useRef<(HTMLElement | null)[]>([]);
  const { ref: fitRef, scale } = useFitScale();
  const { ref: parRef, onPointerMove, onPointerLeave } = useParallax<HTMLDivElement>();

  const active = projects[selected] ?? projects[0];
  const char = charPos(active);

  // 방향키로 스테이지 이동 → 포커스도 같이 옮겨서 Enter로 바로 입장할 수 있게
  const onKeyDown = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = move(d, projects.length);
    islandRefs.current[next]?.focus();
  };

  return (
    <div ref={fitRef} className="relative h-[calc(100dvh-76px)] min-h-[480px] w-full overflow-hidden bg-ocean">
      <div
        ref={parRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onKeyDown={onKeyDown}
        className="absolute left-1/2 top-1/2 origin-center"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {/* 먼 레이어: 물결 */}
        <div aria-hidden className="parallax-layer absolute -left-10 -top-10" style={depth(6)}>
          <Pixel src="/pixel/map-waves.svg" width={1520} height={980} />
        </div>

        {/* 섬 레이어 */}
        <div className="parallax-layer absolute inset-0" style={depth(10)}>
          <div className="px-chip absolute left-8 top-6 flex flex-col gap-0.5 bg-ink px-3.5 py-2">
            <span className="font-pixel text-xl tracking-wide text-gold">WORLD MAP</span>
            <span className="font-title text-base">스테이지 {projects.length}곳 · 모두 열림</span>
          </div>

          {projects.map((p, i) => {
            const isActive = i === selected;
            const common = {
              ref: (el: HTMLElement | null) => {
                islandRefs.current[i] = el;
              },
              onMouseEnter: () => select(i),
              onFocus: () => select(i),
              className:
                'absolute block border-0 bg-transparent p-0 text-inherit no-underline transition-transform duration-150 ease-[steps(2)]',
              style: { left: p.map.x, top: p.map.y, width: p.map.w, height: p.map.h, transform: `translateY(${isActive ? -LIFT : 0}px)` },
            };
            const inner = (
              <>
                <Pixel src={`/pixel/island-${p.theme}.svg`} width={p.map.w} height={p.map.h} />
                <span
                  className="px-chip absolute left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap bg-ink px-3 py-1.5"
                  style={{ top: p.map.h - 30 }}
                >
                  <span className={`font-pixel text-[15px] ${p.kind === 'main' ? 'text-gold' : 'text-cyan'}`}>
                    {p.kind === 'main' ? '★' : '◆'} {p.no}
                  </span>
                  <span className={`font-title ${p.kind === 'main' ? 'text-xl' : 'text-[17px]'}`}>{p.name}</span>
                </span>
              </>
            );
            const label = `${p.kind === 'main' ? '메인' : '사이드'} 퀘스트 ${p.no}, ${p.ready ? p.name : p.themeName}. ${p.ready ? '상세 보기' : '준비 중'}`;

            return p.ready ? (
              <Link key={p.slug} href={`/stage/${p.slug}`} aria-label={label} {...common}>
                {inner}
              </Link>
            ) : (
              <button key={p.slug} type="button" aria-label={label} onClick={() => select(i)} {...common}>
                {inner}
              </button>
            );
          })}

          {/* 선택한 섬 위에 서 있는 캐릭터 */}
          <div
            aria-hidden
            className="pointer-events-none absolute z-10 transition-[left,top] duration-200 ease-[steps(4)]"
            style={{ left: char.left, top: char.top - LIFT }}
          >
            <div className="flex animate-bob flex-col items-center gap-1">
              <Pixel src="/pixel/marker.svg" width={20} height={16} />
              <Pixel src="/pixel/char.svg" width={56} height={72} />
            </div>
          </div>

          {/* 말풍선(툴팁) */}
          <div
            role="status"
            aria-live="polite"
            className="px-paper absolute z-20 flex flex-col gap-2.5 px-5 pb-[22px] pt-[18px]"
            style={{ left: active.map.tipX, top: active.map.tipY, width: active.map.tipW }}
          >
            <div className="flex items-center justify-between gap-2.5">
              <QuestBadge kind={active.kind} no={active.no} size="sm" />
              <span className="whitespace-nowrap font-title text-base text-line">{active.themeName}</span>
            </div>
            <p className="font-title text-[32px] leading-tight text-ink">{active.name}</p>
            {active.tagline && <p className="font-title text-xl leading-snug text-rose [word-break:keep-all]">{active.tagline}</p>}
            <p className="text-[15px] leading-relaxed">{active.summary}</p>
            <div className="flex flex-wrap gap-x-2.5 gap-y-2 p-0.5">
              {active.tags.map((t) => (
                <span key={t} className="px-chip bg-lilac px-2 py-0.5 text-[13px] font-medium">
                  {t}
                </span>
              ))}
            </div>
            {active.ready ? (
              <div className="mt-1.5 flex items-center justify-between">
                <Link href={`/stage/${active.slug}`} className="px-btn inline-flex min-h-11 items-center px-[18px] py-2.5 font-title text-[19px] no-underline">
                  입장하기 ▶
                </Link>
                <span className="font-pixel text-sm text-line">ENTER</span>
              </div>
            ) : (
              <p className="mt-1 bg-lilac px-3 py-2.5 font-title text-[17px] text-line">준비 중인 스테이지예요 · 곧 열려요</p>
            )}
          </div>
        </div>

        {/* 가까운 레이어: 구름 */}
        <div aria-hidden className="parallax-layer pointer-events-none absolute inset-0 z-30" style={depth(26)}>
          <Pixel src="/pixel/cloud.svg" width={108} height={48} className="absolute right-6 top-2" />
          <Pixel src="/pixel/cloud.svg" width={108} height={48} className="absolute -left-14 top-[460px]" />
          <Pixel src="/pixel/cloud.svg" width={108} height={48} className="absolute -right-4 top-[580px]" />
        </div>

        {/* 하단 안내창 */}
        <div className="px-panel absolute bottom-7 left-8 right-8 z-40 flex min-h-[104px] items-center justify-between gap-6 px-7 py-[18px]">
          <div className="flex items-start gap-3.5">
            <span aria-hidden className="animate-blink font-pixel text-[22px] leading-snug text-gold">▶</span>
            <div className="flex flex-col gap-2">
              <p className="text-lg">가고 싶은 맵을 골라 보세요! 모든 스테이지가 처음부터 열려 있어요.</p>
              <p className="flex items-center gap-2 text-[15px] text-muted">
                <Key>←</Key>
                <Key>→</Key> 맵 고르기
                <span className="w-2.5" />
                <Key>ENTER</Key> 입장
                <span className="w-2.5" />
                마우스를 올리면 미리보기
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="px-chip flex items-center gap-2 bg-ink px-3 py-2">
              <span className="font-pixel text-[15px] text-gold">★ MAIN QUEST</span>
              <span className="font-title text-base">대표 프로젝트</span>
            </span>
            <span className="px-chip flex items-center gap-2 bg-ink px-3 py-2">
              <span className="font-pixel text-[15px] text-cyan">◆ SIDE QUEST</span>
              <span className="font-title text-base">추가 프로젝트</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <kbd className="px-chip bg-cream px-1.5 font-pixel text-sm text-ink">{children}</kbd>;
}
