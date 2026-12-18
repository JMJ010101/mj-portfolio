import type { Metadata } from 'next';
import { Do_Hyeon, Noto_Sans_KR, Pixelify_Sans } from 'next/font/google';
import StoreHydrator from '@/components/StoreHydrator';
import './globals.css';

// 한글 폰트는 subset이 커서 preload를 끄고 필요할 때 받아오게 한다
const noto = Noto_Sans_KR({ weight: ['400', '500', '700'], preload: false, display: 'swap', variable: '--font-noto' });
const doHyeon = Do_Hyeon({ weight: '400', preload: false, display: 'swap', variable: '--font-dohyeon' });
const pixelify = Pixelify_Sans({ weight: ['400', '600', '700'], subsets: ['latin'], display: 'swap', variable: '--font-pixelify' });

export const metadata: Metadata = {
  title: 'MINJOO QUEST · 정민주 포트폴리오',
  description: '프론트엔드 개발자(+AI) 정민주의 픽셀 게임 포트폴리오',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-mode="game" className={`${noto.variable} ${doHyeon.variable} ${pixelify.variable}`}>
      <body className="min-h-dvh">
        <StoreHydrator />
        {children}
      </body>
    </html>
  );
}
