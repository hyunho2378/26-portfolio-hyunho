// UrbanEdge 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/urbanedge.pdf, 37장) 원본 장을 덱 순서(데스크 리서치, 리서치 결과, 문제 정의, 프로토타입, 사용자 테스트)대로 싣고(public/case/urbanedge/s/sNN.webp, 1920x1080),
// 배포 영문 웹(urbanedge-web.vercel.app)을 1440x900에서 직접 조작하며 녹화(2026. 12. 11., v/rec-*), 현장 인터뷰 원문(현장인터뷰_2026-10-09.md, 운영사_인터뷰_2026-10-09.docx).
// 배치는 덱을 따른다: 표지는 검은 판(#111111)과 횡단보도 사진(덱 1장에서 글자와 팀 정보를 지운 그림), 본문은 덱 표지와 배포 웹의 검은 바탕(#111111) 위에 흰 덱 장을 왼쪽 정렬로 싣고, 덱의 영문 대문자 머리말(kicker)은 노랑, 노란 면(#FFD821)은 문제 정의 장.
// 팀원 이름과 팀명, 행사 주최 표기는 넣지 않는다. 퍼소나 얼굴 장(17~18장)과 사람이 보이는 레고 모형 장(34장), 전화번호가 있는 매장 개요 장(4장)은 쓰지 않는다.
// theme 출처: 덱 픽셀(검정 #111111, 노랑 #FFD821, 바탕 #FFFFFF)과 urbanedge 저장소 tokens.js(포인트 #F5C518). 제목 서체 Wanted Sans Variable(웹과 키오스크 index.html의 jsdelivr css), 로고 apps/web/public/icons/icon.svg.
const s = (n, alt = '') => ({ src: `/case/urbanedge/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt) => ({ src: `/case/urbanedge/v/${n}.webp`, video: `/case/urbanedge/v/${n}.mp4`, w: 1920, h: 1200, alt })
const links = [
  { label: '영문 웹사이트', url: 'https://urbanedge-web.vercel.app' },
  { label: '키오스크', url: 'https://urbanedge-kiosk.vercel.app' },
  { label: '운영 대시보드', url: 'https://urbanedge-kiosk.vercel.app/dashboard' },
  { label: '시연 영상(웹)', url: 'https://youtu.be/tde6CT2rbm8?si=A9LpUe2rGH_ObX6r' },
  { label: '시연 영상(키오스크와 대시보드)', url: 'https://youtu.be/6dhrckHy43M?si=Bt4nPlemA1Mhh9-t' },
]

export default {
  id: 'urbanedge',
  brand: '#FFD821',
  theme: {
    page: '#111111', ink: '#FFFFFF', accent: '#FFD821',
    alt: '#FFD821', altInk: '#111111', altAccent: '#111111',
    deep: '#FFFFFF', deepInk: '#111111', deepAccent: '#111111',
    band: '#FFD821', bandInk: '#111111',
    font: { title: "'Wanted Sans Variable', 'Wanted Sans', 'Pretendard Variable', sans-serif", titleWeight: 700, titleTrack: '-0.02em', css: ['https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css'] },
    device: 'panel',
    layout: 'left',
    motion: { text: 'mask', media: 'curtain', stagger: 100, parallax: 0.14, dur: 1000 },
  },
  blocks: [
    {
      type: 'hero',
      kv: { src: '/case/urbanedge/s/kv.webp', w: 2400, h: 1350, alt: '' },
      title: 'UrbanEdge',
      sub: "외국인 여행자의 고객 경험(CX)과 무인 운영을 잇는 시간여행 플랫폼",
    },
    {
      type: 'lead',
      lead: "황리단길 골목 안 무인 셀프 사진관은 외국인 여행자에게 보이지 않고, 사장님도 개발자 없이는 프레임 한 장 바꿀 수 없었습니다. 세 개의 시대를 오가는 승강장 콘셉트로 공간, 영문 웹사이트, 키오스크, 운영 대시보드를 설계하고 레고 모형으로 동선을 확인했습니다.",
      dl: [
        ['기간', '2026. 10. 8.~10. 9.'],
        ['형태', '2026 월드경주포럼 임팩트 캠퍼스 글로컬 프로그램 팀 프로젝트, 5명'],
        ['내 역할', 'UX 리서치와 웹 개발'],
      ],
      links,
    },
    {
      type: 'split',
      title: 'Stakeholder Mapping',
      media: { screen: s(2) },
    },
    {
      type: 'gallery',
      images: [s(5), s(6)],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(7), s(8)],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Brand System',
      media: { screen: s(9) },
    },
    {
      type: 'gallery',
      images: [s(13), s(14), s(15), s(16)],
      cols: 2,
    },
    {
      type: 'voices',
      title: 'Interview',
      quotes: [
        ['밥 먹고 지나가다 특색 있어 보여서 들어옴.', '한국인 방문객'],
        ['굳이 가야 할 이유를 모르겠음.', '외국인 여행자'],
        ['그게 코딩 자체가 전체적으로 다 바뀌어야 되는 이제 경향이 있더라고요.', '운영사 담당자, 프레임 하나를 더하려고 외주사에 물었을 때 받은 답'],
      ],
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(19), s(20)],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(21)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(22)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      title: 'Prototype: Website',
      media: { screen: v('rec-home', '') },
    },
    {
      type: 'gallery',
      title: 'Guide',
      images: [v('rec-room', 'Rooms, 배포 웹 녹화'), v('rec-guide', 'How to, 배포 웹 녹화')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: '3D Map',
      media: { screen: v('rec-visit', '') },
    },
    {
      type: 'gallery',
      images: [s(24), s(25)],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Prototype: Kiosk',
      media: { screen: s(26) },
    },
    {
      type: 'gallery',
      images: [s(27), s(28), s(29)],
      cols: 3,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Operation Dashboard',
      media: { screen: s(30) },
    },
    {
      type: 'gallery',
      images: [s(33), s(35)],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Business Model',
      media: { screen: s(36) },
    },
    {
      type: 'credits',
      title: 'UrbanEdge',
      dl: [['프로그램', '2026 월드경주포럼 임팩트 캠퍼스 글로컬 프로그램'], ['기간', '2026. 10. 8.~10. 9.'], ['팀', '5명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/urbanedge.pdf' }],
    },
  ],
}
