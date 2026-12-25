// Return Hound(정산누락 부당환불 감지) 케이스 스터디 원고 v2. 출처: 발표 PDF(public/pdf/settlement.pdf, 15장), projects.js 카드.
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/settlement/s/sNN.webp). 팀원 이름이 적힌 14장(팀)은 뺐고 1장과 15장 위쪽 팀원 이름 줄은 가렸다.
// 출처가 적히지 않은 4장 숫자는 쓰지 않아 4장도 뺐다. 배포한 웹은 Live Demo 블록에 끼운다.
// 덱 배치: 전 장 검정 바탕(#141416), 왼쪽 정렬, 제목 위 노란 영문 소제목(kicker는 덱 그대로, 대소문자만 다듬음), 노란 로고와 강조.
const i = (n, w, h, alt) => ({ src: `/case/settlement/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/settlement/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const links = [{ label: '발표 자료 PDF', url: '/pdf/settlement.pdf' }]

export default {
  id: 'settlement',
  brand: '#8A6800',
  // theme 출처: 발표 PDF 픽셀 대표색(바탕 #141416, RETURN HOUND 로고 노랑 #F4C418, 면 #1F1F23). 로고는 PDF 1장의 로고를 잘라 배경을 투명하게 만들었다.
  // PDF 글꼴은 Type3로 묻혀 이름이 남지 않았고, 한글 제목 모양이 Pretendard와 같아 Pretendard Variable을 쓴다.
  theme: {
    page: '#141416', ink: '#FFFFFF', accent: '#F4C418',
    alt: '#1F1F23', altInk: '#FFFFFF', altAccent: '#F4C418',
    deep: '#000000', deepInk: '#FFFFFF', deepAccent: '#F4C418',
    band: '#F4C418', bandInk: '#141416',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'flat',
    layout: 'left',
    motion: { text: 'rise', media: 'iris', stagger: 100, parallax: 0.06, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/settlement/icons/logo.png',
      logoTitle: true,
      title: 'Return Hound',
      sub: "쿠팡과 스마트스토어 판매자의 정산 누락과 부당환불을 AI가 탐지하고 클레임을 대신 제출하는 정산 회수 서비스",
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: "판매자는 정산 누락과 부당 환불이 생겨도 거래량이 많고 시간이 부족해 직접 확인하기 어렵고, 알아도 증빙 준비와 이의제기 절차가 복잡해 대부분 포기합니다. AI가 정산 데이터를 분석해 누락 가능성이 있는 거래를 찾고, 증빙 수집부터 소명서 작성과 환급 요청까지 이어 주는 서비스를 설계했습니다.",
      dl: [
        ['기간', '2026'],
        ['형태', '2026 Station C 아이디에이션 캠프 팀 프로젝트, 6명'],
        ['내 역할', 'UX 설계와 개발, 사업 전략'],
      ],
      links,
    },
    {
      type: 'gallery',
      images: [s(2, '이커머스 시장 배경'), s(3, '판매자 혼자 막을 수 없는 이유')],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(5, '소상공인 커뮤니티 이슈 분석')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(6, '방향성 수정')],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(7, 'AI 전략'), s(8, '경쟁사 분석')],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Prototype',
      media: { screen: s(9, '모바일 프로토타입') },
    },
    {
      type: 'gallery',
      title: 'Live Demo',
      images: [i('live', 2400, 1500, 'Return Hound 웹')],
      cols: 1,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Dashboard',
      media: { photo: i('status-zoom', 1300, 1320, '이번 달 찾은 금액과 환급 요청 버튼') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(10, '데스크톱 프로토타입')],
      cols: 1,
      full: true,
    },
    {
      // 발표 덱 11장(수익 구조)을 그림 대신 스크롤 장면으로 옮겼다. 글과 숫자는 덱 원문 기준.
      type: 'flowscene',
      kicker: 'Business Model',
      title: '회수된 환급액의 15% 수수료',
      alt: '판매자가 환급을 조회하면 Return Hound가 플랫폼에 클레임을 내고, 회수한 돈의 85%를 판매자에게 돌려주는 흐름',
      view: '30 100 940 620',
      nodes: [
        { x: 120, y: 190, label: '판매자', at: 0 },
        { x: 500, y: 178, img: '/case/settlement/icons/logo.png', w: 290, h: 46, sub: '정산 파일 열람', subGap: 62, at: 1 },
        { x: 875, y: 190, label: '플랫폼', sub: '쿠팡, 네이버 스토어', subGap: -56, at: 2 },
      ],
      paths: ['M195 178 L335 178', 'M665 178 L790 178', 'M875 225 L875 540 L640 540', 'M360 540 L120 540 L120 225'],
      split: [0.85, 0.15],
      ring: { x: 500, y: 540, r: 98, big: '85%', sub: '판매자 몫', side: '수수료 15%' },
      steps: [{ title: '환급 조회' }, { title: '미정산 클레임' }, { title: '환급 처리' }, { title: '환급금 지급 (85%)' }, { title: '성공 수수료 15% 차감' }],
    },
    {
      type: 'gallery',
      images: [s(12, '마케팅 전략')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(13, '비전')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'Key Takeaway',
      title: '정산 검수는 자동으로, 손실 회수는 확실하게',
      images: [s(15, '맺음 장')],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'Return Hound',
      dl: [['기간', '2026'], ['팀', '6명'], ['행사', '2026 Station C 아이디에이션 캠프']],
      links,
    },
  ],
}
