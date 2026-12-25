// 26-2 전시회 웹사이트(One Star per House) 케이스 스터디 원고 v2. 출처: projects.js 카드, 사이트 README와 tokens.js, SkyCity.jsx 주석,
// 웹사이트(26-2-dah-exhibition.vercel.app) 실제 화면, 전시 포스터 원본(LUCID 폴더 02. 전시회/최종 전시회 포스터/26-2 디지털인문예술전공 프로젝트 전시회 포스터.png = poster.webp).
// 작품 수 68점은 WORKS 화면의 과목별 작품 수 합계.
// 배치: 사이트 인트로와 첫 화면은 하늘과 구름 위에 글을 가운데 축에 쌓는다. 그래서 layout 'center', 표지는 인트로 녹화를 전면(kv)으로 깐다.
// 색: tokens.js(paper #fbf7f2, cream #f4e6d6, night #0b1630, ink #0e1b24, teal #2f6f86, gold #f5c84c). 낮 구획은 paper, WORKS 밤 구획은 night(bg 'deep').
// 글꼴: 첫 화면 제목과 날짜 Jost 500(사이트 계산 스타일), 인트로 이야기 줄 Noto Serif KR 400. 로고는 사이트 머리의 DAH 로고(public/favicon.svg).
// 작품 상세와 소개 화면의 학번은 캡처와 녹화 때 흐리게 했다. 기술 스택은 쓰지 않는다.
// 영상 v/*: 배포 사이트를 1440x900 데스크톱으로 직접 조작하며 녹화(2026. 12. 11.).
const i = (n, w, h, alt) => ({ src: `/case/dah-exhibition-26-2/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/dah-exhibition-26-2/v/${n}.webp`, video: `/case/dah-exhibition-26-2/v/${n}.mp4`, w: 1440, h: 900, alt })
const D = [2400, 1500]
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://26-2-dah-exhibition.vercel.app/' }]

export default {
  id: 'dah-exhibition-26-2',
  brand: '#2F6F86',
  theme: {
    page: '#FBF7F2', ink: '#0E1B24', accent: '#2F6F86',
    alt: '#F4E6D6', altInk: '#0E1B24', altAccent: '#2F6F86',
    deep: '#0B1630', deepInk: '#FBF7F2', deepAccent: '#F5C84C',
    band: '#0B1630', bandInk: '#FBF7F2',
    font: { title: "'Jost', 'Noto Serif KR', serif", titleWeight: 500, titleTrack: '-0.01em', body: "'Pretendard Variable', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Jost:wght@400;500&family=Noto+Serif+KR:wght@500&display=swap', 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css'] },
    motion: { text: 'fade', media: 'fade', stagger: 110, parallax: 0.1, dur: 1100 },
    device: 'flat', flow: 'stagger',
    layout: 'center',
  },
  blocks: [
    {
      type: 'hero',
      kv: v('d2-intro', ''),
      logo: '/case/dah-exhibition-26-2/icons/dah-logo.svg',
      title: 'One Star per House',
      sub: '제19회 디지털인문예술전공 프로젝트 전시회 웹사이트',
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
      type: 'gallery',
      bg: 'alt',
      kicker: 'Key Visual',
      title: '포스터의 하늘과 옥상을 사이트로 옮겼습니다',
      body: ['포스터 하늘의 청록과 구름의 살구색, 별의 금색을 화면 색으로 쓰고 소개 페이지에 원본 포스터를 실었습니다.'],
      images: [i('poster', 1400, 1980, '전시 포스터 원본'), i('about', ...D, '소개 페이지')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Works',
      title: 'WORKS로 가면 구름이 걷히고 밤이 됩니다',
      body: ['밤에 내려다본 도시 불빛 13곳에 과목 이름을 달았고, 불빛을 누르면 카메라가 고른 지역으로 내려가 과목 작품이 놓입니다.'],
      images: [v('d2-works', '첫 화면에서 작품 상세까지, 사이트 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      bg: 'deep',
      kicker: 'Data Visual',
      title: '작품이 많은 과목일수록 불빛이 넓게 퍼집니다',
      body: ['수업과 동아리, 자율 부문을 불빛 하나에 하나씩 놓았습니다.'],
      media: { screen: i('works-crop', 1920, 885, '') },
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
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
      type: 'over',
      kicker: 'Guide',
      title: '시상과 관람 안내를 따로 나눴습니다',
      body: ['AWARDS에서 최우수상과 우수상 작품을 보고 VISIT에서 기간과 장소, 지도를 확인합니다.'],
      screens: [i('awards', ...D, '시상'), i('visit', ...D, '관람 안내')],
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
