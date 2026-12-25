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
      sub: '제18회 디지털인문예술전공 프로젝트 전시회 웹사이트',
    },
    {
      type: 'lead',
      lead: '12개 수업과 동아리, 자율 부문에서 나온 작품 81개를 수업별로 골라 보는 온라인 전시 웹사이트를 일주일 동안 만들었습니다.',
      body: ['포스터 공모전 최우수작 Against the Flow를 전시회 포스터로 쓰고, 웹사이트 첫 화면에도 같은 횡단보도 사진을 놓았습니다.'],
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
      kicker: 'Intro',
      title: '노란 휘장이 그려진 뒤 첫 화면이 열립니다',
      body: ['DAH 휘장이 노란 선으로 그려지고 사진 위로 전시 제목이 떠오릅니다. 아래로 내리면 전시 소개와 오프라인 전시, 시상식 일정이 이어집니다.'],
      media: { screen: v('ex-home', '') },
    },
    {
      type: 'split',
      kicker: 'Filter',
      title: '왼쪽에서 수업을 고르면 수업 작품만 남습니다',
      body: ['작품 목록 왼쪽에 수업 12개와 동아리, 자율 부문 이름을 두고 하나를 고르면 수업 소개 글과 작품이 함께 바뀝니다.'],
      media: { screen: v('ex-filter', '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      full: true,
      cols: 1,
      kicker: 'Work Detail',
      title: '작품 화면에서 포스터를 보고 결과물을 엽니다',
      body: ['상세 화면에 수업 이름과 수상 표시를 달고, 작품이 앱이나 웹이면 바로 여는 단추를 붙였습니다.'],
      images: [i('detail-zoom', 2280, 1420, '작품 상세')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      kicker: 'Contest',
      title: '전공 공모전 3개를 한 메뉴에 모았습니다',
      body: ['신규 캐릭터 공모전과 장서표 디자인 공모전, 전시회 포스터 공모전을 같은 자리에서 엽니다.'],
      media: { screen: i('contest', ...D, '') },
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: 'Mobile',
      title: '휴대폰에서는 수업 이름이 가로로 넘어갑니다',
      body: ['좁은 화면에서는 왼쪽 수업 목록을 위쪽 가로 줄로 옮기고 작품을 한 줄에 둘씩 놓았습니다.'],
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
      kicker: 'Awards',
      title: '수상작은 상 이름별로 묶었습니다',
      body: ['최우수상 아래에 우수상 작품을 모아 시상식이 끝난 뒤 결과를 한 화면에서 봅니다.'],
      images: [i('award', ...D, '수상작 화면')],
    },
    {
      type: 'credits',
      title: 'Against the Flow',
      body: ['제18회 디지털인문예술전공 프로젝트 전시회 웹사이트'],
      dl: [['기간', '2026. 5., 일주일'], ['전시', '2026. 6. 2.~6. 4.'], ['작업', '팀 작업']],
      links,
    },
  ],
}
