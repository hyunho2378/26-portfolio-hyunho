// AI 시대, 디자이너의 일 케이스 스터디 원고 v1. 출처: projects.js 카드, 특강 웹사이트(26-1-dah-special-lecture.vercel.app) 실제 화면 캡처(2026. 12. 10.).
// 웹 작업이라 실제 화면과 자동 재생으로 흐름을 보여 준다. 사이트의 개인 이력 구획은 쓰지 않는다.
// theme 출처: 특강 사이트 번들의 색 상수(ink #181818, paper #FFFFFF, accent #E27DA6)와 제목 서체 Pretendard 700, 사이트 아이콘 logo-ho.svg(2026. 12. 10. 확인).
const i = (n, w, h, alt) => ({ src: `/case/dah-special-lecture/${n}.webp`, w, h, alt })
const D = [2400, 1500]
const links = [{ label: '특강 웹사이트', url: 'https://26-1-dah-special-lecture.vercel.app/' }]

export default {
  id: 'dah-special-lecture',
  brand: '#E27DA6',
  theme: {
    page: '#181818', ink: '#FFFFFF', accent: '#E27DA6',
    alt: '#FFFFFF', altInk: '#181818', altAccent: '#181818',
    deep: '#181818', deepInk: '#FFFFFF', deepAccent: '#E27DA6',
    band: '#E27DA6', bandInk: '#181818',
    font: { title: "'Pretendard', sans-serif", titleWeight: 700, titleTrack: '-0.02em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css'] },
    motion: { text: 'slide', media: 'fade', stagger: 90, parallax: 0.08, dur: 800 },
    device: 'flat',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dah-special-lecture/icons/logo-ho.svg',
      title: 'AI Age Designer',
      sub: 'AI 시대, 디자이너의 일을 다룬 수업 특강과 웹사이트',
      screen: i('sec-02', ...D, ''),
    },
    {
      type: 'lead',
      lead: 'AI 시대에 디자이너가 맡을 일과 AI로 작업하는 순서를 디지털인문예술입문 수강생에게 특강으로 전했습니다.',
      body: ['특강 자료는 발표 파일 대신 한 구획씩 내려 보는 웹사이트로 직접 만들어 공개했습니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '교과목 특강, 개인 작업'],
        ['내 역할', '특강 구성과 웹사이트 디자인, 제작 전체'],
      ],
      links,
    },
    {
      type: 'demo',
      title: '특강은 위기에서 시작해 디자이너의 능력으로 끝납니다',
      body: ['웹사이트 구획마다 특강 장면을 담았고, 수강생은 같은 주소를 열어 다시 볼 수 있습니다.'],
      frames: [
        i('sec-00', ...D, '첫 화면'),
        i('sec-02', ...D, '디자인 업계의 위기'),
        i('sec-04', ...D, '기획력의 시대'),
        i('sec-09', ...D, 'AI 시대 생존법'),
        i('sec-11', ...D, '맺음 문장'),
      ],
      kind: 'screen',
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'AI 다섯 해를 연표 한 줄로 짚었습니다',
      body: ['2022년 대화형 AI에서 2026년 여러 AI가 함께 일하고 검증하는 단계까지 연도별로 짚었습니다.'],
      media: { screen: i('sec-03', ...D, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'AI에게 일을 맡기기 전에 규칙 문서부터 씁니다',
      body: ['금지 규칙과 필수 조항을 문서로 먼저 정하고 요청 문장을 한 번 다듬은 뒤, AI가 규칙 문서를 읽고 일하게 합니다.'],
      media: { screen: i('c-workflow', 1310, 600, '') },
    },
    {
      type: 'gallery',
      full: true,
      title: '한 학기 동안 만든 작업을 사례로 보여 줬습니다',
      body: ['강릉페이 앱과 AXIOM, 전시회 웹사이트처럼 2026년 1학기에 만든 작업을 특강 화면에 모았습니다.'],
      images: [i('sec-07', ...D, '2026-1학기 작업')],
      cols: 1,
    },
    {
      type: 'band',
      tone: 'dark',
      title: '디자이너가 쥐어야 할 능력으로 끝맺었습니다',
      body: ['무엇을 만들지 정의하는 능력과 일관된 사용자 경험을 만드는 능력, 여러 AI를 지휘하는 능력입니다.'],
      screens: [i('c-abilities', 1240, 720, '')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '휴대폰에서도 같은 순서로 내려 봅니다',
      body: ['좁은 화면에서는 사진과 제목이 위아래로 쌓이고 구획 순서는 그대로 이어집니다.'],
      media: { phone: i('m-home', 780, 1688, '') },
    },
    {
      type: 'credits',
      title: 'AI 시대, 디자이너의 일',
      body: ['디지털인문예술입문 교과목 특강'],
      dl: [['기간', '2026'], ['작업', '1인']],
      links,
    },
  ],
}
