export const profile = {
  name: '정민주',
  nameEn: 'JEONG MINJOO',
  role: 'FRONTEND DEVELOPER (+AI)',
  roleKo: '프론트엔드 개발자 (+AI)',
  // 초안 문구 — 원하는 문장으로 바꿔 주세요
  intro: 'Next.js와 TypeScript로 화면을 만들고, AI로 아이디어를 기능으로 바꾸는 프론트엔드 개발자',
  github: 'https://github.com/JMJ010101',
  mainSkills: ['TypeScript', 'JavaScript', 'React', 'Next.js'],

  stats: [
    { abbr: 'TS', bg: '#3d6fd6', fg: '#ffffff', name: 'TypeScript', used: '로지알 실무 · 발자국 · feelm' },
    { abbr: 'JS', bg: '#ffd84a', fg: '#1b1530', name: 'JavaScript', used: '주력 언어' },
    { abbr: 'Re', bg: '#6fe3ff', fg: '#1b1530', name: 'React', used: '로지알 · 발자국 · feelm (Next.js 기반)' },
    { abbr: 'Nx', bg: '#1b1530', fg: '#ffffff', name: 'Next.js', used: '로지알 실무 · 발자국 · feelm' },
  ],
  equipment: [
    { icon: 'branch', name: 'GitHub', category: '버전 관리' },
    { icon: 'code', name: 'VS Code', category: '에디터' },
    { icon: 'spark', name: 'Claude Code', category: 'AI 코딩' },
    { icon: 'rocket', name: 'Vercel', category: '배포' },
    { icon: 'db', name: 'Supabase', category: 'DB' },
    { icon: 'bubble', name: 'OpenAI API', category: 'AI 연동' },
  ],
  achievements: [
    { medal: 'medal-gold', title: '정보처리산업기사', category: '국가기술자격' },
    { medal: 'medal-silver', title: '컴퓨터활용능력 1급', category: '국가기술자격' },
    { medal: 'medal-teal', title: 'TOEIC 790', category: '어학 · 영어' },
    { medal: 'medal-pink', title: 'JLPT N2', category: '어학 · 일본어' },
  ],
  career: [
    {
      company: '로지알',
      role: '프론트엔드 개발자',
      period: '2023.10 – 2024.06',
      desc: '쥬얼리 오픈마켓 웹사이트의 화면 전체를 Next.js + TypeScript로 개발',
    },
  ],
  education: [
    { title: '원티드 AI 네이티브 커리어 캠프 2기', status: '수강 중', period: '2026.10 – 2027.01' },
    { title: '클라우드기반 AI&빅데이터 서비스 풀스택 개발자 과정', status: '수료', period: '' },
  ],
} as const;
