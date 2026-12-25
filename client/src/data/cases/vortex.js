// VORTEX 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/vortex.pdf, 17장), projects.js 카드, 배포 사이트(arena-vert-seven, controller-vortex, ppt-three-pi).
// 구성은 발표 덱 순서(Problem, Solution, Target, Logo Guide, Color System, UI/UX)와 덱 배치(남색 바탕, 왼쪽 칸에 영문 머리말, 오른쪽 칸에 글을 두는 비대칭)를 따른다.
// 장 그림은 덱 원본 장을 1920px로 렌더하고 팀원 이름이 적힌 위쪽 머리줄 96px를 잘랐다(s/sNN.webp).
// 뺀 장: 표지와 9~13장, 17장(생성형 AI 제품 렌더), 5장과 6장(사진 출처 미확인), 14장과 15장(Midjourney, Vizcom 시안 격자).
// 영상: 경기장 웹(arena-vert-seven.vercel.app)을 1440x900 2배로 직접 조작하며 녹화(2026. 12. 11.). 휴대폰 연결은 무료 서버가 깨어나지 않아 녹화하지 못해 기존 캡처(k-*)를 썼다.
// 색과 글꼴: 배포된 발표 웹과 경기장 웹 번들의 색 #101925, #263E5F, #131E2C, #35C8FF, #FDFDFD, 덱 Color System의 Branding Navy와 Branding Silver. 제목 SUIT Variable. 로고는 발표 웹 /images/assets/logo.svg.
// 팀 작업(3명). 팀원 이름은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/vortex/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/vortex/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 984, alt })
const v = (n, alt = '') => ({ src: `/case/vortex/v/${n}.webp`, video: `/case/vortex/v/${n}.mp4`, w: 2880, h: 1800, alt })
const M = [780, 1688]
const links = [
  { label: '펜싱 사이트', url: 'https://arena-vert-seven.vercel.app/' },
  { label: '휴대폰 컨트롤러', url: 'https://controller-vortex.vercel.app/' },
  { label: '브랜드 사이트', url: 'https://brand-rho-liart.vercel.app/' },
  { label: 'PPT 웹', url: 'https://ppt-three-pi.vercel.app/' },
]

const nb = (t) => t.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'vortex',
  brand: '#3C5E8B',
  theme: {
    own: true, // 콘셉트가 따로 있는 작업이라 공통 글꼴과 배치를 쓰지 않는다
    page: '#101925', ink: '#FDFDFD', accent: '#35C8FF',
    alt: '#263E5F', altInk: '#FDFDFD', altAccent: '#35C8FF',
    deep: '#131E2C', deepInk: '#FDFDFD', deepAccent: '#35C8FF',
    band: '#3C5E8B', bandInk: '#FDFDFD',
    font: { title: "'SUIT Variable', 'SUIT', sans-serif", titleWeight: 700, titleTrack: '-0.02em', css: ['https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2.0.5/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'blur', media: 'side', stagger: 90, parallax: 0.08, dur: 800 },
    device: 'bare', flow: 'stagger',
    layout: 'offset',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/vortex/icons/logo.svg',
      title: 'VORTEX',
      // offset 배치에서 1920 폭 표지 부제 칸 폭이 0이 되는 렌더러 문제로 부제를 비우고 같은 문장을 개요 첫 줄에 옮겼다.
      sub: '',
      cover: v('bout'),
    },
    {
      type: 'lead',
      lead: nb('거리와 타이밍을 몸으로 익히는 펜싱 XR로, 휴대폰을 검처럼 쥐고 노트북 화면 속 AI 상대와 겨루는 펜싱 XR 시연 웹입니다.'),
      body: [nb('2026 KDM+ AI 워크숍에서 3명이 XR 펜싱 글라스와 컨트롤러를 기획했고 시연과 발표에 쓴 웹은 제가 맡았습니다.')],
      dl: [
        ['기간', '2026'],
        ['형태', '2026 KDM+ AI 워크숍 팀 프로젝트, 3명'],
        ['내 역할', '경기장 화면과 휴대폰 컨트롤러, 브랜드 사이트와 발표 웹 제작'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Problem',
      title: nb('펜싱은 배우기 어려워 보는 스포츠에 머뭅니다'),
      body: [nb('거리감을 익히기 어렵고 레슨비와 장비가 비싸며 같이 연습할 사람도 드뭅니다.')],
      images: [s(2)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Solution',
      title: nb('일상의 공간을 펜싱 경기장으로 바꿉니다'),
      body: [nb('실전 상대와 전용 장비, 도장이 있어야 하던 연습을 공간 하나만 있으면 누구나 하도록 바꿨습니다.')],
      images: [s(3)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Target',
      title: nb('시작하지 못한 사람을 겨눴습니다'),
      body: [nb('펜싱을 가까운 취미로 만나고 싶은 사람과 일상에서 새로운 긴장을 원하는 사람도 함께 대상으로 잡았습니다.')],
      images: [s(4)],
      cols: 1,
    },
    {
      type: 'split',
      side: 'r',
      title: nb('경기 전에 안내 카드 4장이 규칙을 알려 줍니다'),
      body: [nb('AI 대전자 유파를 고르면 간합 게이지와 상대의 예고, 심판기 램프와 피스트를 차례로 설명한 뒤 경기가 열립니다.')],
      media: { screen: v('tutor') },
    },
    {
      type: 'split',
      title: nb('방향키로 거리를 잡고 스페이스로 찌릅니다'),
      body: [nb('헝가리안 심리전형 AI와 겨룬 녹화입니다. 유효 거리 안에서 찌르면 명중이 뜨고 5점을 먼저 따면 이깁니다.')],
      media: { screen: v('bout2') },
    },
    {
      type: 'band',
      tone: 'dark',
      title: nb('휴대폰은 코드 네 자리로 경기장에 붙습니다'),
      body: [nb('경기장 화면에 뜬 코드를 휴대폰 컨트롤러에 넣으면 폰이 검이 되고, 상대 유파도 휴대폰에서 고릅니다.')],
      phones: [
        i('k-0', ...M, '시작'),
        i('k-1', ...M, '세션 코드 입력'),
        i('k-OPPONENT', ...M, '상대 유파'),
        i('k-pick', ...M, '상대 상세'),
      ],
    },
    {
      type: 'gallery',
      kicker: 'UI/UX',
      title: nb('기록과 제어, 승리 화면을 그렸습니다'),
      body: [nb('경기 기록을 쌓아 개인에게 맞는 훈련을 제안하는 흐름을 Claude Code로 화면까지 만들었습니다.')],
      images: [s(16)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'Logo Guide',
      title: nb('엇갈린 칼날을 로고로 그렸습니다'),
      body: [nb('소용돌이 속에서 엇갈린 펜싱 칼날을 모티프로 삼았고 조합형 마크와 글자형, 기호를 남색과 은색 바탕에 각각 놓았습니다.')],
      images: [s(7)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Color System',
      title: nb('남색은 몰입을, 은색은 정교한 화면을 맡습니다'),
      body: [nb('Branding Navy와 Branding Silver 두 색만으로 경기장과 컨트롤러, 발표 웹을 칠했습니다.')],
      images: [s(8)],
      cols: 1,
    },
    {
      type: 'credits',
      title: 'VORTEX',
      body: [nb('2026 KDM+ AI 워크숍 XR 펜싱 프로젝트')],
      dl: [['워크숍', '2026 KDM+ AI 워크숍'], ['기간', '2026'], ['팀', '3명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/vortex.pdf' }],
    },
  ],
}
