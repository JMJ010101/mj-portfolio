import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import WorldMap from '@/components/WorldMap';
import MapCardList from '@/components/MapCardList';

export const metadata: Metadata = { title: '월드맵 · MINJOO QUEST' };

export default function MapPage() {
  return (
    <>
      <TopBar />
      {/* 데스크톱 + 게임 모드: 월드맵 / 모바일(768px 미만) 또는 일반 모드: 카드 목록 */}
      <div className="hidden md:block plain:hidden!">
        <WorldMap />
      </div>
      <div className="md:hidden plain:block!">
        <MapCardList />
      </div>
    </>
  );
}
