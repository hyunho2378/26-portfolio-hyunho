// VORTEX 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/vortex.pdf 2쪽), 공개 사이트 캡처(2026. 12. 10.).
// 색과 글꼴: 배포된 발표 웹(ppt-three-pi)과 경기장 웹(arena-vert-seven) 번들의 색 #101925, #263E5F, #131E2C, #3C5E8B, #35C8FF, #FDFDFD.
// 제목은 네 사이트 공통 SUIT Variable(jsdelivr). 로고는 발표 웹 /images/assets/logo.svg(흰색 기호).
// 팀 작업(3명). 팀원 이름은 넣지 않는다. 생성형 AI로 만든 제품 렌더(마스크, 컨트롤러)는 쓰지 않았다.
const i = (n, w, h, alt) => ({ src: `/case/vortex/${n}.webp`, w, h, alt })
const M = [780, 1688]
const D = [2400, 1500]
const links = [
  { label: '펜싱 사이트', url: 'https://arena-vert-seven.vercel.app/' },
  { label: '휴대폰 컨트롤러', url: 'https://controller-vortex.vercel.app/' },
  { label: '브랜드 사이트', url: 'https://brand-rho-liart.vercel.app/' },
  { label: 'PPT 웹', url: 'https://ppt-three-pi.vercel.app/' },
]

const nb = (s) => s.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'vortex',
  brand: '#3C5E8B',
  theme: {
    page: '#101925', ink: '#FDFDFD', accent: '#35C8FF',
    alt: '#263E5F', altInk: '#FDFDFD', altAccent: '#35C8FF',
    deep: '#131E2C', deepInk: '#FDFDFD', deepAccent: '#35C8FF',
    band: '#3C5E8B', bandInk: '#FDFDFD',
    font: { title: "'SUIT Variable', 'SUIT', sans-serif", titleWeight: 800, titleTrack: '-0.02em', css: ['https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2.0.5/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'blur', media: 'side', stagger: 90, parallax: 0.08, dur: 800 },
    device: 'bare', flow: 'stagger',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/vortex/icons/logo.svg',
      title: 'VORTEX',
      sub: '거리와 타이밍을 몸으로 익히는 펜싱 XR',
      screen: i('c-p1', ...D, ''),
    },
    {
      type: 'lead',
      lead: nb('휴대폰을 검처럼 쥐고 노트북 화면 속 AI 상대와 겨루는 펜싱 XR 시연 웹입니다.'),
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
      bg: 'alt',
      title: nb('펜싱은 배우기 어려워 보는 스포츠에 머뭅니다'),
      body: [
        nb('거리감을 익히기 어렵고 레슨비와 장비가 비싸며 같이 연습할 사람도 드뭅니다.'),
        '출처: VORTEX 발표 자료(2026 KDM+ AI 워크숍)',
      ],
      images: [i('pdf-problem', 2400, 862, '')],
    },
    {
      type: 'demo',
      title: nb('방향 키로 거리를 잡고 스페이스로 찌릅니다'),
      body: [nb('AI 대전자 네 유파 가운데 하나를 고르면 거리 게이지와 예고 동작 안내 뒤에 경기가 시작됩니다.')],
      frames: [
        i('a-title', ...D, '첫 화면'),
        i('a-pick', ...D, 'AI 대전자 고르기'),
        i('c-t1', ...D, '거리 게이지 안내'),
        i('c-t2', ...D, '상대의 예고 안내'),
        i('c-p1', ...D, '명중 판정'),
        i('c-p2', ...D, '빗나간 찌르기 판정'),
      ],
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
      cols: 2,
      title: nb('기준 자세를 잡으면 명중은 심판기 램프가 알려 줍니다'),
      body: [
        nb('폰을 검처럼 세워 쥐고 3초 동안 멈추면 멈춘 자세가 앙가르드 기준이 됩니다.'),
        nb('붉은 램프가 나, 파란 램프가 상대이고 명중하면 그쪽 램프가 커집니다.'),
      ],
      images: [i('k-a3', ...D, '기준 자세 잡기'), i('c-t3-crop', 1620, 650, '심판기 램프 안내 부분')],
    },
    {
      type: 'gallery',
      full: true,
      bg: 'alt',
      title: nb('소용돌이 속에서 엇갈린 두 칼날을 로고로 그렸습니다'),
      body: [nb('팀이 만든 로고를 발표 웹에 조합형과 글자형, 기호와 격자로 나눠 실었습니다.')],
      images: [i('web-logo', 2400, 1256, '발표 웹의 로고 가이드')],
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
