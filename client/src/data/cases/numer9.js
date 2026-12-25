// 넘버나인(N°9) 케이스 스터디 원고 v2. 출처: 발표 PDF(public/pdf/numer9.pdf, 18장), projects.js 카드.
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/numer9/s/sNN.webp). 사장님 이름이 적힌 4장은 뺐고, 표지 장의 팀원 이름은 가렸다.
// 덱 배치: 미색 바탕(#FAFAF9)과 검은 장(#141416)을 섞고 왼쪽 정렬, 제목 위 영문 소제목(kicker는 덱 그대로), 네이버 초록 강조.
// 영상: 공개 서비스(numer9-ai-service.vercel.app)를 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.). 팀원 이름과 사장님 이름은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/numer9/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/numer9/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt) => ({ src: `/case/numer9/v/${n}.webp`, video: `/case/numer9/v/${n}.mp4`, w: 780, h: 1688, alt })
const links = [
  { label: 'AI 진단 서비스', url: 'https://numer9-ai-service.vercel.app/' },
  { label: '네이버 플레이스', url: 'https://naver.me/xslKlF1g' },
  { label: '프로젝트 소개 사이트', url: 'https://numer9-personal-ai.vercel.app/' },
  { label: '우수사례 영상', url: 'https://youtu.be/DbnbmvSZWVA?si=nSyvv2ilUPCZVtku' },
]

export default {
  id: 'numer9',
  brand: '#04C45C',
  // theme 출처: 발표 PDF 픽셀 대표색(미색 바탕 #FAFAF9, 검은 장 #141416, 초록 #02C75A)과 공개 서비스 CSS(네이버 초록 #03C75A, 진한 초록 #128104),
  // 로고 numer9-ai-service.vercel.app/images/icons/logo.svg. 초록 #03C75A는 미색 바탕 위 글자 대비가 모자라 글자 강조는 #128104, 검은 장 강조는 #03C75A.
  theme: {
    page: '#FAFAF9', ink: '#141416', accent: '#128104',
    alt: '#03C75A', altInk: '#141416', altAccent: '#141416',
    deep: '#141416', deepInk: '#FFFFFF', deepAccent: '#03C75A',
    band: '#141416', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'bezel',
    layout: 'left',
    motion: { text: 'slide', media: 'rise', stagger: 100, parallax: 0.06, dur: 800 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/numer9/icons/logo.svg',
      logoTitle: true,
      title: 'N°9',
      sub: "디지털 소외 시니어를 위한 AI 무간섭 서비스 디자인",
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: "디지털이 낯선 64세 1인 미용실 사장님과 시술 결정이 어려운 손님, 두 사용자의 마찰을 동시에 줄이는 무간섭 서비스를 기획 및 배포해 실제 성과를 이끌어냈습니다.",
      dl: [
        ['기간', '2026. 3.~2026. 6.'],
        ['형태', '서비스 디자인 팀 프로젝트, 4명'],
        ['내 역할', 'PM과 서비스 디자인, 프런트엔드 개발'],
        ['기여', 'UX 리서치 25%와 서비스 디자인 90%, 프런트엔드 100%'],
      ],
      links,
    },
    {
      type: 'gallery',
      images: [s(2, '왜 후평동인가'), s(3, '시니어 소상공인 데스크 리서치')],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Field Research',
      media: { phone: i('naver-before', 655, 1411, '개선 전 네이버 플레이스') },
    },
    {
      type: 'gallery',
      images: [s(5, '손님이 오지 않는 이유'), s(6, '해결 설계')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Strategy',
      title: '오프라인 자산을 디지털 진입로로 만들었습니다',
      images: [s(7, '명함과 가격표 리뉴얼')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(8, '네이버 플레이스 개선 전후'), s(9, '톡톡 자동 응답')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Layer 03 / AI Integration',
      media: { phone: v('quiz', '시작부터 질문 답하기까지, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      title: 'Service',
      media: { phone: v('result', '추천 시술 결과 화면, 실제 서비스 녹화') },
    },
    {
      type: 'gallery',
      images: [s(10, 'AI 진단 흐름'), s(12, '분석 대시보드'), s(13, 'AI 시스템 구성')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(14, '활성화 뒤 지표')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(15, '전국 시니어 자영업자 확장'), s(16, '협업 과정과 매뉴얼')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Voice Of Customer',
      title: '사장님이 직접 전하는 변화',
      media: { photo: i('owner', 1075, 1052, '') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(18, '맺음 장')],
      cols: 1,
    },
    {
      type: 'credits',
      title: 'N°9',
      dl: [['기간', '2026. 3.~2026. 6.'], ['팀', '4명'], ['현장', '후평동 상인회 요청 프로젝트']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/numer9.pdf' }],
    },
  ],
}
