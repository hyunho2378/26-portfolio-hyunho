// LUCID 링크 페이지 케이스 스터디 원고 v2. 출처: projects.js 카드, 공개 사이트(dah-lucid-site.vercel.app) 캡처(2026. 12. 10.).
// 영상: v/mhome, v/mtour는 공개 사이트를 390x844 2배로, v/dtour는 1440x900 2배로 직접 조작하며 녹화(2026. 12. 11.). 운영위원 이름이 나오는 소개 페이지는 녹화하지 않았다.
// 배치: 사이트 첫 화면이 휘장과 제목, 링크 목록을 가운데 한 열에 쌓으므로 layout center. kicker는 사이트 각 페이지 머리 분홍 글자(WORK, CLUBS, CONTACT) 그대로.
// 1인 작업. 소개 화면의 운영위원 이름은 흐리게 처리했다.
// theme 출처: 링크 페이지 tailwind.config.js(bg-primary #1A1A1A, bg-card #111111, text-pri #F0F0F0, accent #E27DA6),
// 제목 서체 SUIT 700(index.html 원본 주소는 404라 같은 SUIT의 sunn-us 배포본, 실제 화면 h1), 로고 public/images/logo-color.svg(분홍 LUCID 휘장).
const i = (n, w, h, alt) => ({ src: `/case/lucid-link/${n}.webp`, w, h, alt })
const v = (n, alt, w = 780, h = 1688) => ({ src: `/case/lucid-link/v/${n}.webp`, video: `/case/lucid-link/v/${n}.mp4`, w, h, alt })
const M = [780, 1688]
const links = [{ label: '웹사이트', url: 'https://dah-lucid-site.vercel.app/' }]

const nb = (s) => s.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'lucid-link',
  brand: '#C2457A',
  theme: {
    page: '#1A1A1A', ink: '#F0F0F0', accent: '#E27DA6',
    alt: '#111111', altInk: '#F0F0F0', altAccent: '#E27DA6',
    deep: '#0A0A0A', deepInk: '#F0F0F0', deepAccent: '#E27DA6',
    band: '#E27DA6', bandInk: '#0A0A0A',
    font: { title: "'SUIT Variable', 'SUIT', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '0', css: ['https://cdn.jsdelivr.net/gh/sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'fade', media: 'side', stagger: 80, parallax: 0.06, dur: 800 },
    device: 'panel',
    layout: 'center',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/lucid-link/icons/lucid-logo-pink.svg',
      title: 'Lucid',
      sub: "디인예 운영위원회 링크트리",
      layout: 'row',
      phones: [i('m-about', ...M, ''), v('mhome', ''), i('m-contact', ...M, '')],
    },
    {
      type: 'lead',
      lead: "전공 운영위원회 공지사항, 행사 정보 소개 링크트리 웹사이트 제작 및 운영",
      dl: [
        ['기간', '2026. 4.~현재 운영'],
        ['형태', '개인 프로젝트'],
        ['내 역할', 'UX와 UI 디자인, 프런트엔드 100%'],
      ],
      links,
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Main',
      media: { screen: i('c-links', 1200, 660, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Work',
      media: { phone: v('mtour', '활동과 동아리, 연락 페이지를 차례로 넘기는 장면, 공개 사이트 녹화') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Clubs',
      media: { screen: i('c-clubs', 1120, 1000, '') },
    },
    {
      type: 'gallery',
      full: true,
      kicker: 'Desktop',
      title: '데스크톱 화면',
      images: [v('dtour', '컴퓨터 화면, 공개 사이트 녹화', 1920, 1200)],
    },
    {
      type: 'credits',
      title: 'LUCID 링크 페이지',
      dl: [['형태', '개인 프로젝트'], ['기간', '2026. 4.~현재 운영'], ['내 역할', 'UX와 UI 디자인, 프런트엔드 100%']],
      links,
    },
  ],
}
