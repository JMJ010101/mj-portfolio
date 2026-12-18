import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import Pixel from '@/components/Pixel';
import { profile } from '@/data/profile';

export const metadata: Metadata = { title: '캐릭터 정보 · MINJOO QUEST' };

function PanelHead({ tag, title, color = 'text-gold' }: { tag: string; title: string; color?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className={`bg-ink px-2.5 py-1 font-pixel text-sm tracking-wide ${color}`}>{tag}</span>
      <h2 className="font-title text-[28px]">{title}</h2>
    </div>
  );
}

function SubHead({ en, ko }: { en: string; ko: string }) {
  return (
    <h3 className="flex items-baseline gap-2 text-gold">
      <span className="font-pixel text-[15px] tracking-wide">{en}</span>
      <span className="font-title text-lg">{ko}</span>
    </h3>
  );
}

export default function StatusPage() {
  return (
    <>
      <TopBar back />
      <div className="mx-auto max-w-[1440px] px-4 pb-16 md:px-20">
        <div className="flex flex-wrap items-end justify-between gap-3 pt-11">
          <div className="flex flex-col gap-1.5">
            <span className="font-pixel text-lg tracking-[2px] text-gold">CHARACTER STATUS</span>
            <h1 className="font-title text-[44px] md:text-[52px]">캐릭터 정보</h1>
          </div>
          <span className="font-title text-lg text-muted">스탯 = 주력 기술 · 장비 = 사용 도구 · 업적 = 자격증과 어학</span>
        </div>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[440px_minmax(0,1fr)]">
          {/* 왼쪽: 프로필 · 경력 · 교육 */}
          <section aria-label="프로필" className="px-panel flex flex-col gap-[22px] p-7">
            <div className="px-chip bg-[#9ed8f7] leading-none">
              <Pixel src="/pixel/portrait.svg" alt="개발자 캐릭터와 검은 고양이 픽셀 아트" className="h-auto w-full" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-pixel text-[15px] tracking-wide text-gold">PLAYER 1</span>
              <span className="font-title text-5xl leading-none">{profile.name}</span>
              <span className="px-chip mt-1.5 self-start bg-gold px-2.5 py-0.5 font-title text-lg text-ink">직업 · {profile.roleKo}</span>
            </div>

            <div className="flex flex-col gap-3">
              <SubHead en="QUEST HISTORY" ko="경력" />
              <ul className="flex flex-col gap-3.5 p-1">
                {profile.career.map((c) => (
                  <li key={c.company} className="px-cell flex flex-col gap-2 bg-paper px-5 pb-5 pt-[18px] text-panel">
                    <div className="flex items-center justify-between gap-2.5">
                      <span className="font-title text-[22px] text-ink">{c.company}</span>
                      <span className="px-chip bg-ink px-1.5 font-pixel text-xs text-gold">CAREER</span>
                    </div>
                    <span className="text-[15px] font-medium text-violet">
                      {c.role} · {c.period}
                    </span>
                    <p className="text-[15px] leading-relaxed">{c.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <SubHead en="TRAINING" ko="교육" />
              <ul className="flex flex-col gap-3.5 p-1">
                {profile.education.map((e) => (
                  <li key={e.title} className="px-cell flex flex-col gap-2 bg-paper px-5 pb-5 pt-[18px] text-panel">
                    <span className="font-title text-[22px] leading-snug text-ink [word-break:keep-all]">{e.title}</span>
                    <span className="text-[15px] font-medium text-violet">
                      {e.status}
                      {e.period && ` · ${e.period}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 오른쪽: 스탯 · 장비 · 업적 */}
          <div className="flex flex-col gap-9">
            <section className="px-panel flex flex-col gap-5 px-[30px] pb-8 pt-7">
              <PanelHead tag="STATS" title="스탯 · 주력 기술" />
              <ul className="grid gap-x-[18px] gap-y-4 p-1 md:grid-cols-2">
                {profile.stats.map((s) => (
                  <li key={s.name} className="px-cell grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-4 bg-paper px-[18px] py-4 text-panel">
                    <span className="flex size-14 items-center justify-center font-pixel text-[22px] font-bold" style={{ background: s.bg, color: s.fg }}>
                      {s.abbr}
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-pixel text-[22px] font-semibold text-ink">{s.name}</span>
                      <span className="text-[15px] text-violet">{s.used}</span>
                    </span>
                    <span className="px-chip bg-gold px-2 py-0.5 font-pixel text-[13px] text-ink">MAIN</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="px-panel flex flex-col gap-5 px-[30px] pb-8 pt-7">
              <PanelHead tag="EQUIPMENT" title="장비 · 사용 도구" />
              <ul className="grid grid-cols-2 gap-4 p-1 sm:grid-cols-3 xl:grid-cols-6">
                {profile.equipment.map((e) => (
                  <li key={e.name} className="px-cell flex flex-col items-center gap-2.5 bg-paper px-3 pb-[18px] pt-4 text-center text-panel">
                    <span className="flex size-[60px] items-center justify-center bg-[#f1e7cf]">
                      <Pixel src={`/pixel/icons/${e.icon}.svg`} />
                    </span>
                    <span className="font-pixel text-lg font-semibold text-ink">{e.name}</span>
                    <span className="font-title text-[15px] text-violet">{e.category}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="px-panel flex flex-col gap-5 px-[30px] pb-8 pt-7">
              <PanelHead tag="ACHIEVEMENTS" title="업적 · 자격증과 어학" color="text-cyan" />
              <ul className="grid grid-cols-2 gap-4 p-1 md:grid-cols-4">
                {profile.achievements.map((a) => (
                  <li key={a.title} className="px-cell flex flex-col items-center gap-2.5 bg-paper px-3.5 pb-[22px] pt-5 text-center text-panel">
                    <Pixel src={`/pixel/icons/${a.medal}.svg`} width={66} height={78} />
                    <span className="font-title text-xl leading-tight text-ink [word-break:keep-all]">{a.title}</span>
                    <span className="text-sm text-violet">{a.category}</span>
                    <span className="px-chip bg-ink px-1.5 font-pixel text-xs text-cyan">UNLOCKED</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
