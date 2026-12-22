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
  links: { github?: string; demo?: string };}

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
        '반려동물과 여행을 하려면 장소마다 동반 조건과 운영시간을 따로 찾아보고 동선까지 직접 짜야 합니다. 이 과정의 번거로움을 줄이고자, 지역과 장소 유형만 고르면 반려동물과 동반 가능한 하루 코스가 나오는 서비스를 기획했습니다.',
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
        { icon: 'ai', title: 'AI 기능', desc: '지역·장소 유형·분위기를 고르면 AI가 실제 장소 후보 중에서 3~5곳을 골라 방문 순서를 정합니다. AI에게는 장소 ID만 받고, zod로 검증해 후보에 없는 장소가 섞이지 않게 했습니다.' },
        { icon: 'db', title: '데이터 관리', desc: '생성된 코스, 장소 상세 캐시(24시간), 호출 한도 기록을 저장합니다. 코스는 링크로 공유할 수 있고, IP는 원본 대신 해시값으로만 저장합니다.' },
      ],
      bosses: [
        {
          title: '위치기반 API가 놓치는 장소를 직접 거리 계산으로 해결',
          problem: '코스 후보를 모으려고 관광공사 위치기반 조회를 써 보니, 지역 목록에 있는 장소가 절반도 나오지 않았습니다.',
          cause: '같은 장소가 두 API에서 모두 나오는지 비교했습니다. 서울 관광지는 10곳 중 5곳, 경북은 10곳 중 1곳만 조회돼 위치기반 조회 결과에 누락이 많다는 것을 확인했습니다.',
          solution: '지역 목록을 유형별로 최대 500건 받은 뒤, 코드로 기준 장소와의 거리를 계산해 가까운 순으로 골랐습니다. 반경은 20km에서 시작해 50km까지 넓힙니다.',
          result: '위치기반 조회에서 빠지던 장소도 후보에 넣을 수 있게 됐습니다. 후보가 3곳 미만이면 억지로 만들지 않고 조건 변경을 안내합니다.'
        },
        {
          title: '화면에 보이는 값과 제출되는 값이 다른 폼 버그 수정',
          problem: '코스 만들기 폼에서 시·군·구가 "전체"로 보이는데, 실제로는 다른 지역 코드가 제출될 수 있었습니다.',
          cause: '시·군·구 목록에 없는 값이 상태(state)에 남아 있으면, 선택창은 "전체"로 표시하지만 제출할 때는 남은 값을 그대로 썼습니다.',
          solution: '불러온 목록에 실제로 있는 값만 화면에 표시하고 제출하도록 기준을 하나로 맞췄습니다. 미리 채운 값이 있으면 목록을 받는 동안 제출 버튼도 막았습니다.',
          result: '화면에 보이는 조건과 제출되는 조건이 일치하게 됐습니다. "다시 만들기"로 지역과 유형을 미리 채우는 기능에도 같은 기준을 적용했습니다.'
        }
      ],
      rewards: [
        { label: '결과', value: 'Vercel로 배포했고, 조건 선택부터 코스 생성, 지도 확인, 링크 공유까지 이어지는 흐름을 완성했습니다. 주요 화면은 360·768·1280px에서 직접 확인했습니다.' },
        { label: '배운 점', value: 'AI 응답을 그대로 믿지 않고, 꼭 지켜야 할 조건은 코드가, 취향에 맞는 선택은 AI가 맡도록 나누는 법을 배웠습니다. 외부 API는 문서만 보지 않고 실제 응답을 확인해야 한다는 것도 배웠습니다.' },
        { label: 'AI 협업', value: 'Claude Code와 함께 설계 원칙을 정하고, 바이브코딩 방식으로 개발했습니다.' },
        { label: '다음 목표', value: '컴포넌트 테스트를 추가하고, 장소 상세 화면에도 지도를 넣고 싶습니다. 시간 초과 후 다시 시도할 때 코스가 중복 생성될 수 있는 문제도 개선할 계획입니다.' },
      ],
      links: { github: 'https://github.com/JMJ010101/baljaguk', demo: 'https://baljaguk-dusky.vercel.app' },    },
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
        '볼 영화를 고르다 시간만 쓰고 결국 못 보는 불편함에서 출발했습니다. 자체 설문 37명 중 17명(46%)이 "추천받고 또 골라야 했다"고 답해, 목록 대신 딱 한 편만 추천하기로 했습니다.',
      ],
      info: [
        { label: '유형', value: '팀 프로젝트' },
        { label: '기간', value: '26.11.24 - 26.11.30' },
        { label: '역할', value: '프론트엔드 (Next.js · TypeScript)' },
        { label: '인원', value: '5명 (PO / 디자인 / 마케팅 / 개발 2)' },
      ],
      stack: [
        { group: 'FRONTEND', items: ['Next.js', 'TypeScript'] },
        { group: 'AI', items: ['AI 추천', 'OpenAI API / gpt-6-luna'] },
      ],
      features: [
        { icon: 'heart', title: '한 줄 감정 입력', desc: '지금 기분을 한 줄로 적으면 그 마음을 읽어 냅니다.' },
        { icon: 'film', title: '내 OTT 속 영화 한 편', desc: '내가 쓰는 OTT에서 지금 볼 수 있는 영화 한 편을 골라 줍니다.' },
        { icon: 'ai', title: '감정 방향 한 번 고르기', desc: '같은 "슬퍼"라도 실컷 울고 싶은지, 위로받고 싶은지 한 번만 묻고, 고른 방향에 맞춰 영화를 추천합니다.' },
        { icon: 'db', title: '고르는 과정이 보이는 추천', desc: '고민했던 후보와 제외한 이유를 카드 연출로 보여 줍니다. 이유를 읽을 수 있도록 문장 길이에 맞춰 표시 시간을 조절하고, 바로 결과를 보는 버튼도 넣었습니다.' },
      ],
      bosses: [
        {
          title: '뒤로 가기를 누르면 사이트를 벗어나는 문제 해결',
          problem: '추천 결과에서 뒤로 가기를 누르면 이전 단계가 아니라 사이트를 이탈했습니다.',
          cause: 'QA에서 발견된 문제입니다. 입력 → 방향 선택 → 결과가 한 주소 안에서 바뀌는데, 단계가 브라우저 방문 기록에 남지 않았습니다.',
          solution: '주소에 단계를 담는 방법은 사용자가 쓴 문장이 노출될 수 있어 제외했습니다. 대신 History API로 방문 기록에 단계 숫자만 저장하고, 뒤로 가기를 감지해 화면을 되돌렸습니다.',
          result: '결과 → 방향 선택 → 입력 순으로 돌아가고, 앞으로 가기를 눌러도 서버에 다시 요청하지 않습니다. 관련 자동 테스트도 추가했습니다.'
        },
        {
          title: '추천 성공률이 100%를 넘을 수 있던 GA 집계 오류 수정',
          problem: '"다시 추천받기"와 "다시 시도"를 누르면 추천 요청 이벤트가 빠져, 성공 수가 요청 수보다 많아질 수 있었습니다.',
          cause: '서버 연결 순서를 바꾸는 과정에서 두 경로의 이벤트가 누락됐습니다. 이벤트 이름만 대조해서는 보이지 않아, 여섯 가지 경로를 직접 실행하며 요청·성공·오류 수를 비교했습니다.',
          solution: '두 경로에 요청 이벤트를 추가하고, GA로 실제 전송되는 내용을 확인했습니다.',
          result: '요청 한 번에 성공 또는 오류가 하나씩 짝을 이뤄, 추천 성공률을 정확하게 계산할 수 있게 됐습니다.'
        }
      ],
      rewards: [
        { label: '결과', value: '5명이 협업해 서비스를 배포했습니다. 입력부터 결과까지의 화면과 GA 이벤트를 맡았고, Playwright 테스트를 도입해 폰·PC 두 크기에서 통과한 뒤 기능에 맞춰 계속 늘렸습니다.' },
        { label: '배운 점', value: '"값을 넘긴 것"과 "실제로 전송된 것"은 다르다는 것을 배우고, 결과를 직접 확인하는 습관을 들였습니다. 협업에서는 서버와 주고받을 데이터 모양을 먼저 맞추면 기다리지 않고 함께 개발할 수 있다는 것을 배웠습니다.' },
        { label: '다음 목표', value: '실제 사용 지표를 측정해 개선 전후를 비교하고, 보류해 둔 랭킹·테마·찜·내 정보 탭을 완성하고 싶습니다.' },
      ],
      links: { github: 'https://github.com/think2output/feelm', demo: 'https://feelm-movie.vercel.app' },    },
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
