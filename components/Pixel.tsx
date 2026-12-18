/* eslint-disable @next/next/no-img-element */
// 픽셀 SVG는 벡터라서 next/image 최적화가 필요 없다 → 가벼운 <img>로 그린다
type Props = { src: string; width?: number; height?: number; className?: string; alt?: string; style?: React.CSSProperties };

export default function Pixel({ src, width, height, className, alt = '', style }: Props) {
  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      className={className}
      style={style}
    />
  );
}
