/**
 * 프로젝트(맵) 데이터.
 * '[' 로 시작해 ']' 로 끝나는 문자열은 아직 채우지 않은 자리로, 화면에서 노란 형광펜으로 표시된다.
 */
export type QuestKind = 'main' | 'side';
export type Theme = 'bal' | 'feelm' | 'snow';
export type FeatureIcon = 'paw' | 'pin' | 'ai' | 'db' | 'heart' | 'film';

export interface MapPlacement {
  /** 월드맵 무대(1440×828) 기준 섬 위치·크기(px) */
  x: number;
  y: number;
  w: number;
  h: number;
  /** 말풍선 위치·너비 */
  tipX: number;
  tipY: number;
  tipW: number;
}

export interface ProjectDetail {
  story: string[];
  info: { label: string; value: string }[];
  stack: { group: string; items: string[] }[];
  features: { icon: FeatureIcon; title: string; desc: string }[];
  bosses: { title: string; problem: string; cause: string; solution: string; result: string }[];
  rewards: { label: string; value: string }[];
  links: { github?: string; demo?: string };
  screenshots: { label: string; caption: string; src?: string }[];
}

export interface Project {
  slug: string;
  no: string;
  kind: QuestKind;
  /** false면 '준비 중' 스테이지 (입장 버튼 대신 안내 문구) */
  ready: boolean;
  name: string;
  theme: Theme;
  themeName: string;
  tagline?: string;
  summary: string;
  tags: string[];
  map: MapPlacement;
  detail?: ProjectDetail;
}

const TBD_BOSS = {
  title: '[해결한 문제를 한 줄로]',
  problem: '[어떤 상황에서 어떤 문제가 생겼는지]',
  cause: '[원인을 어떻게 찾았는지]',
  solution: '[시도한 방법과 최종 해결 방법]',
  result: '[개선된 점 · 수치가 있으면 함께]',
};

