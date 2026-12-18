import type { QuestKind } from '@/data/projects';

export default function QuestBadge({ kind, no, size = 'md' }: { kind: QuestKind; no?: string; size?: 'sm' | 'md' }) {
  const main = kind === 'main';
  return (
    <span
      className={`px-chip inline-block whitespace-nowrap font-pixel text-ink ${main ? 'bg-gold' : 'bg-cyan'} ${
        size === 'sm' ? 'px-2 py-0.5 text-[13px]' : 'px-2.5 py-0.5 text-sm'
      }`}
    >
      {main ? '★ MAIN QUEST' : '◆ SIDE QUEST'}
      {no ? ` ${no}` : ''}
    </span>
  );
}
