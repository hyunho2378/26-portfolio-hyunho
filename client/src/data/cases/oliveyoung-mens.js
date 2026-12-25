// 올리브영 맨즈에딧 UX 개선 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/oliveyoung-mens.pdf, 25장), projects.js 카드.
// 구성은 발표 덱 순서(SERVICE OVERVIEW에서 SOLUTION 03까지)와 덱 배치(#F5F5F5 장에 왼쪽 정렬, 영문 대문자 머리말, 올리브 그린 표지와 끝 장)를 따른다.
// 장 그림은 덱 원본 장 17장을 1920x1080으로 그대로 실었다(s/sNN.webp). 뺀 장: 표지(학번과 이름), 3장과 5~7장(회사 매출과 수익 구조), 17~18장 페르소나(인물 사진 출처 미확인), 25장 감사 장.
// 배포된 앱이 없어 녹화 영상은 없다.
// 카드와 PDF에 내 역할이 적혀 있지 않아 역할 줄을 넣지 않았다. 팀원 이름과 학번, 인터뷰 참여자 이름은 넣지 않는다. 인터뷰 인용은 PDF 원문 그대로.
// theme 출처: 피그마 Portfolio 파일 정리본 "올리브영 맨즈에딧 UX 개선" 구역(127:11057) 채우기(장표 바탕 #F5F5F5 20장, 올리브 그린 #82DC28, 글자 #2D2D2D와 #1A1A1A. 검사 기준상 #2D2D2D는 회색으로 잡혀 #1A1A1A를 글자색으로 썼다),
// 제목 글꼴은 장표 제목에 쓴 Pretendard 700. 피부 고민 아이콘은 개선 화면의 icon row(건조함, 여드름, 기름진 얼굴, 모공)를 SVG로 내보냈다.
// 올리브영 로고는 회사 상표라 넣지 않았다.
// 표지 화면 fig-home, fig-search, fig-result는 같은 구역의 mockup 프레임(1176:240371, 1176:240277, 1176:240411)을 주석 없이 내보냈다. crop-s* 그림은 개선 전후 화면에서 바뀐 부분만 잘랐다.
const i = (n, w, h, alt) => ({ src: `/case/oliveyoung-mens/${n}.webp`, w, h, alt })
const ic = (n) => `/case/oliveyoung-mens/icons/${n}.svg`

const s = (n, alt = '') => ({ src: `/case/oliveyoung-mens/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })

export default {
  id: 'oliveyoung-mens',
  brand: '#82DC28',
  theme: {
    page: '#F5F5F5', ink: '#1A1A1A', accent: '#1A1A1A',
    alt: '#82DC28', altInk: '#1A1A1A', altAccent: '#1A1A1A',
    deep: '#1A1A1A', deepInk: '#FFFFFF', deepAccent: '#82DC28',
    band: '#82DC28', bandInk: '#1A1A1A',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.02em' },
    motion: { text: 'mask', media: 'side', stagger: 110, parallax: 0.06, dur: 850 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: '맨즈에딧',
      sub: "올리브영 앱 남성 그루밍 카테고리 UX 개선",
      layout: 'bleed',
      phones: [
        i('fig-search', 1023, 2271, ''),
        i('fig-home', 1023, 2271, ''),
        i('fig-result', 1023, 2271, ''),
      ],
    },
    {
      type: 'lead',
      lead: "올리브영 앱 남성 그루밍 카테고리 UX 개선",
      dl: [
        ['기간', '2026'],
        ['형태', '디지털디자인 3 수업 팀 프로젝트, 3명'],
      ],
    },
    {
      type: 'gallery',
      images: [s(2), s(4)],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(8)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(9)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(10)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(11)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(12)],
      cols: 1,
      full: true,
    },
    {
      type: 'voices',
      title: 'IN-DEPTH INTERVIEW',
      quotes: [
        ['사고 싶으면 키워드 중심으로 검색 후 직접가서 구매한다', '앱 이탈 남성'],
        ['내가 원하는 건 어디 있지, 계속 밑으로 내리는데 내가 원하는 카테고리가 어디 있는지 모르겠다', '탐색 실패 남성'],
        ['동생이 직접 앱을 눌러볼 것 같지 않아 진입 자체에서 어려울 것 같다', '대리 구매 여성'],
      ],
    },
    { type: 'gallery', title: '심층 인터뷰 개요와 결과', images: [s(13, '심층 인터뷰 개요와 결과')] },
    {
      type: 'gallery',
      images: [s(14, '어피니티 노트 수집'), s(15, '그룹화')],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(16)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(19)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(20)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(21)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      icon: ic('skin-dry'),
      images: [s(22)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(23)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      icon: ic('skin-pore'),
      images: [s(24)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: '맨즈에딧 UX\u00a0개선',
      dl: [['기간', '2026'], ['팀', '3명']],
      links: [{ label: '발표 자료 PDF', url: '/pdf/oliveyoung-mens.pdf' }],
    },
  ],
}