export const projects: Project[] = [
  {
    slug: 'baljaguk',
    no: '01',
    kind: 'main',
    ready: true,
    name: '발자국',
    theme: 'bal',
    themeName: '산책로 들판 마을',
    tagline: '우리 아이와 함께 갈 수 있는 곳만, 한눈에.',
    summary: '반려동물과 함께 갈 수 있는 여행지를 찾는 동반 여행 플랫폼 · 1인 개인 프로젝트',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'OpenAI API', '카카오맵 API', '한국관광공사 Open API'],
    map: { x: 110, y: 258, w: 440, h: 280, tipX: 560, tipY: 258, tipW: 350 },
    detail: {
      story: [
        '반려동물과 함께 여행을 떠나려는 사람이 동반 가능한 시설을 찾고 지도에서 위치를 확인할 수 있도록 만든 반려동물 동반 여행 플랫폼입니다. 한국관광공사 Open API의 동반 가능 시설 데이터를 활용했고, 기획부터 개발까지 혼자 진행한 1인 프로젝트입니다.',
        '[기획 배경 · 해결하고 싶었던 불편함을 한두 문장으로]',
      ],
      info: [
        { label: '유형', value: '1인 개인 프로젝트' },
        { label: '기간', value: '26.10.28 - 26.11.02' },
        { label: '역할', value: '기획 · 설계 · 개발 · 배포' },
        { label: '인원', value: '1명' },
      ],
      stack: [
        { group: 'FRONTEND', items: ['Next.js', 'TypeScript'] },
        { group: 'DATABASE', items: ['Supabase'] },
        { group: 'AI', items: ['OpenAI API'] },
        { group: 'OPEN API', items: ['카카오맵 API', '한국관광공사 Open API'] },
      ],
      features: [
        { icon: 'paw', title: '동반 가능 시설 탐색', desc: '한국관광공사 Open API로 반려동물 동반 가능 시설 정보를 불러와 보여줍니다.' },
        { icon: 'pin', title: '지도에서 위치 확인', desc: '카카오맵 API로 시설 위치를 지도 위에 표시합니다.' },
        { icon: 'ai', title: 'AI 기능', desc: '[OpenAI API를 활용한 AI 기능 이름 · 설명]' },
        { icon: 'db', title: '데이터 관리', desc: '[Supabase로 저장·관리하는 데이터]' },
      ],
      bosses: [TBD_BOSS, TBD_BOSS],
      rewards: [
        { label: '결과', value: '[배포 결과 · 사용자 반응 · 성과 수치]' },
        { label: '배운 점', value: '[기술적으로 배운 점]' },
        { label: 'AI 협업', value: 'Claude Code와 함께 설계 원칙을 정하고, 바이브코딩 방식으로 개발했습니다.' },
        { label: '다음 목표', value: '[다음에 개선하고 싶은 점]' },
      ],
      links: { github: 'https://github.com/JMJ010101/baljaguk', demo: 'https://baljaguk-dusky.vercel.app' },
      screenshots: [
        { label: '메인 화면', caption: '메인 화면' },
        { label: '지도 · 시설 목록', caption: '지도에서 동반 가능 시설 보기' },
        { label: 'AI 기능 화면', caption: '[AI 기능 화면 설명]' },
      ],
    },
  },
  {
    slug: 'feelm',
    no: '02',
    kind: 'main',
    ready: true,
    name: 'feelm',
    theme: 'feelm',
    themeName: '한밤의 스트리밍 골목',
    tagline: '한 줄 쓰면, 내 OTT에 있는 영화 딱 한 편.',
    summary:
      '지금 기분을 한 줄로 쓰면 그 마음을 읽고, 내가 쓰는 OTT에서 지금 볼 수 있는 영화 한 편을 골라 주는 감정 큐레이션 웹 · 팀 프로젝트(프론트엔드)',
    tags: ['Next.js', 'TypeScript', 'AI 추천'],
    map: { x: 890, y: 258, w: 440, h: 280, tipX: 536, tipY: 250, tipW: 350 },
    detail: {
      story: [
        '지금 기분을 한 줄로 쓰면 그 마음을 읽고, 내가 쓰는 OTT에서 지금 볼 수 있는 영화 한 편을 골라 주는 감정 큐레이션 웹입니다. 팀 프로젝트에서 프론트엔드를 맡았습니다.',
        '[기획 배경 · 해결하고 싶었던 불편함을 한두 문장으로]',
      ],
      info: [
        { label: '유형', value: '팀 프로젝트' },
        { label: '기간', value: '26.11.24 - 26.11.30' },
        { label: '역할', value: '프론트엔드 (Next.js · TypeScript)' },
        { label: '인원', value: '5명 (PO / 디자인 / 마케팅 / 개발 2)' },
      ],
      stack: [
        { group: 'FRONTEND', items: ['Next.js', 'TypeScript'] },
        { group: 'AI', items: ['AI 추천', '[사용한 AI 모델 · API]'] },
      ],
      features: [
        { icon: 'heart', title: '한 줄 감정 입력', desc: '지금 기분을 한 줄로 적으면 그 마음을 읽어 냅니다.' },
        { icon: 'film', title: '내 OTT 속 영화 한 편', desc: '내가 쓰는 OTT에서 지금 볼 수 있는 영화 한 편을 골라 줍니다.' },
        { icon: 'ai', title: '[기능 3]', desc: '[기능 설명]' },
        { icon: 'db', title: '[기능 4]', desc: '[기능 설명]' },
      ],
      bosses: [TBD_BOSS, TBD_BOSS],
      rewards: [
        { label: '결과', value: '[결과 · 사용자 반응 · 성과 수치]' },
        { label: '배운 점', value: '[협업 · 기술적으로 배운 점]' },
        { label: '다음 목표', value: '[다음에 개선하고 싶은 점]' },
      ],
      links: { github: 'https://github.com/think2output/feelm', demo: 'https://feelm-movie.vercel.app' },
      screenshots: [
        { label: '감정 입력 화면', caption: '한 줄 감정 입력' },
        { label: '추천 결과 화면', caption: '추천된 영화 한 편' },
        { label: '[화면 3]', caption: '[화면 설명]' },
      ],
    },
  },
  {
    slug: 'snow-village',
    no: '03',
    kind: 'side',
    ready: false,
    name: '[준비중…]',
    theme: 'snow',
    themeName: '눈 덮인 마을',
    summary: '[프로젝트 한 줄 소개]',
    tags: ['[기술 스택]'],
    map: { x: 580, y: 48, w: 280, h: 192, tipX: 226, tipY: 38, tipW: 330 },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const isPlaceholder = (text: string) => /^\[.*\]$/.test(text.trim());
