// LUCID 링크 페이지 케이스 스터디 원고. 출처: projects.js 카드, 공개 사이트 캡처(2026. 12. 10.).
// 1인 작업. 소개 화면의 운영위원 이름은 흐리게 처리했다.
// theme 출처: 링크 페이지 tailwind.config.js(bg-primary #1A1A1A, bg-card #111111, text-pri #F0F0F0, accent #E27DA6),
// 제목 서체 SUIT 700(index.html 원본 주소는 404라 같은 SUIT의 sunn-us 배포본, 실제 화면 h1), 로고 public/images/logo-color.svg(분홍 LUCID 휘장).
const i = (n, w, h, alt) => ({ src: `/case/lucid-link/${n}.webp`, w, h, alt })
const M = [780, 1688]
const D = [2400, 1500]
const links = [{ label: '웹사이트', url: 'https://dah-lucid-site.vercel.app/' }]

const nb = (s) => s.replace(/ (\S+)$/, '\u00a0$1')
export default {
  id: 'lucid-link',
  brand: '#C2457A',
  theme: {
    page: '#1A1A1A', ink: '#F0F0F0', accent: '#E27DA6',
    alt: '#F0F0F0', altInk: '#1A1A1A', altAccent: '#1A1A1A',
    deep: '#111111', deepInk: '#F0F0F0', deepAccent: '#E27DA6',
    band: '#E27DA6', bandInk: '#0A0A0A',
    font: { title: "'SUIT Variable', 'SUIT', 'Pretendard', sans-serif", titleWeight: 700, titleTrack: '0', css: ['https://cdn.jsdelivr.net/gh/sunn-us/SUIT/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'fade', media: 'side', stagger: 80, parallax: 0.06, dur: 800 },
    device: 'panel',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/lucid-link/icons/lucid-logo-pink.svg',
      title: 'LUCID',
      sub: '디지털인문예술전공 운영위원회 링크 페이지',
      layout: 'row',
      phones: [i('m-home', ...M, ''), i('m-about', ...M, ''), i('m-work', ...M, ''), i('m-clubs', ...M, '')],
    },
    {
      type: 'lead',
      lead: nb('디지털인문예술전공 운영위원회 LUCID의 공지와 신청서, 공식 채널을 링크 페이지 한 곳에 모았습니다.'),
      body: [nb('LUCID 인스타그램 프로필에 링크 페이지 주소를 넣고 2026년 4월부터 지금까지 운영하고 있습니다.')],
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
      title: nb('받고 있는 신청서를 첫 화면 맨 위에 둡니다'),
      body: [
        nb('26-1 시상식과 종강 총회 접수처럼 진행 중인 신청서에는 신청 중 표시를 붙였습니다.'),
        nb('신청서 아래에 전공 공식 웹사이트와 공식 인스타그램 바로 가기를 둡니다.'),
      ],
      media: { screen: i('c-links', 1200, 660, '') },
    },
    {
      type: 'demo',
      title: nb('메뉴 다섯 개로 소개와 활동, 동아리를 나눴습니다'),
      body: [nb('화면 위 메뉴에서 소개와 활동, 동아리와 연락처 페이지로 넘어갑니다.')],
      frames: [
        i('d-work', ...D, '활동'),
        i('d-clubs', ...D, '동아리'),
        i('d-contact', ...D, '연락'),
      ],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: nb('행사 7개와 동아리 4곳을 나눠 담았습니다'),
      body: [
        nb('개강 총회부터 종강 총회와 전공 교류 행사까지 행사마다 한 줄 설명을 붙였습니다.'),
        nb('CON:NECT와 I-SO, The in STUDIO와 DS4H 로고를 누르면 각 동아리 사이트가 열립니다.'),
      ],
      media: { screen: i('c-clubs', 1120, 1000, '') },
    },
    {
      type: 'gallery',
      full: true,
      title: nb('컴퓨터에서도 같은 순서의 한 줄 목록입니다'),
      body: [nb('넓은 화면에서도 가운데 한 열에 링크를 쌓아 휴대폰과 같은 순서로 읽힙니다.')],
      images: [i('d-home', ...D, '컴퓨터 화면')],
    },
    {
      type: 'split',
      side: 'r',
      title: nb('다섯 페이지 모두 휴대폰 한 화면 폭에 맞췄습니다'),
      body: [nb('인스타그램에서 눌러 들어오는 사람을 기준으로 휴대폰 화면부터 설계했습니다.')],
      media: { phone: i('m-contact', ...M, '연락 페이지') },
    },
    {
      type: 'credits',
      title: 'LUCID 링크 페이지',
      body: [nb('디지털인문예술전공 운영위원회 공지와 행사 정보 링크 페이지')],
      dl: [['형태', '개인 프로젝트'], ['기간', '2026. 4.~현재 운영']],
      links,
    },
  ],
}
