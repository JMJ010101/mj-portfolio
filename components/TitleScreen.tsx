'use client';

import Link from 'next/link';
import Pixel from './Pixel';
import ModeToggle from './ModeToggle';
import { useParallax, depth } from '@/hooks/useParallax';
import { profile } from '@/data/profile';

// 해 질 녘 하늘: 그라데이션 대신 픽셀 느낌의 계단식 색 띠
const SKY = ['#241c4a', '#2b2259', '#342a68', '#3f3176', '#4c3982', '#5d428d', '#714b94', '#87569a'];

export default function TitleScreen() {
  const { ref, onPointerMove, onPointerLeave } = useParallax<HTMLDivElement>();

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#241c4a]"
    >
      {/* ── 배경 레이어 (뒤 → 앞) ── */}
      <div aria-hidden className="absolute inset-0 -z-10 flex flex-col">
        {SKY.map((c) => (
          <div key={c} className="flex-1" style={{ background: c }} />
        ))}
        <div className="h-[140px] bg-[#2f6b4f]" />
      </div>
      <div aria-hidden className="parallax-layer pixel-strip animate-twinkle absolute -inset-x-10 top-0 -z-10 h-[440px]" style={{ ...depth(4), backgroundImage: 'url(/pixel/title-stars.svg)' }} />
      <div aria-hidden className="parallax-layer pixel-strip absolute -inset-x-10 bottom-[360px] -z-10 h-[240px]" style={{ ...depth(4), backgroundImage: 'url(/pixel/title-clouds.svg)' }} />
      <div aria-hidden className="parallax-layer pixel-strip absolute -inset-x-10 bottom-[136px] -z-10 h-[320px]" style={{ ...depth(10), backgroundImage: 'url(/pixel/title-mountains.svg)' }} />
      <div aria-hidden className="parallax-layer pixel-strip absolute -inset-x-10 bottom-[60px] -z-10 h-[200px]" style={{ ...depth(18), backgroundImage: 'url(/pixel/title-hills.svg)' }} />
      <div aria-hidden className="parallax-layer pixel-strip absolute -inset-x-10 -bottom-2 -z-10 h-[176px]" style={{ ...depth(30), backgroundImage: 'url(/pixel/title-ground.svg)' }}>
        {/* 캐릭터 + 검은 고양이 */}
        <div className="absolute bottom-[84px] left-[max(48px,12%)] flex items-end gap-3">
          <Pixel src="/pixel/char.svg" width={56} height={72} />
          <Pixel src="/pixel/cat.svg" width={56} height={44} />
        </div>
      </div>

      {/* ── 상단 ── */}
      <div className="flex items-start justify-between gap-4 px-5 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center gap-3">
          <span className="font-pixel text-lg font-bold tracking-wide text-gold md:text-[22px]">MINJOO QUEST</span>
          <span className="px-chip hidden bg-ink px-2 py-0.5 font-pixel text-[13px] text-muted sm:inline">PORTFOLIO v1.0</span>
        </div>
        <ModeToggle variant="full" />
      </div>

      {/* ── 가운데 타이틀 ── */}
      <main className="flex flex-1 flex-col items-center px-5 pb-[230px] pt-10 text-center md:pt-12">
        <p className="font-pixel text-base tracking-[3px] text-gold md:text-lg">★ PLAYER 1 ★</p>
        <h1 className="mt-3 font-title text-[64px] leading-none tracking-[3px] text-cream [text-shadow:5px_5px_0_#1b1530] md:text-[96px]">
          {profile.name}
        </h1>
        <p className="mt-3 font-pixel text-xl font-semibold tracking-[2px] text-gold [text-shadow:3px_3px_0_#1b1530] md:text-[32px]">
          {profile.role}
        </p>
        <p className="mt-4 max-w-[640px] text-base leading-relaxed text-cream [word-break:keep-all] [text-shadow:2px_2px_0_#1b1530] md:text-xl">
          {profile.intro}
        </p>
        <ul aria-label="주력 기술" className="mt-5 flex flex-wrap justify-center gap-3 md:gap-4">
          {profile.mainSkills.map((s) => (
            <li key={s} className="px-chip bg-ink px-3 py-1 font-pixel text-sm md:text-[17px]">
              {s}
            </li>
          ))}
        </ul>
        <Link
          href="/map"
          className="px-btn mt-10 inline-flex items-center gap-4 px-8 pb-5 pt-4 font-pixel text-2xl font-bold tracking-[2px] no-underline md:px-11 md:text-[32px]"
        >
          <span aria-hidden className="animate-blink">▶</span>PRESS START
        </Link>
        <Link href="/status" className="mt-6 bg-ink px-4 py-2 font-title text-lg text-cream no-underline md:text-xl">
          캐릭터 정보 먼저 보기 ›
        </Link>
      </main>

      {/* ── 하단 ── */}
      <div className="absolute inset-x-0 bottom-3 flex items-center justify-between gap-3 px-5 md:px-10">
        <p className="px-chip hidden bg-ink px-3 py-1 font-title text-base text-cream md:block">TIP · Tab으로 버튼을 고르고 Enter로 시작할 수 있어요</p>
        <p className="px-chip ml-auto bg-ink px-3 py-1 font-pixel text-sm text-muted">© 2026 {profile.nameEn}</p>
      </div>
    </div>
  );
}
