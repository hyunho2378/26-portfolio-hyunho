// 강릉페이 케이스 스터디 원고 v4. 출처: 발표 PDF(public/pdf/gangneung-pay.pdf, 23장. 원본: 데스크톱 01. 26-1학기/02.교과목/03. UX 디자인/텀 프로젝트/강릉페이 UX 개선_마카모예 (1).pdf와 같은 덱),
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/gangneung-pay/s/sNN.webp). 영상과 질의응답만 있는 22~23장, 글만 있는 16장은 뺐다.
// 덱 배치: 흰 바탕, 왼쪽 정렬, 제목 위 영문 소제목(kicker는 덱 그대로), 파란 붓 자국과 파란 면 장(#4B82DF). 표지 장의 팀원 이름은 가렸다.
// 영상: 배포 프로토타입(gangneung-pay.vercel.app)을 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.).
const s = (n, alt = '') => ({ src: `/case/gangneung-pay/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt) => ({ src: `/case/gangneung-pay/v/${n}.webp`, video: `/case/gangneung-pay/v/${n}.mp4`, w: 780, h: 1688, alt })
const links = [
  { label: 'iOS 프로토타입', url: 'https://gangneung-pay.vercel.app/' },
  { label: 'Android 프로토타입', url: 'https://gangneung-pay-android.vercel.app/' },
]

export default {
  id: 'gangneung-pay',
  brand: '#1E4EDC',
  // theme 출처: 발표 PDF 픽셀 대표색(흰 바탕, 붓 자국과 면 파랑 #4B82DF)과 배포 프로토타입 CSS(주 파랑 #1B4FD8, 글자 #111827).
  // 덱 파랑 #4B82DF 위 흰 글자는 대비가 4.5에 못 미쳐 파란 면 장의 글자는 #111827로 둔다. 제목 서체는 프로토타입 CSS의 Noto Sans KR, 로고는 프로토타입 favicon.svg.
  theme: {
    page: '#FFFFFF', ink: '#111827', accent: '#1B4FD8',
    alt: '#4B82DF', altInk: '#111827', altAccent: '#111827',
    deep: '#111827', deepInk: '#FFFFFF', deepAccent: '#93C5FD',
    band: '#4B82DF', bandInk: '#111827',
    font: { title: "'Noto Sans KR', sans-serif", titleWeight: 700, titleTrack: '-0.03em', css: ['https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@500;700&display=swap'] },
    device: 'flat',
    layout: 'left',
    motion: { text: 'rise', media: 'wipe', stagger: 110, parallax: 0.04, dur: 850 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/gangneung-pay/icons/logo.svg',
      title: '강릉페이',
      sub: '강릉 시민의 로컬 결제 경험 개선 프로젝트',
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: '충전은 쉬운데 잔액과 환불을 찾기 어려운 지역화폐 앱을 내 돈의 흐름이 보이는 앱으로 다시 설계했습니다.',
      body: [
        '강릉페이는 강릉시가 운영하는 충전식 선불카드 앱이고, 강릉 가맹점에서 결제하면 결제액의 10%를 캐시백으로 돌려받습니다.',
        '같은 디자인 시스템으로 iOS와 Android 프로토타입을 만들어 웹 주소로 바로 열립니다.',
      ],
      dl: [
        ['기간', '2026. 3.~2026. 6.'],
        ['팀', 'UX 디자인 수업 팀 프로젝트, 6명'],
        ['내 역할', 'UX 리서치와 UI 디자인, 프런트엔드 개발'],
        ['기여', 'UX 리서치 60%, UI 디자인 85%, 프런트엔드 100%'],
        ['검토', '강릉시청과 운영대행사 코나아이 실무진'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'BACKGROUND',
      title: '조사 2주 차에 앱이 전면 리뉴얼됐습니다',
      body: ['리뉴얼된 앱을 다시 진단해 업데이트 뒤에도 남은 문제를 찾는 쪽으로 방향을 바꾸고 더블 다이아몬드 순서로 진행했습니다.'],
      images: [s(2, '프로젝트 배경과 목적'), s(3, '더블 다이아몬드 프로세스')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'RESEARCH SYNTHESIS',
      title: '리뉴얼 뒤에도 환불은 숨어 있었습니다',
      body: [
        '온라인 설문 68명과 심층 인터뷰 6명, 맥락적 관찰 4명과 상인 인터뷰 2명을 진행했습니다.',
        '관찰 참여자 4명 모두 환불 메뉴를 찾지 못했고, 환불 신청은 큰 글씨 모드 설정 아래에서만 보였습니다.',
      ],
      images: [s(4, '조사 대상과 방법'), s(5, '사용자 설문조사'), s(6, '심층 인터뷰'), s(7, '어피니티 패턴과 리뉴얼 사후 진단')],
      cols: 2,
    },
    {
      type: 'band',
      tone: 'brand',
      statement: true,
      lead: '혜택보다 불편이 커지는 순간 사용자는 떠납니다.',
      body: ['사용자는 앱을 결제보다 캐시백 잔액을 확인하는 데 썼습니다.'],
    },
    {
      type: 'gallery',
      kicker: 'Persona',
      title: '53세 주부가 막히는 장면을 설계 기준으로 삼았습니다',
      body: ['강릉에서 20년 산 대표 사용자의 말로 인터뷰와 관찰에서 모은 장면을 다시 쓰고, 인사이트를 Must와 Should, Recommend로 나눴습니다.'],
      images: [s(9, '퍼소나'), s(8, '인사이트 도출')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'UX STRATEGY',
      title: '내 돈이 내 편인 앱을 방향으로 정했습니다',
      body: ['비금융 기능을 홈에서 덜어내고 숨어 있던 환불을 충전과 같은 자리에 둡니다. 잔액과 캐시백은 월별로 나눠 보여 줍니다.'],
      images: [s(10, '디자인 방향'), s(11, 'UX 전략')],
      cols: 2,
    },
    {
      type: 'split',
      kicker: 'PROTOTYPE',
      title: '메뉴를 홈과 결제 매장, 이용내역과 혜택, MY로 나눴습니다',
      body: ['홈에서 아래 탭을 차례로 눌러 결제 매장과 이용내역, 지원금과 혜택, MY 화면으로 넘어갑니다.'],
      media: { phone: v('tabs', '아래 탭 다섯 개를 차례로 누르는 장면, 실제 프로토타입 녹화') },
    },
    {
      type: 'gallery',
      kicker: '01 메인 홈',
      title: '홈에는 돈과 관련된 기능만 남겼습니다',
      body: ['홈을 차지하던 비금융 정보를 지우고 잡색을 빼 파란색 하나로 통일했으며, 잔액 카드에 충전과 환불, QR 결제를 같은 크기로 배치했습니다.'],
      images: [s(12, '메인 홈 개선 전후')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '환불 금액과 조건을 한 화면에 모았습니다',
      body: ['처음 쓰는 사람에게 단계별 안내를 붙이고, 이용내역에서 잔액과 캐시백을 나눴습니다. 환불은 조건을 채운 항목에만 버튼이 눌립니다.'],
      images: [s(13, '코치마크와 이용내역 탭'), s(14, '환불내역과 결제 매장')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: '결제 매장은 지도에서 바로 고릅니다',
      body: ['업종을 누르면 지도와 목록이 바뀌고, 매장을 누르면 위치와 전화, 길 찾기가 열립니다.', '매장 홈페이지 455쪽의 매장 13,021곳을 스크립트로 모아 반영했습니다.'],
      media: { phone: v('store', '업종 고르기와 매장 열기, 실제 프로토타입 녹화') },
    },
    {
      type: 'gallery',
      kicker: 'INFORMATION ARCHITECTURE',
      title: '잔액이 보이는 위젯을 맨 위에 두었습니다',
      body: ['환불은 홈의 잔액 카드와 이용내역 두 곳에서 들어가게 했습니다.'],
      images: [s(15, 'IA 구조 재설계')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'EXPERT REVIEW',
      title: '시청과 운영사, AI 퍼소나로 화면을 확인했습니다',
      body: ['운영대행사 코나아이 실무진과 강릉시청의 피드백을 받고, 53세 주부 퍼소나를 클로드에게 주어 앱을 직접 조작하며 평가하게 했습니다.'],
      images: [s(17, '전문가 평가와 실무 자문'), s(18, 'LLM 퍼소나 사용성 평가')],
      cols: 2,
    },
    {
      type: 'voices',
      title: '사용자 6명이 과업 5개를 모두 완료했습니다',
      body: ['4050 실사용자와 사용을 그만둔 2030, 소상공인까지 6명이 평가에 참여했습니다.'],
      quotes: [
        ['단계별 온보딩 및 코치마크 제공은 매우 효과적인 개선안입니다.', '강릉시청과 코나아이 실무진'],
        ['이전에는 복잡해서 포기했던 환불이나 캐시백 조회를 새 화면에선 헤매지 않고 한눈에 볼 수 있어 아주 편리합니다.', '4050 실사용자'],
        ['화면을 어지럽히던 요소가 사라지고 숫자가 강조되니 금융앱다워졌어요.', '2030 이탈 경험자'],
      ],
    },
    {
      type: 'gallery',
      kicker: 'USABILITY EVALUATION',
      title: '평가 뒤 캐시백 설정 이름을 바꿨습니다',
      body: ['자동 사용이라는 이름이 모호하다는 의견을 받아 자동 충전과 수동 사용으로 고쳤습니다.'],
      images: [s(19, '사용성 평가 결과'), s(20, 'AI 활용 종합')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'iOS와 Android 프로토타입을 웹 주소로 엽니다',
      images: [s(21, '최종 프로토타입')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '강릉페이 UX 개선',
      body: ['리뉴얼된 앱을 다시 진단한 덕분에 환불 위치와 용어처럼 업데이트로도 풀리지 않은 문제에 집중할 수 있었습니다.'],
      dl: [['과목', 'UX 디자인'], ['기간', '2026. 3.~2026. 6.'], ['팀', '6명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/gangneung-pay.pdf' }],
    },
  ],
}
