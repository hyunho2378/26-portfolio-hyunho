// Return Hound(정산누락 부당환불 감지) 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/settlement.pdf, 15쪽).
// 공개 서비스 주소가 없어 PDF의 프로토타입 화면을 잘라 썼다. 팀원 이름과 팀명은 넣지 않는다. 출처가 적히지 않은 PDF 4쪽 숫자는 쓰지 않았다.
const i = (n, w, h, alt) => ({ src: `/case/settlement/${n}.webp`, w, h, alt })

export default {
  id: 'settlement',
  brand: '#8A6800',
  // theme 출처: 발표 PDF 1쪽 픽셀 대표색(바탕 #131316, RETURN HOUND 로고 노랑 #F4C418)과 프로토타입 화면 면 #1F1F23. 로고는 PDF 1쪽의 로고를 그대로 잘라 배경을 투명하게 만들었다.
  // PDF 글꼴은 Type3로 묻혀 이름이 남지 않았고, 한글 제목 모양이 Pretendard와 같아 Pretendard Variable을 쓴다.
  theme: {
    page: '#131316', ink: '#FFFFFF', accent: '#F4C418',
    alt: '#F4C418', altInk: '#131316', altAccent: '#131316',
    deep: '#1F1F23', deepInk: '#FFFFFF', deepAccent: '#F4C418',
    band: '#F4C418', bandInk: '#131316',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'bezel',
    motion: { text: 'rise', media: 'iris', stagger: 100, parallax: 0.08, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      layout: 'fan',
      logo: '/case/settlement/icons/logo.png',
      logoTitle: true,
      title: 'Return Hound',
      sub: '쿠팡과 스마트스토어 판매자가 못 받은 정산금을 AI가 찾아 회수하는 서비스',
      phones: [
        i('mobile-landing', 910, 1630, ''),
        i('mobile-status', 650, 1330, ''),
        i('mobile-upload', 730, 1480, ''),
      ],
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
      links: [{ label: '발표 자료 PDF', url: '/pdf/settlement.pdf' }],
    },
    {
      type: 'split',
      bg: 'alt',
      title: '판매자 커뮤니티에서 정산과 환불 불만을 모았습니다',
      body: [
        '쿠팡 피해 사례를 모은 신고센터에 접수된 131건 가운데 판매자 신고는 13%였습니다.',
        '판매자는 과도한 수수료와 환불 강요, 대금 지급 지연을 문제로 들었습니다.',
      ],
      media: { photo: i('seller-post', 1450, 1060, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: '판매자는 돈보다 시간을 더 아까워했습니다',
      body: [
        '정산 이상을 찾아도 증빙 준비와 고객센터 문의, 이의 제기가 복잡해 대부분 포기합니다.',
        '그래서 방향을 AI 자동 탐지와 자동 소명, 원클릭 환급 요청으로 바꿨습니다.',
      ],
      media: { photo: i('pivot', 2400, 1065, '') },
    },
    {
      type: 'split',
      title: '정산 엑셀 파일 하나만 올리면 됩니다',
      body: ['AI가 정산 데이터와 환불 내역을 분석해 정산 누락과 부당 환불 사례를 찾습니다.'],
      media: { photo: i('upload-zoom', 1460, 1520, '정산 파일을 고르는 화면') },
    },
    {
      type: 'split',
      side: 'r',
      title: '찾은 금액과 환급 요청을 한 화면에서 봅니다',
      body: ['이번 달 찾은 금액과 월별 회수, 플랫폼별 정산 분석 결과를 모았고 환급 요청과 위험 고객 화면으로 바로 넘어갑니다.'],
      media: { photo: i('status-zoom', 1300, 1320, '이번 달 찾은 금액과 환급 요청 버튼') },
    },
    {
      type: 'band',
      tone: 'dark',
      title: '데스크톱에서는 환급 요청과 위험 고객까지 이어 봅니다',
      body: ['회수 현황 옆에 환급 요청 목록과 위험 고객 점수를 두어 판매자는 결과만 확인합니다.'],
      screens: [i('desktop', 2400, 1041, '')],
    },
    {
      type: 'split',
      title: 'AI는 탐지와 판단, 제출까지 맡습니다',
      body: ['서비스 이용자 전체의 환불과 반품 패턴에서 새 피해 유형을 찾고, 정산 데이터를 주기적으로 검진해 손실 가능성을 알려 줍니다.'],
      media: { photo: i('ai-strategy', 2400, 727, '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '회수에 성공했을 때만 수수료 15%를 받습니다',
      body: ['판매자는 처음 3번을 무료로 쓰고, 환급금의 85%를 돌려받습니다.'],
      cols: 1,
      full: true,
      images: [i('model', 2400, 1176, '회수 수수료 15%와 환급금 85% 배분')],
    },
    {
      type: 'split',
      side: 'r',
      title: '인스타그램 광고로 판매자에게 먼저 다가갑니다',
      body: ['문제 해결 중심 콘텐츠로 정산 누락을 알리고 처음 3회 무료 사용을 앞에 내세웠습니다.'],
      media: { photo: i('instagram-ad', 940, 1700, '') },
    },
    {
      type: 'credits',
      title: 'Return Hound',
      body: ['정산 누락과 부당 환불을 감지해 클레임을 제출하는 AI 서비스 디자인'],
      dl: [['기간', '2026'], ['팀', '6명'], ['행사', '2026 Station C 아이디에이션 캠프']],
      links: [{ label: '발표 자료 PDF', url: '/pdf/settlement.pdf' }],
    },
  ],
}
