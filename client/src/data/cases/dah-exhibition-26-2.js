// 26-2 전시회 웹사이트(One Star per House) 케이스 스터디 원고 v1. 출처: projects.js 카드, 사이트 README와 tokens.js, SkyCity.jsx 주석,
// 웹사이트(26-2-dah-exhibition.vercel.app) 실제 화면 캡처(2026. 12. 10.). 작품 수 68점은 WORKS 화면의 과목별 작품 수 합계.
// 색과 글꼴: 전시 사이트 src/styles/tokens.js(night #0b1630, paper #fbf7f2, gold #f5c84c, cream #f4e6d6, teal #2f6f86, ink #0e1b24).
// 제목은 tokens.js serif(Libre Caslon Text, 소개 페이지 제목)와 serifKo(Noto Serif KR, 첫 화면 이야기 줄). 로고는 사이트 머리의 DAH 로고(public/favicon.svg).
// 작품 상세와 소개 화면의 학번은 캡처할 때 가렸다. 기술 스택은 쓰지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/dah-exhibition-26-2/${n}.webp`, w, h, alt })
const D = [2400, 1500]
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://26-2-dah-exhibition.vercel.app/' }]

export default {
  id: 'dah-exhibition-26-2',
  brand: '#2F6F86',
  theme: {
    page: '#0B1630', ink: '#FBF7F2', accent: '#F5C84C',
    alt: '#F4E6D6', altInk: '#0E1B24', altAccent: '#2F6F86',
    deep: '#0E1B24', deepInk: '#FBF7F2', deepAccent: '#F5C84C',
    band: '#2F6F86', bandInk: '#FBF7F2',
    font: { title: "'Libre Caslon Text', 'Noto Serif KR', serif", titleWeight: 400, titleTrack: '-0.01em', css: ['https://fonts.googleapis.com/css2?family=Libre+Caslon+Text&family=Noto+Serif+KR:wght@400&display=swap'] },
    motion: { text: 'fade', media: 'fade', stagger: 110, parallax: 0.1, dur: 1100 },
    device: 'flat', flow: 'stagger',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/dah-exhibition-26-2/icons/dah-logo.svg',
      title: 'One Star per House',
      sub: '제19회 디지털인문예술전공 프로젝트 전시회 웹사이트',
      screen: i('home', ...D, ''),
    },
    {
      type: 'lead',
      lead: '포스터 공모전 최우수작의 노을 진 동네를 첫 화면으로 옮기고 작품 68점을 밤 도시 불빛 속에서 찾게 만든 전시 웹사이트입니다.',
      body: [
        '26-1 전시 웹사이트를 바탕으로 화면을 새로 꾸몄고 작품과 수상 결과는 전공 사이트에 올라온 자료를 그대로 불러옵니다.',
        '전시는 2026년 12월 1일부터 3일까지 일송기념도서관 C.Square에서 열렸습니다.',
      ],
      dl: [
        ['기간', '2026. 11.~12.'],
        ['형태', '전공 전시회 웹사이트, 개인 작업'],
        ['내 역할', 'UX/UI 디자인과 화면 개발 100%'],
      ],
      links,
    },
    {
      type: 'demo',
      title: '첫 화면은 노을 진 동네에서 시작합니다',
      body: ['포스터 이야기 세 줄이 떠오른 뒤 DUSK 글자와 함께 구름을 지나 전시 제목이 나옵니다.'],
      frames: [
        i('intro-1', ...D, '첫 줄'),
        i('intro-2', ...D, '포스터 이야기 세 줄'),
        i('dusk', ...D, '구름을 지나는 장면'),
        i('home', ...D, '전시 제목'),
      ],
      kind: 'screen',
    },
    {
      type: 'demo',
      title: 'WORKS로 가면 구름이 걷히고 밤이 됩니다',
      body: ['NIGHT 글자가 지나간 뒤 구름이 걷히고 밤에 내려다본 도시가 나타납니다.'],
      frames: [
        i('home', ...D, '노을 진 첫 화면'),
        i('night', ...D, '밤으로 넘어가는 장면'),
      ],
      kind: 'screen',
    },
    {
      type: 'gallery',
      full: true,
      title: '도시 불빛 13곳에 과목 이름을 달았습니다',
      body: ['수업과 동아리, 자율 부문을 불빛 하나에 하나씩 놓았습니다.'],
      images: [i('works-crop', 1920, 885, '밤 도시 불빛과 과목 이름 부분')],
    },
    {
      type: 'split',
      title: '불빛을 누르면 과목 포스터가 떠오릅니다',
      body: ['카메라가 고른 지역으로 내려가고 오른쪽에 과목 작품이 놓입니다. 작품이 많은 과목일수록 불빛이 넓게 퍼집니다.'],
      media: { demo: [i('zoom', ...D, '지역으로 내려가는 장면'), i('subject', ...D, '과목 작품 목록')], kind: 'screen' },
    },
    {
      type: 'split',
      side: 'r',
      title: '포스터를 누르면 작품 상세가 열립니다',
      body: ['왼쪽에 작품 제목과 소개, 과목을 두고 오른쪽에 포스터를 크게 띄웠습니다.'],
      media: { screen: i('detail', ...D, '') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: '사이트 색은 포스터에서 뽑았습니다',
      body: ['포스터 하늘의 청록과 구름의 살구색, 별의 금색을 화면 색으로 쓰고 소개 페이지에 원본 포스터를 실었습니다.'],
      media: { screen: i('about', ...D, '') },
    },
    {
      type: 'over',
      bg: 'alt',
      title: '시상과 관람 안내를 따로 나눴습니다',
      body: ['AWARDS에서 최우수상과 우수상 작품을 보고 VISIT에서 기간과 장소, 지도를 확인합니다.'],
      screens: [i('awards', ...D, '시상'), i('visit', ...D, '관람 안내')],
    },
    {
      type: 'band',
      tone: 'dark',
      title: '휴대폰에서는 도시를 세로로 세웁니다',
      body: ['좁은 화면에서는 도시 사진을 90도 돌려세우고 과목 작품을 한 줄에 둘씩 놓았습니다.'],
      phones: [
        i('m-home', ...P, '첫 화면'),
        i('m-works', ...P, '밤 도시'),
        i('m-subject', ...P, '과목 작품 목록'),
        i('m-detail', ...P, '작품 상세'),
      ],
    },
    {
      type: 'credits',
      title: 'One Star per House',
      body: ['제19회 디지털인문예술전공 프로젝트 전시회 공식 웹사이트'],
      dl: [['기간', '2026. 11.~12.'], ['전시', '2026. 12. 1.~12. 3.'], ['작업', '1인']],
      links,
    },
  ],
}
