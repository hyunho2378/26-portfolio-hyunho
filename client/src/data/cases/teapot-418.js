// 418: I'M A TEAPOT 케이스 스터디 원고 v1. 출처: projects.js 카드, 웹사이트(26-1-dah-exhibition-poster-competit.vercel.app) 실제 화면 캡처(2026. 12. 10.).
// 출품자 학번은 캡처할 때 가렸다.
// theme 출처: 공모전 사이트 client/tailwind.config.js와 src/styles/tokens.js(bg-primary #0a0a0a, bg-tertiary #181818, text-primary #f0f0f0, accent #C8E63C),
// 제목 서체 DM Serif Display(index.html 구글 폰트, serif 토큰), 한글 제목은 사이트 SUIT Variable. 사이트 고유 로고가 없어 로고는 넣지 않았다.
const i = (n, w, h, alt) => ({ src: `/case/teapot-418/${n}.webp`, w, h, alt })
const D = [2400, 1500]
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://26-1-dah-exhibition-poster-competit.vercel.app/' }]

export default {
  id: 'teapot-418',
  brand: '#C4E03C',
  theme: {
    page: '#0A0A0A', ink: '#F0F0F0', accent: '#C8E63C',
    alt: '#C8E63C', altInk: '#0A0A0A', altAccent: '#0A0A0A',
    deep: '#181818', deepInk: '#F0F0F0', deepAccent: '#C8E63C',
    band: '#C8E63C', bandInk: '#0A0A0A',
    font: { title: "'DM Serif Display', 'SUIT Variable', Georgia, serif", titleWeight: 400, titleTrack: '-0.03em', css: ['https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap', 'https://cdn.jsdelivr.net/gh/sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'slide', media: 'curtain', stagger: 120, parallax: 0.12, dur: 1000 },
    device: 'bare',
    flow: 'straight',
  },
  blocks: [
    {
      type: 'hero',
      title: "418: I'M A TEAPOT",
      sub: '전공 전시회 홍보 포스터 공모전 웹사이트',
      screen: i('home', ...D, ''),
    },
    {
      type: 'lead',
      lead: '공모 안내와 출품작 19점, 수상작과 전시 현장 사진을 한 사이트에 모았습니다.',
      body: ['공모전 주제는 디지털 시대에도 지워지지 않는 사람의 흔적인 Human Touch였고, 제목은 웹 오류 코드 418에서 가져왔습니다.'],
      dl: [
        ['기간', '2026. 5., 1주일'],
        ['공모', '2026. 5. 25.~6. 5., 한림대학교 인문사회 융합인재양성사업단(L-HUSS)과 디지털인문예술전공'],
        ['형태', '개인 작업'],
        ['내 역할', 'UX/UI 디자인과 화면 개발 전체'],
      ],
      links,
    },
    {
      type: 'demo',
      title: '공모 안내부터 현장 사진까지 메뉴 넷으로 나눴습니다',
      body: ['첫 화면 아래에 공모 기간과 시상, 장소를 두고 메뉴에서 출품작과 수상작, 전시 사진으로 넘어갑니다.'],
      frames: [
        i('home-4', ...D, '공모 안내'),
        i('content', ...D, '출품작 목록'),
        i('award', ...D, '수상작'),
        i('gallery', ...D, '전시 현장 사진'),
      ],
      kind: 'screen',
    },
    {
      type: 'split',
      bg: 'alt',
      title: '출품작 19점을 번호 순서로 넷씩 놓았습니다',
      body: ['포스터를 같은 크기로 세워 두고 아래에 번호와 작품 제목을 달았습니다.'],
      media: { screen: i('content-2', ...D, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: '포스터를 누르면 큰 그림과 작품 소개가 열립니다',
      body: ['상세 화면 왼쪽에 포스터를 크게 두고 오른쪽에 작가가 쓴 작품 소개를 붙였습니다.'],
      media: { screen: i('detail', ...D, '') },
    },
    {
      type: 'gallery',
      full: true,
      cols: 1,
      title: '최우수작 아래에 우수상과 장려상을 이어 놓았습니다',
      body: ['시상이 끝난 뒤 수상작 화면에서 상 이름과 작품 제목을 함께 확인합니다.'],
      images: [i('award-2', ...D, '우수상과 장려상')],
    },
    {
      type: 'gallery',
      side: 'r',
      bg: 'alt',
      title: '전시장 사진은 갤러리 화면으로 넘겨 봅니다',
      body: ['출품 포스터는 전시장 복도의 이젤에 세웠고, 사이트 갤러리에서 현장 사진을 좌우 단추로 넘겨 봅니다.'],
      images: [i('photo-7190', 1500, 2000, '전시장 이젤 위 최우수작'), i('photo-7181', 1500, 2000, '복도를 따라 세운 출품 포스터')],
      cols: 2,
    },
    {
      type: 'band',
      tone: 'dark',
      title: '휴대폰에서는 포스터를 한 줄에 둘씩 놓습니다',
      phones: [
        i('m-home', ...P, '첫 화면'),
        i('m-content', ...P, '출품작 목록'),
        i('m-detail', ...P, '출품작 상세'),
        i('m-award', ...P, '수상작'),
      ],
    },
    {
      type: 'credits',
      title: "418: I'M A TEAPOT",
      body: ['디지털인문예술전공 프로젝트 전시회 홍보 포스터 공모전 웹사이트'],
      dl: [['기간', '2026. 5., 1주일'], ['작업', '1인']],
      links,
    },
  ],
}
