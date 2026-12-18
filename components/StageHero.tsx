import Pixel from './Pixel';
import QuestBadge from './QuestBadge';
import type { Project, Theme } from '@/data/projects';

/** 테마별 하늘 색 띠 */
const SKY: Record<Theme, string[]> = {
  bal: ['#7cc6f2', '#8dcff5', '#9ed8f7', '#b0e0f9', '#c4e9fb'],
  feelm: ['#1f1a40', '#262050', '#2d2660', '#352d6e', '#3e357c'],
  snow: ['#9fc4ea', '#afcfee', '#bfdaf2', '#cfe4f6', '#dfeefa'],
};

export default function StageHero({ project }: { project: Project }) {
  const t = project.theme;
  const info = project.detail?.info ?? [];
  const chips = [info.find((i) => i.label === '유형')?.value, info.find((i) => i.label === '역할')?.value].filter(Boolean) as string[];

  return (
    <section className="relative min-h-[360px] overflow-hidden">
      <div aria-hidden className="absolute inset-0 flex flex-col">
        {SKY[t].map((c) => (
          <div key={c} className="flex-1" style={{ background: c }} />
        ))}
      </div>
      <div aria-hidden className="pixel-strip absolute inset-x-0 top-6 h-[160px]" style={{ backgroundImage: `url(/pixel/hero-${t}-clouds.svg)` }} />
      <div aria-hidden className="pixel-strip absolute inset-x-0 bottom-[60px] h-[160px]" style={{ backgroundImage: `url(/pixel/hero-${t}-hills.svg)` }} />
      <div aria-hidden className="pixel-strip absolute inset-x-0 bottom-0 h-[120px]" style={{ backgroundImage: `url(/pixel/hero-${t}-ground.svg)` }} />
      <div aria-hidden className="absolute bottom-[60px] right-[8%] hidden items-end gap-2 md:flex">
        <Pixel src="/pixel/char.svg" width={56} height={72} />
        <Pixel src="/pixel/cat.svg" width={56} height={44} />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 pb-14 pt-12 md:px-20">
        <div className="px-panel flex max-w-[660px] flex-col gap-3.5 px-6 pb-8 pt-7 md:px-[34px]">
          <div className="flex flex-wrap items-center gap-3">
            <QuestBadge kind={project.kind} />
            <span className="font-pixel text-base tracking-wide text-muted">STAGE {project.no}</span>
            <span className="font-title text-lg text-muted">{project.themeName}</span>
          </div>
          <h1 className="font-title text-5xl leading-none text-cream [text-shadow:4px_4px_0_#1b1530] md:text-[72px]">{project.name}</h1>
          {project.tagline && <p className="font-title text-2xl leading-snug text-gold [word-break:keep-all]">{project.tagline}</p>}
          <p className="text-[17px] leading-relaxed md:text-[19px]">{project.summary}</p>
          <div className="flex flex-wrap gap-x-3 gap-y-2.5 p-0.5">
            {chips.map((c) => (
              <span key={c} className="px-chip bg-ink px-2.5 py-1 font-title text-base">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
