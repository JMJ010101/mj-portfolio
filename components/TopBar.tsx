'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ModeToggle from './ModeToggle';
import { profile } from '@/data/profile';

const NAV = [
  { href: '/map', label: '월드맵' },
  { href: '/status', label: '캐릭터 정보' },
];

export default function TopBar({ back = false }: { back?: boolean }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b-4 border-line bg-ink">
      <div className="mx-auto flex min-h-[72px] max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 md:px-8">
        <div className="flex items-center gap-5">
          <Link href="/" className="font-pixel text-lg font-bold tracking-wide text-gold no-underline md:text-[22px]">
            MINJOO QUEST
          </Link>
          {back && (
            <Link href="/map" className="px-btn-dark hidden min-h-11 items-center px-4 py-2 font-title text-lg sm:inline-flex">
              ◀ 월드맵으로 돌아가기
            </Link>
          )}
        </div>
        <nav aria-label="주요 메뉴" className="flex flex-wrap items-center gap-1 md:gap-2">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? 'page' : undefined}
                className={`px-3 py-2 font-title text-base text-cream no-underline md:text-xl ${active ? 'bg-panel-2' : 'hover:bg-panel'}`}
              >
                {n.label}
              </Link>
            );
          })}
          <a href={profile.github} target="_blank" rel="noreferrer" className="px-3 py-2 font-pixel text-base text-cream no-underline hover:bg-panel md:text-lg">
            GitHub ↗
          </a>
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}
