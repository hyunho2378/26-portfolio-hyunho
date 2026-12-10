// Against the Flow 전시회 웹사이트 케이스 스터디 원고 v1. 출처: projects.js 카드, 웹사이트(26-1-dah-exhibition.vercel.app) 실제 화면 캡처(2026. 12. 10.).
// 작품 상세 화면의 팀명과 팀원 이름, 학번은 캡처할 때 가렸다. 팀 작업이므로 내 역할은 카드 contribution 범위만 쓴다.
// theme 출처: 전시회 사이트 tailwind.config.js와 src/styles/tokens.js(bg-primary #0a0a0a, surface #141414, bg-elevated #1e1e1e, text-primary #f0f0f0, accent #F5C518),
// 제목 서체 Barlow Condensed(index.html 구글 폰트, display 토큰, 대문자), 로고 public/logo-color.svg(노란 LUCID 휘장).
const i = (n, w, h, alt) => ({ src: `/case/dah-exhibition/${n}.webp`, w, h, alt })
const D = [2400, 1500]
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://26-1-dah-exhibition.vercel.app/' }]

export default {
  id: 'dah-exhibition',
  brand: '#C99A35',
  theme: {
    page: '#0A0A0A', ink: '#F0F0F0', accent: '#F5C518',
    alt: '#F5C518', altInk: '#0A0A0A', altAccent: '#0A0A0A',
    deep: '#1E1E1E', deepInk: '#F0F0F0', deepAccent: '#F5C518',
    band: '#F5C518', bandInk: '#0A0A0A',
    font: { title: "'Barlow Condensed', 'SUIT Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.01em', titleCase: 'uppercase', css: ['https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap', 'https://cdn.jsdelivr.net/gh/sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'blur', media: 'wipe', stagger: 100, parallax: 0.1, dur: 900 },
    device: 'flat',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dah-exhibition/icons/lucid-logo-yellow.svg',
      title: 'Against the Flow',
      sub: '제18회 디지털인문예술전공 프로젝트 전시회 웹사이트',
      screen: i('home', ...D, ''),
    },
    {
      type: 'lead',
      lead: '12개 수업과 동아리, 자율 부문에서 나온 작품 81개를 수업별로 골라 보는 온라인 전시 웹사이트를 일주일 동안 만들었습니다.',
      body: ['첫 화면에서 오프라인 전시(2026. 6. 2.~6. 4.)와 시상식 일정을 함께 안내합니다.'],
      dl: [
        ['기간', '2026. 5., 일주일'],
        ['형태', '전공 전시회 팀 작업'],
        ['내 역할', 'UX 디자인 일부(25%)와 UI 디자인, 화면 개발 전체'],
      ],
      links,
    },
    {
      type: 'split',
      side: 'r',
      title: '첫 화면은 전시 포스터의 횡단보도 사진으로 엽니다',
      body: ['포스터 공모전 최우수작 Against the Flow를 전시회 포스터로 쓰고, 웹사이트 첫 화면에도 같은 사진을 놓았습니다.'],
      media: { photo: i('exhibition-poster', 1414, 2000, '전시회 포스터') },
    },
    {
      type: 'demo',
      title: '왼쪽에서 수업을 고르면 수업 작품만 남습니다',
      body: ['작품 목록 왼쪽에 수업 12개와 동아리, 자율 부문 이름을 두고 하나를 고르면 소개 글과 작품이 함께 나옵니다.'],
      frames: [
        i('projects', ...D, '전체 작품 목록'),
        i('projects-ux', ...D, 'UX 디자인 수업만'),
        i('detail', ...D, '작품 상세'),
      ],
      kind: 'screen',
    },
    {
      type: 'split',
      title: '작품 화면에서 포스터를 보고 결과물을 엽니다',
      body: ['상세 화면에 수업 이름과 수상 표시를 달고, 작품이 앱이나 웹이면 바로 여는 단추를 붙였습니다.'],
      media: { screen: i('detail-zoom', 2280, 1420, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '전공 공모전 3개를 한 메뉴에 모았습니다',
      body: ['신규 캐릭터 공모전과 장서표 디자인 공모전, 전시회 포스터 공모전을 같은 자리에서 엽니다.'],
      media: { screen: i('contest', ...D, '') },
    },
    {
      type: 'band',
      tone: 'dark',
      title: '휴대폰에서는 수업 이름이 가로로 넘어갑니다',
      body: ['좁은 화면에서는 왼쪽 수업 목록을 위쪽 가로 줄로 옮기고 작품을 한 줄에 둘씩 놓았습니다.'],
      phones: [
        i('m-home', ...P, '첫 화면'),
        i('m-projects', ...P, '작품 목록'),
        i('m-detail', ...P, '작품 상세'),
        i('m-award', ...P, '수상작'),
      ],
    },
    {
      type: 'gallery',
      full: true,
      cols: 1,
      bg: 'alt',
      title: '수상작은 상 이름별로 묶었습니다',
      body: ['최우수상 아래에 우수상 작품을 모아 시상식이 끝난 뒤 결과를 한 화면에서 봅니다.'],
      images: [i('award', ...D, '수상작 화면')],
    },
    {
      type: 'credits',
      title: 'Against the Flow',
      body: ['제18회 디지털인문예술전공 프로젝트 전시회 웹사이트'],
      dl: [['기간', '2026. 5., 일주일'], ['전시', '2026. 6. 2.~6. 4.'], ['작업', '팀 작업']],
      links,
    },
  ],
}
