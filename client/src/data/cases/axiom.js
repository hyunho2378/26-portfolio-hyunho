// AXIOM 케이스 스터디 원고 v2. 출처: projects.js 카드, 서비스(project-axiom-puce.vercel.app)와
// 프로젝트 웹사이트(project-axiom-web.vercel.app) 실제 화면 캡처(2026. 12. 10.). 숫자와 인용은 프로젝트 웹사이트 Research, Strategy, Data Logic 원문.
// 영상: v/home, v/quiz, v/result는 배포 서비스를 1440x900 2배로 직접 조작하며 녹화(2026. 12. 11.).
// 전시 패널 원본: 데스크톱 01. 26-1학기/프로젝트 Axiom/자율 프로젝트_주현호_AXIOM-...경험 디자인.pdf(1쪽) 렌더(panel-full).
// 배치: 서비스 첫 화면처럼 왼쪽 정렬과 검은 밤 바탕, 연꽃 오브제의 하늘색 빛 번짐. kicker는 프로젝트 웹사이트 장 머리글(RESEARCH, UX STRATEGY, DATA LOGIC, UX FLOW, 3D OBJECT GALLERY, BRAND IDENTITY) 그대로.
// theme 출처: 서비스 client/src/tokens.js(bg.deep #03070a, neon.cyan #00D4FF, cyanBright #00E0FF)와 프로젝트 웹사이트 tailwind.config.js(bgCard #0A1628, brandPale #C0F0FF),
// 제목 서체 BentonModDisp(프로젝트 웹사이트 public/fonts의 웹폰트 파일 복사), 로고 website/public/logos/logo-white.svg.
const i = (n, w, h, alt) => ({ src: `/case/axiom/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/axiom/v/${n}.webp`, video: `/case/axiom/v/${n}.mp4`, w: 1920, h: 1200, alt })
const D = [2400, 1500]
const links = [
  { label: '서비스 열기', url: 'https://project-axiom-puce.vercel.app/' },
  { label: '프로젝트 웹사이트', url: 'https://project-axiom-web.vercel.app/' },
]

export default {
  id: 'axiom',
  brand: '#00D4FF',
  theme: {
    page: '#03070A', ink: '#FFFFFF', accent: '#00D4FF',
    alt: '#0A1628', altInk: '#FFFFFF', altAccent: '#C0F0FF',
    deep: '#000000', deepInk: '#FFFFFF', deepAccent: '#00E0FF',
    band: '#00D4FF', bandInk: '#03070A',
    font: { title: "'BentonModDisp', 'Pretendard Variable', Pretendard, serif", titleWeight: 600, titleTrack: '-0.02em', faces: [{ family: 'BentonModDisp', src: '/case/axiom/fonts/BentonModDisp-Regular.woff2', weight: 400 }, { family: 'BentonModDisp', src: '/case/axiom/fonts/BentonModDisp-Regular.woff2', weight: 600 }] },
    motion: { text: 'mask', media: 'fade', stagger: 110, parallax: 0.1, dur: 1000 },
    device: 'bare',
    layout: 'left',
    glow: true,
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/axiom/icons/axiom-logo-white.svg',
      title: 'Axiom',
      sub: "AI 피부 진단 기반 하이엔드 뷰티 큐레이션 플랫폼 경험 디자인",
      screen: v('home', ''),
    },
    {
      type: 'lead',
      lead: "피부 진단 데이터를 AI가 분석해 20가지 타입으로 분류하고, AI로 제작한 3D BI와 브랜드 디자인을 결합해 개인화된 럭셔리 뷰티 경험을 기획하고 설계하여 구현하였다.",
      dl: [
        ['기간', '2026. 1.~2026. 6.'],
        ['형태', '개인 프로젝트, 제18회 디지털인문예술전공 프로젝트 전시회 자율 부문 출품'],
        ['내 역할', 'AI 디자인과 UX/UI 디자인, 3D 디자인 전체'],
      ],
      links,
    },
    {
      type: 'split',
      title: 'Research',
      media: { screen: i('research-insight', ...D, '') },
    },
    {
      type: 'voices',
      kicker: 'Interview',
      title: '심층 인터뷰 원문',
      quotes: [
        ['진단은 받았는데 그다음에 뭘 해야 하는지 모르겠어.', '심층 인터뷰 참여자'],
        ['추천 이유를 모르겠어. 이 제품이 왜 나한테 맞아요? 이게 없으니까 안 사게 되더라고.', '심층 인터뷰 참여자'],
      ],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: 'UX Strategy',
      media: { screen: i('strategy-principles', ...D, '') },
    },
    {
      type: 'gallery',
      full: true,
      title: 'User Flow',
      images: [i('strategy-flow', ...D, 'AXIOM 진단 흐름')],
      cols: 1,
    },
    {
      type: 'gallery',
      title: 'UX Flow',
      images: [v('quiz', '진단 시작부터 질문 4까지, 배포 서비스 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Data Logic',
      media: { screen: i('logic', ...D, '') },
    },
    {
      type: 'gallery',
      title: 'Result',
      images: [v('result', '마지막 질문부터 추천 제품까지, 배포 서비스 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'band',
      tone: 'dark',
      title: '3D Object Gallery',
      screens: [i('gallery3d', ...D, '3D 오브제 갤러리')],
    },
    {
      type: 'split',
      title: 'Brand Identity',
      media: { screen: i('bx', ...D, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Exhibition',
      media: { photo: i('panel-full', 1698, 2400, '전시 패널 원본') },
    },
    {
      type: 'credits',
      title: 'Axiom',
      dl: [['기간', '2026. 1.~2026. 6.'], ['작업', '1인'], ['전시', '제18회 디지털인문예술전공 프로젝트 전시회 자율 부문']],
      links,
    },
  ],
}
