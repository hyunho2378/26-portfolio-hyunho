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
      sub: 'AI 시대, 디자이너의 일을 다룬 수업 특강과 웹사이트',
      screen: i('sec-02', ...D, ''),
    },
    {
      type: 'lead',
      lead: 'AI 시대에 디자이너가 맡을 일과 AI로 작업하는 순서를 디지털인문예술입문 수강생에게 특강으로 전했습니다.',
      body: ['특강 자료는 발표 파일 대신 한 구획씩 내려 보는 웹사이트로 직접 만들어 공개했습니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '교과목 특강, 개인 작업'],
        ['내 역할', '특강 구성과 웹사이트 디자인, 제작 전체'],
      ],
      links,
    },
    {
      type: 'split',
      kicker: 'AI TIMELINE',
      title: '내려 보면 연표가 한 해씩 켜집니다',
      body: ['2022년 대화형 AI에서 2026년 여러 AI가 함께 일하는 단계까지 점이 차례로 켜지고, 다음 구획에서 기획력과 차별화 역량으로 넘어갑니다.'],
      media: { screen: v('sl-flow', '') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'METHOD',
      title: 'AI에게 일을 맡기기 전에 규칙 문서부터 씁니다',
      body: ['금지 규칙과 필수 조항을 문서로 먼저 정하고 요청 문장을 한 번 다듬은 뒤, AI가 규칙 문서를 읽고 일하게 합니다.'],
      media: { screen: i('c-workflow', 1310, 600, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'WORK',
      title: '한 학기 작업이 돌아가는 진열대에 놓입니다',
      body: ['AXIOM과 전시회 웹사이트처럼 2026년 1학기에 만든 작업이 화면 가운데에서 차례로 돌아 나옵니다.'],
      images: [v('sl-work', '2026-1학기 작업 진열대, 사이트 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'SURVIVAL KIT',
      title: '생존법과 맺음 문장으로 특강을 닫았습니다',
      body: ['AI 시대 생존법을 도구별로 정리한 구획 뒤에 특강을 마무리하는 문장 한 줄을 크게 놓았습니다.'],
      images: [i('sec-09', ...D, 'AI 시대 생존법'), i('sec-11', ...D, '맺음 문장')],
      cols: 2,
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'FUTURE OF DESIGNERS',
      title: '디자이너가 쥐어야 할 능력으로 끝맺었습니다',
      body: ['무엇을 만들지 정의하는 능력과 일관된 사용자 경험을 만드는 능력, 여러 AI를 지휘하는 능력입니다.'],
      screens: [i('c-abilities', 1240, 720, '')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      kicker: 'Mobile',
      title: '휴대폰에서도 같은 순서로 내려 봅니다',
      body: ['좁은 화면에서는 사진과 제목이 위아래로 쌓이고 구획 순서는 그대로 이어집니다.'],
      media: { phone: i('m-home', 780, 1688, '') },
    },
    {
      type: 'credits',
      title: 'AI 시대, 디자이너의 일',
      body: ['디지털인문예술입문 교과목 특강'],
      dl: [['기간', '2026'], ['작업', '1인']],
      links,
    },
  ],
}
