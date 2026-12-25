// AI 시대, 디자이너의 일 케이스 스터디 원고 v2. 출처: projects.js 카드, 특강 웹사이트(26-1-dah-special-lecture.vercel.app) 실제 화면.
// 원본은 배포 사이트 하나다. 사이트는 #181818 바탕에 왼쪽 정렬, 구획마다 분홍 영문 머리말(AI TIMELINE, METHOD, WORK 등)을 단다.
// 그래서 layout 'left', 바탕 #181818, kicker는 사이트 머리말 글자를 그대로 쓴다. 사이트의 개인 이력 구획은 쓰지 않는다.
// theme 출처: 사이트 계산 스타일(body #181818, 글자 #FFFFFF, 머리말 #E27DA6, 제목 Pretendard 700 자간 -0.01em), 사이트 아이콘 logo-ho.svg(2026. 12. 11. 확인).
// 영상 v/*: 배포 사이트를 1440x900 데스크톱으로 직접 스크롤하며 녹화(2026. 12. 11.).
const i = (n, w, h, alt) => ({ src: `/case/dah-special-lecture/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/dah-special-lecture/v/${n}.webp`, video: `/case/dah-special-lecture/v/${n}.mp4`, w: 1440, h: 900, alt })
const D = [2400, 1500]
const links = [{ label: '특강 웹사이트', url: 'https://26-1-dah-special-lecture.vercel.app/' }]

export default {
  id: 'dah-special-lecture',
  brand: '#E27DA6',
  theme: {
    page: '#181818', ink: '#FFFFFF', accent: '#E27DA6',
    alt: '#FFFFFF', altInk: '#181818', altAccent: '#181818',
    deep: '#111111', deepInk: '#FFFFFF', deepAccent: '#E27DA6',
    band: '#E27DA6', bandInk: '#181818',
    font: { title: "'Pretendard', sans-serif", titleWeight: 700, titleTrack: '-0.01em', body: "'Pretendard', sans-serif", css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css'] },
    motion: { text: 'slide', media: 'fade', stagger: 90, parallax: 0.06, dur: 800 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dah-special-lecture/icons/logo-ho.svg',
      title: 'AI Age Designer',
      sub: "AI 시대 디자이너의 역할과 바이브코딩 워크플로우를 디인예입문 수업에서 직접 특강으로 전달",
      screen: i('sec-02', ...D, ''),
    },
    {
      type: 'lead',
      lead: "AI 시대 디자이너의 생존 전략, Claude Code와 Antigravity 기반 바이브코딩 워크플로우를 직접 설계하고 디지털인문예술입문 교과목 수강생들에게 특강으로 진행했다. 특강 자료 자체도 바이브코딩으로 제작하고 배포했다.",
      dl: [
        ['기간', '2026'],
        ['형태', '교과목 특강, 개인 작업'],
        ['내 역할', '특강 구성과 웹사이트 디자인, 제작 전체'],
      ],
      links,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      kicker: 'Mobile',
      title: '모바일 화면',
      media: { phone: i('m-home', 780, 1688, '') },
    },
    {
      type: 'split',
      title: 'AI Timeline',
      media: { screen: v('sl-flow', '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Method',
      media: { screen: i('c-workflow', 1310, 600, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      title: 'Work',
      images: [v('sl-work', '2026-1학기 작업 진열대, 사이트 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      title: 'Survival Kit',
      images: [i('sec-09', ...D, 'AI 시대 생존법'), i('sec-11', ...D, '맺음 문장')],
      cols: 2,
    },
    {
      type: 'band',
      tone: 'dark',
      title: 'Future Of Designers',
      screens: [i('c-abilities', 1240, 720, '')],
    },
    {
      type: 'credits',
      title: 'AI 시대, 디자이너의 일',
      dl: [['기간', '2026'], ['작업', '1인']],
      links,
    },
  ],
}
