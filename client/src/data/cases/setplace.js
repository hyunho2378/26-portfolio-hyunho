// Setplace 케이스 스터디 원고 v2. 출처: 발표 PDF(public/pdf/setplace.pdf, 20장. 원본 폴더 데스크톱 06. 공모전/13. 울림), projects.js 카드.
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/setplace/s/sNN.webp). 얼굴과 이름이 있는 19장(팀)은 뺐고, 표지 장의 팀 이름은 가렸다.
// 덱 배치: 흰 바탕과 남색 장(#131E53)을 섞고 왼쪽 정렬, 제목 위 영문 소제목(kicker는 덱 그대로), 파랑 #3F58D4 강조.
// 영상: 공개 서비스(setplace-app.vercel.app)를 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.). 서비스 화면 장(11~13장)은 같은 화면이 영상에 나와 뺐다. 팀명과 수상은 넣지 않는다.
const s = (n, alt = '') => ({ src: `/case/setplace/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt) => ({ src: `/case/setplace/v/${n}.webp`, video: `/case/setplace/v/${n}.mp4`, w: 780, h: 1688, alt })
const links = [{ label: '서비스 열기', url: 'https://setplace-app.vercel.app' }]

export default {
  id: 'setplace',
  brand: '#435BD1',
  // theme 출처: 발표 PDF 픽셀 대표색(흰 바탕, 남색 장 #131E53, 파랑 #3F58D4)과 setplace-app client/src/cc/tokens.css(브랜드 #3F58D4, 옅은 브랜드 #E3EEFF, 글자 #111111).
  // 제목 서체는 DESIGN.md와 tokens.css의 Pretendard, 로고는 client/public/setplace-logo.svg.
  theme: {
    page: '#FFFFFF', ink: '#111111', accent: '#3F58D4',
    alt: '#3F58D4', altInk: '#FFFFFF', altAccent: '#E3EEFF',
    deep: '#131E53', deepInk: '#FFFFFF', deepAccent: '#E3EEFF',
    band: '#3F58D4', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'panel',
    layout: 'left',
    motion: { text: 'mask', media: 'curtain', stagger: 110, parallax: 0.05, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/setplace/icons/logo.svg',
      logoTitle: true,
      title: 'Setplace',
      sub: "첫 직장이 시작되는 강원, 받을 혜택은 입사 첫날 알려 드립니다",
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: "춘천 중소기업 첫 직장에는 청년이 받을 수 있는 돈이 있지만 재학생 117명 중 106명이 혜택 3가지를 하나도 알지 못했습니다. 채용공고에 링크 하나를 붙이면 청년이 혜택과 일정, 동네 정보를 한 번에 보고 회사는 신입이 떠나 장려금을 놓치는 일을 줄이도록 서비스를 설계하고 직접 개발해 배포했습니다.",
      dl: [
        ['기간', '2026'],
        ['형태', '창업 아이디어 경진대회 출품, 2명'],
        ['내 역할', '공동창업자로 서비스 기획과 UX/UI 디자인'],
        ['개발', 'AI 개발과 웹 서비스 배포'],
      ],
      links,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(3, '질문 장')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(4, '강원 청년의 지역 이탈'), s(5, '혜택 안내'), s(6, '신입 퇴사와 장려금'), s(7, '재학생 설문')],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(8, '문제 정의'), s(9, '공고에서 신청까지'), s(10, '입사 시점별 정보')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      title: 'Service Screens',
      media: { phone: v('ask', '혜택 질문하기, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Benefits',
      media: { phone: v('benefits', '내 혜택과 신청 일정, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      title: 'Checklist',
      media: { phone: v('near', '근무지 주변과 첫 출근 체크리스트, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Company Data',
      media: { phone: v('map', '기업 지도와 공개 원문, 실제 서비스 녹화') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(14, '수익 구조'), s(15, '가격')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'Market Size',
      title: '389억 원의 장려금 참여 기업부터 공략합니다',
      images: [s(16, '시장 규모'), s(17, '경쟁 비교'), s(18, '매출 계획')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(20, '맺음 장')],
      cols: 1,
    },
    {
      type: 'credits',
      title: 'Setplace',
      dl: [['기간', '2026'], ['팀', '2명'], ['출품', '한림대학교 경영대학 학술제 울림 창업 아이디어 경진대회']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/setplace.pdf' }],
    },
  ],
}
