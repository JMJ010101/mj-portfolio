import { isPlaceholder } from '@/data/projects';

/** '[ ... ]' 처럼 아직 채우지 않은 문구는 노란 형광펜으로 표시한다 */
export default function Fill({ text, dark = false }: { text: string; dark?: boolean }) {
  if (!isPlaceholder(text)) return <>{text}</>;
  return <span className={dark ? 'bg-violet px-1.5' : 'bg-memo px-1.5'}>{text}</span>;
}
