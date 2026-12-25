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
      title: 'AXIOM',
      sub: 'AI 피부 진단 기반 하이엔드 뷰티 큐레이션',
      screen: v('home', ''),
    },
    {
      type: 'lead',
      lead: '피부 질문 10개에 답하면 내 피부 코드가 나오고, 결과 화면에서 바로 맞는 제품 5개를 추천 이유와 함께 봅니다.',
      body: ['진단을 받고도 무엇을 사야 할지 모르는 사람이 진단부터 추천 제품 확인까지 한 화면 흐름에서 끝내도록 서비스를 기획하고 디자인했습니다.'],
      dl: [
        ['기간', '2026. 1.~2026. 6.'],
        ['형태', '개인 프로젝트, 제18회 디지털인문예술전공 프로젝트 전시회 자율 부문 출품'],
        ['내 역할', 'AI 디자인과 UX/UI 디자인, 3D 디자인 전체'],
      ],
      links,
    },
    {
      type: 'split',
      kicker: 'RESEARCH',
      title: '진단을 받은 사람 81.8%가 제품을 사지 않았습니다',
      body: ['설문 52명과 심층 인터뷰 12명으로 진단과 구매 사이가 끊긴 지점을 찾았습니다.', '구매를 포기한 이유 1위(41.7%)는 결과가 부정확하게 느껴진다는 답이었습니다.'],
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
      kicker: 'UX STRATEGY',
      title: '조사 숫자마다 설계 원칙 하나를 세웠습니다',
      body: ['검색창 없이 흐름이 안내하고, 추천 이유가 없는 제품 카드는 만들지 않으며, 진단부터 구매까지 외부 링크 없이 이어지게 했습니다.'],
      media: { screen: i('strategy-principles', ...D, '') },
    },
    {
      type: 'gallery',
      full: true,
      kicker: 'User Flow',
      title: '진단부터 구매까지 외부 링크 없이 이어집니다',
      body: ['기존 서비스는 결과를 본 뒤 사용자가 다시 검색해야 했고, AXIOM은 진단과 결과, 추천 제품을 한 흐름에 놓았습니다.'],
      images: [i('strategy-flow', ...D, 'AXIOM 진단 흐름')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'UX FLOW',
      title: '질문에 답할수록 화면 속 오브제가 모양을 바꿉니다',
      body: ['성별과 나이를 고른 뒤 피부 질문에 답하면 왼쪽 창의 구슬이 답마다 다른 모양으로 일렁입니다.'],
      images: [v('quiz', '진단 시작부터 질문 4까지, 배포 서비스 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      bg: 'alt',
      kicker: 'DATA LOGIC',
      title: '유수분과 민감도로 피부 코드 20개를 나눕니다',
      body: ['유수분 질문으로 피부 타입 5개 중 하나를, 민감도 질문으로 등급 4개 중 하나를 정하고 둘을 곱해 피부 코드를 나눕니다.'],
      media: { screen: i('logic', ...D, '') },
    },
    {
      type: 'gallery',
      kicker: 'Result',
      title: '분석이 끝나면 피부 코드 아래로 제품 5개가 이어집니다',
      body: ['마지막 질문에 답하면 피부 데이터를 모으는 나선이 돌고, 결과 화면의 추천 보기 단추를 누르면 추천 이유를 붙인 제품 카드로 내려갑니다.'],
      images: [v('result', '마지막 질문부터 추천 제품까지, 배포 서비스 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'band',
      tone: 'dark',
      kicker: '3D OBJECT GALLERY',
      title: '제품과 진단 단계를 3D 오브제로 만들었습니다',
      body: ['3D 프로그램 없이 AI와 함께 만든 오브제를 프로젝트 웹사이트에서 마우스로 돌려 볼 수 있습니다.'],
      screens: [i('gallery3d', ...D, '3D 오브제 갤러리')],
    },
    {
      type: 'split',
      kicker: 'BRAND IDENTITY',
      title: '이름은 자명한 진리, Axiom에서 왔습니다',
      body: ['흔들리지 않는 나만의 중심이라는 뜻을 담아 The Self-Evident Axis of Beauty를 슬로건으로 삼았습니다.'],
      media: { screen: i('bx', ...D, '') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Exhibition',
      title: '전시 패널은 검은 바탕에 연꽃 오브제 하나만 세웠습니다',
      body: ['제18회 프로젝트 전시회 패널에는 빛나는 연꽃 아래에 Axiom 로고와 영문 슬로건, 서비스와 프로젝트 웹사이트 QR을 두었습니다.'],
      media: { photo: i('panel-full', 1698, 2400, '전시 패널 원본') },
    },
    {
      type: 'credits',
      title: 'AXIOM',
      body: ['AI 피부 진단 기반 하이엔드 뷰티 큐레이션 플랫폼'],
      dl: [['기간', '2026. 1.~2026. 6.'], ['작업', '1인'], ['전시', '제18회 디지털인문예술전공 프로젝트 전시회 자율 부문']],
      links,
    },
  ],
}
