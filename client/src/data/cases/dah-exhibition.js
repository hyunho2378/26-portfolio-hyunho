// Against the Flow 전시회 웹사이트 케이스 스터디 원고 v2. 출처: projects.js 카드, 웹사이트(26-1-dah-exhibition.vercel.app) 실제 화면,
// 전시 포스터 원본(LUCID 폴더 02. 공모전/26-1 전시회 포스터(최종).png = exhibition-poster.webp, 표지는 글자 없는 사진 부분만 잘라 kv-photo.webp).
// 배치: 사이트 첫 화면은 횡단보도 사진 위에 Pretendard 900 제목을 왼쪽 정렬로 얹는다. 그래서 표지를 포스터 사진 전면(kv)으로 깔고 layout 'left'.
// theme 출처: 사이트 계산 스타일과 tokens.js(바탕 #0a0a0a, surface #141414, elevated #1e1e1e, 글자 #f0f0f0, accent #F5C518),
// 첫 화면 제목 Pretendard Variable 900 자간 -0.02em(140px에 -2.8px). 로고 public/logo-color.svg(노란 LUCID 휘장).
// 작품 상세 화면의 학번은 캡처와 녹화 때 흐리게 했다. 팀 작업이므로 내 역할은 카드 contribution 범위만 쓴다.
// 영상 v/*: 배포 사이트를 1440x900 데스크톱으로 직접 조작하며 녹화(2026. 12. 11.).
const i = (n, w, h, alt) => ({ src: `/case/dah-exhibition/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/dah-exhibition/v/${n}.webp`, video: `/case/dah-exhibition/v/${n}.mp4`, w: 1440, h: 900, alt })
const D = [2400, 1500]
const P = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://26-1-dah-exhibition.vercel.app/' }]

export default {
  id: 'dah-exhibition',
  brand: '#C99A35',
  theme: {
    page: '#0A0A0A', ink: '#F0F0F0', accent: '#F5C518',
    alt: '#F5C518', altInk: '#0A0A0A', altAccent: '#0A0A0A',
    deep: '#141414', deepInk: '#F0F0F0', deepAccent: '#F5C518',
    band: '#F5C518', bandInk: '#0A0A0A',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 900, titleTrack: '-0.02em', body: "'Pretendard Variable', 'Pretendard', sans-serif", css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css'] },
    motion: { text: 'blur', media: 'wipe', stagger: 100, parallax: 0.1, dur: 900 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      kv: i('kv-photo', 1414, 880, ''),
      logo: '/case/dah-exhibition/icons/lucid-logo-yellow.svg',
      title: 'Against the Flow',
      sub: "제18회 디지털인문예술전공 프로젝트 전시회 웹사이트",
    },
    {
      type: 'lead',
      lead: "제18회 디지털인문예술전공 프로젝트 전시회 웹사이트 제작",
      dl: [
        ['기간', '2026. 5., 일주일'],
        ['형태', '전공 전시회 팀 작업'],
        ['내 역할', 'UX 디자인 일부(25%)와 UI 디자인, 화면 개발 전체'],
      ],
      links,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Intro',
      media: { screen: v('ex-home', '') },
    },
    {
      type: 'split',
      title: 'Filter',
      media: { screen: v('ex-filter', '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      full: true,
      cols: 1,
      title: 'Work Detail',
      images: [i('detail-zoom', 2280, 1420, '작품 상세')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: 'Contest',
      media: { screen: i('contest', ...D, '') },
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
      title: '모바일 화면',
      phones: [
        i('m-home', ...P, '첫 화면'),
        i('m-projects', ...P, '작품 목록'),
        i('m-detail', ...P, '작품 상세'),
        i('m-award', ...P, '수상작'),
      ],
    },
    {
      type: 'gallery',
      cols: 1,
      title: 'Awards',
      images: [i('award', ...D, '수상작 화면')],
    },
    {
      type: 'credits',
      title: 'Against the Flow',
      dl: [['기간', '2026. 5., 일주일'], ['전시', '2026. 6. 2.~6. 4.'], ['작업', '팀 작업']],
      links,
    },
  ],
}
