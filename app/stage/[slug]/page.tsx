import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import StageHero from '@/components/StageHero';
import Pixel from '@/components/Pixel';
import Fill from '@/components/Fill';
import { getProject, projects, isPlaceholder } from '@/data/projects';

type Props = { params: Promise<{ slug: string }> };

// 준비된 스테이지만 정적 페이지로 미리 만든다
export function generateStaticParams() {
  return projects.filter((p) => p.ready).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p ? `${p.name} · MINJOO QUEST` : 'MINJOO QUEST' };
}

/** 밝은 종이 패널 + 픽셀 라벨 제목 */
function Section({ tag, title, children }: { tag: string; title: string; children: React.ReactNode }) {
  return (
    <section className="px-paper flex flex-col gap-5 px-6 pb-9 pt-7 md:px-[34px]">
      <div className="flex flex-wrap items-center gap-3">
        <span className="bg-panel px-2.5 py-1 font-pixel text-sm tracking-wide text-gold">{tag}</span>
        <h2 className="font-title text-[28px] text-ink md:text-3xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

const LABELS = [
  { key: 'problem', label: '문제', cls: 'bg-[#ffe0da] text-[#8a1f12]' },
  { key: 'cause', label: '원인', cls: 'bg-[#efe3ff] text-[#3b2a78]' },
  { key: 'solution', label: '해결', cls: 'bg-[#dcf3e2] text-[#1d5a33]' },
  { key: 'result', label: '결과', cls: 'bg-[#fff0c2] text-[#6b4a00]' },
] as const;

export default async function StagePage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || !project.ready || !project.detail) notFound();
  const d = project.detail;

  return (
    <>
      <TopBar back />
      <StageHero project={project} />

      <div className="mx-auto grid max-w-[1440px] items-start gap-10 px-4 pt-12 md:px-20 lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* 왼쪽: 본문 */}
        <div className="flex flex-col gap-9">
          <Section tag="STORY" title="프로젝트 소개">
            {d.story.map((s) => (
              <p key={s} className="text-[17px] leading-[1.75]">
                <Fill text={s} />
              </p>
            ))}
          </Section>

          <Section tag="SKILLS UNLOCKED" title="주요 기능">
            <div className="grid gap-[22px] p-1 sm:grid-cols-2">
              {d.features.map((f) => (
                <div key={f.title + f.desc} className="px-cell flex flex-col gap-2.5 bg-white px-5 pb-[22px] pt-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center bg-[#f1e7cf]">
                      <Pixel src={`/pixel/icons/${f.icon}.svg`} />
                    </span>
                    <h3 className="font-title text-[22px] text-ink">
                      <Fill text={f.title} />
                    </h3>
                  </div>
                  <p className="text-base leading-relaxed">
                    <Fill text={f.desc} />
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section tag="BOSS BATTLE LOG" title="문제 해결 경험">
            <div className="flex flex-col gap-6 p-1">
              {d.bosses.map((b, i) => (
                <article key={i} className="px-cell grid grid-cols-[72px_minmax(0,1fr)] gap-x-[18px] gap-y-3 bg-white px-6 pb-6 pt-[22px]">
                  <span className="self-center bg-ink py-0.5 text-center font-pixel text-sm text-[#ff9fa0]">BOSS {String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-title text-[22px] text-ink">
                    <Fill text={b.title} />
                  </h3>
                  {LABELS.map((l) => (
                    <div key={l.key} className="contents">
                      <span className={`self-start py-0.5 text-center font-title text-[17px] ${l.cls}`}>{l.label}</span>
                      <p className="text-base leading-relaxed">
                        <Fill text={b[l.key]} />
                      </p>
                    </div>
                  ))}
                </article>
              ))}
            </div>
          </Section>

          <Section tag="REWARD" title="결과 · 배운 점">
            <ul className="flex flex-col gap-3">
              {d.rewards.map((r) => (
                <li key={r.label} className="grid gap-1 text-[17px] leading-relaxed sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-3">
                  <span className="font-title text-[19px] text-line">▸ {r.label}</span>
                  <span>
                    <Fill text={r.value} />
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {/* 오른쪽: 스테이지 정보 · 기술 스택 · 링크 */}
        <aside className="flex flex-col gap-8">
          <section className="px-panel flex flex-col gap-4 px-[30px] pb-[30px] pt-7">
            <h2 className="font-pixel text-base tracking-wide text-gold">STAGE INFO</h2>
            <dl className="flex flex-col gap-3">
              {d.info.map((i) => (
                <div key={i.label} className="grid grid-cols-[72px_minmax(0,1fr)] items-baseline gap-3">
                  <dt className="font-title text-[17px] text-[#c9bfe0]">{i.label}</dt>
                  <dd className="text-base leading-normal">
                    <Fill text={i.value} dark />
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <Section tag="EQUIPPED" title="기술 스택">
            {d.stack.map((g) => (
              <div key={g.group} className="flex flex-col gap-2.5">
                <span className="font-pixel text-sm tracking-wide text-line">{g.group}</span>
                <div className="flex flex-wrap gap-x-3 gap-y-2.5 p-0.5">
                  {g.items.map((it) => (
                    <span key={it} className={`px-chip px-2.5 py-1 text-sm font-medium ${isPlaceholder(it) ? 'bg-memo' : 'bg-lilac'}`}>
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Section>

          <section className="px-panel flex flex-col gap-4 px-[30px] pb-[30px] pt-7">
            <h2 className="font-pixel text-base tracking-wide text-gold">LINKS</h2>
            {d.links.github && (
              <a href={d.links.github} target="_blank" rel="noreferrer" className="px-btn flex min-h-[52px] items-center justify-between px-[18px] py-3.5 font-title text-[21px] no-underline">
                GitHub 저장소 <span aria-hidden>↗</span>
              </a>
            )}
            {d.links.demo ? (
              <a href={d.links.demo} target="_blank" rel="noreferrer" className="px-btn-dark flex min-h-[52px] items-center justify-between px-[18px] py-3.5 font-title text-xl no-underline">
                배포 사이트 <span aria-hidden>↗</span>
              </a>
            ) : (
              <span className="px-btn-dark flex min-h-[52px] cursor-default items-center justify-between px-[18px] py-3.5 font-title text-xl">
                배포 사이트 <span className="text-[15px] text-muted">[배포 URL 입력]</span>
              </span>
            )}
          </section>
        </aside>
      </div>

      {/* 스크린샷 */}
      <div className="mx-auto max-w-[1440px] px-4 pt-10 md:px-20">
        <Section tag="SCREENSHOTS" title="스크린샷">
          <div className="grid gap-6 p-1 md:grid-cols-3">
            {d.screenshots.map((s) => (
              <figure key={s.label} className="flex flex-col gap-2.5">
                {s.src ? (
                  <Pixel src={s.src} alt={s.caption} className="px-cell aspect-[16/10] w-full bg-lilac object-contain [image-rendering:auto]" />
                ) : (
                  <div className="px-cell flex aspect-[16/10] w-full items-center justify-center bg-lilac text-base text-line">{s.label}</div>
                )}
                <figcaption className="text-[15px] text-line">
                  <Fill text={s.caption} />
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      </div>

      <div className="flex justify-center px-4 pb-16 pt-10">
        <Link href="/map" className="px-btn inline-flex items-center gap-3 px-[30px] pb-[18px] pt-3.5 font-title text-2xl no-underline">
          ◀ 월드맵으로 돌아가기
        </Link>
      </div>
    </>
  );
}
