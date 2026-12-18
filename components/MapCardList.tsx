import Link from 'next/link';
import Pixel from './Pixel';
import QuestBadge from './QuestBadge';
import { projects } from '@/data/projects';

/** 모바일 · 일반 모드용 맵 카드 목록 */
export default function MapCardList() {
  return (
    <section aria-labelledby="maps-title" className="mx-auto max-w-[960px] px-4 pb-12 pt-8 md:px-8">
      <p className="font-pixel text-lg tracking-wide text-gold">WORLD MAP</p>
      <h1 id="maps-title" className="font-title text-3xl">
        스테이지 선택
      </h1>
      <p className="mt-1 text-[15px] text-muted">모든 스테이지가 열려 있어요. 카드를 눌러 입장하세요.</p>

      <ul className="mt-6 grid gap-8 p-1 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug} className="px-paper flex flex-col">
            <div aria-hidden className="flex h-[200px] items-center justify-center overflow-hidden bg-ocean">
              <Pixel
                src={`/pixel/island-${p.theme}.svg`}
                className={p.kind === 'main' ? 'w-[88%] max-w-[330px]' : 'w-[72%] max-w-[266px]'}
              />
            </div>
            <div className="flex flex-1 flex-col gap-2.5 px-[18px] pb-6 pt-[18px]">
              <div className="flex items-center justify-between gap-2">
                <QuestBadge kind={p.kind} no={p.no} size="sm" />
                <span className="font-title text-[15px] text-line">{p.themeName}</span>
              </div>
              <h2 className="font-title text-[30px] leading-tight text-ink">{p.name}</h2>
              {p.tagline && <p className="font-title text-xl leading-snug text-rose [word-break:keep-all]">{p.tagline}</p>}
              <p className="text-[15px] leading-relaxed">{p.summary}</p>
              <div className="flex flex-wrap gap-x-2.5 gap-y-2 p-0.5">
                {p.tags.map((t) => (
                  <span key={t} className="px-chip bg-lilac px-2 py-0.5 text-[13px] font-medium">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-1.5">
                {p.ready ? (
                  <Link href={`/stage/${p.slug}`} className="px-btn flex min-h-[50px] items-center justify-center gap-2 font-title text-xl no-underline">
                    입장하기 ▶
                  </Link>
                ) : (
                  <p className="bg-lilac p-3 text-center font-title text-lg text-violet">준비 중인 스테이지예요</p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
