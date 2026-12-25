// Return Hound(정산누락 부당환불 감지) 케이스 스터디 원고 v2. 출처: 발표 PDF(public/pdf/settlement.pdf, 15장), projects.js 카드.
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/settlement/s/sNN.webp). 팀원 이름이 적힌 14장(팀)은 뺐고 1장과 15장 위쪽 팀원 이름 줄은 가렸다.
// 출처가 적히지 않은 4장 숫자는 쓰지 않아 4장도 뺐다. 공개 서비스 주소가 없어 영상은 없다.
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
      sub: '쿠팡과 스마트스토어 판매자가 못 받은 정산금을 AI가 찾아 회수하는 서비스',
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: '판매자가 놓친 정산금과 부당 환불을 AI가 찾아내고 증빙 수집부터 소명서 작성과 환급 요청까지 이어 주는 서비스를 설계했습니다.',
      body: ['판매자는 정산 누락과 부당 환불이 생겨도 거래량이 많고 시간이 부족해 직접 확인하기 어렵고, 알아도 이의 제기 절차가 복잡해 대부분 포기합니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '2026 Station C 아이디에이션 캠프 팀 프로젝트, 6명'],
        ['내 역할', 'UX 설계와 개발, 사업 전략'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Market Background',
      title: '국내 이커머스 거래액은 5년 만에 2배가 됐습니다',
      body: ['거래가 늘수록 판매자 혼자 정산 오류와 부당 환불을 막기 어려워집니다.'],
      images: [s(2, '이커머스 시장 배경'), s(3, '판매자 혼자 막을 수 없는 이유')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'User Research',
      title: '판매자 커뮤니티에서 정산과 환불 불만을 모았습니다',
      body: [
        '쿠팡 피해 사례를 모은 신고센터에 접수된 131건 가운데 판매자 신고는 13%였습니다.',
        '판매자는 과도한 수수료와 환불 강요, 대금 지급 지연을 문제로 들었습니다.',
      ],
      images: [s(5, '소상공인 커뮤니티 이슈 분석')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Pivot',
      title: '판매자는 돈보다 시간을 더 아까워했습니다',
      body: ['정산 이상을 찾아도 증빙 준비와 고객센터 문의, 이의 제기가 복잡해 대부분 포기합니다. 그래서 방향을 AI 자동 탐지와 자동 소명, 원클릭 환급 요청으로 바꿨습니다.'],
      images: [s(6, '방향성 수정')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'AI Strategy',
      title: 'AI는 탐지와 판단, 제출까지 맡습니다',
      body: ['서비스 이용자 전체의 환불과 반품 패턴에서 새 피해 유형을 찾고, 정산 데이터를 주기적으로 검진해 손실 가능성을 알려 줍니다. 판매자는 결과만 확인합니다.'],
      images: [s(7, 'AI 전략'), s(8, '경쟁사 분석')],
      cols: 2,
    },
    {
      type: 'split',
      kicker: 'Prototype',
      title: '정산 엑셀 파일 하나만 올리면 됩니다',
      body: ['AI가 정산 엑셀 파일의 데이터와 환불 내역을 분석해 정산 누락과 부당 환불 사례를 찾고, 클레임 작성과 제출을 돕습니다.'],
      media: { screen: s(9, '모바일 프로토타입') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Dashboard',
      title: '찾은 금액과 환급 요청을 한 화면에서 봅니다',
      body: ['이번 달 찾은 금액과 월별 회수, 플랫폼별 정산 분석 결과를 모았고 환급 요청과 위험 고객 화면으로 바로 넘어갑니다.'],
      media: { photo: i('status-zoom', 1300, 1320, '이번 달 찾은 금액과 환급 요청 버튼') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Desktop',
      title: '데스크톱에서는 환급 요청과 위험 고객까지 이어 봅니다',
      body: ['회수 현황 옆에 환급 요청 목록과 위험 고객 점수를 두었습니다.'],
      images: [s(10, '데스크톱 프로토타입')],
      cols: 1,
      full: true,
    },
    {
      // 발표 덱 11장(수익 구조)을 그림 대신 스크롤 장면으로 옮겼다. 글과 숫자는 덱 원문 기준.
      type: 'flowscene',
      kicker: 'Business Model',
      title: '회수에 성공했을 때만 수수료 15%를 받습니다',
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
      steps: [
        { title: '판매자가 환급을 조회합니다', body: '정산 파일을 올리면 AI가 데이터를 열람하고 수집합니다.' },
        { title: '못 받은 정산금을 클레임으로 냅니다', body: 'Return Hound가 플랫폼에 미정산 클레임을 제출합니다.' },
        { title: '플랫폼이 환급을 처리합니다', body: '쿠팡과 네이버 스토어에서 놓친 정산금이 돌아옵니다.' },
        { title: '회수한 돈의 85%를 돌려줍니다', body: '환급금에서 성공 수수료를 뺀 금액을 판매자에게 지급합니다.' },
        { title: '회수하지 못하면 수수료도 없습니다', body: '성공했을 때만 15%를 받고, 처음 3번은 무료입니다.' },
      ],
    },
    {
      type: 'gallery',
      kicker: 'Marketing',
      title: '문제 해결 콘텐츠로 판매자에게 알립니다',
      body: ['인스타그램과 유튜브 협찬으로 문제 해결 중심 콘텐츠를 알립니다.'],
      images: [s(12, '마케팅 전략')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Vision',
      title: '정산 누락 탐지에서 통합 정산 플랫폼으로 넓힙니다',
      body: ['숨은 정산금 회수에서 시작해 모든 정산 업무 자동화, 글로벌 B2B SaaS 순서로 키웁니다.'],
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
      body: ['정산 누락과 부당 환불을 감지해 클레임을 제출하는 AI 서비스 디자인'],
      dl: [['기간', '2026'], ['팀', '6명'], ['행사', '2026 Station C 아이디에이션 캠프']],
      links,
    },
  ],
}
