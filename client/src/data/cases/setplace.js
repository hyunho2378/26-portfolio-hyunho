// Setplace 케이스 스터디 원고 v2. 출처: 발표 PDF(public/pdf/setplace.pdf, 20장. 원본 폴더 데스크톱 06. 공모전/13. 울림), projects.js 카드.
// 장 그림은 PDF를 1920x1080으로 그대로 구워 싣는다(public/case/setplace/s/sNN.webp). 얼굴과 이름이 있는 19장(팀)은 뺐고, 표지 장의 팀 이름은 가렸다.
// 덱 배치: 흰 바탕과 남색 장(#131E53)을 섞고 왼쪽 정렬, 제목 위 영문 소제목(kicker는 덱 그대로), 파랑 #3F58D4 강조.
// 영상: 공개 서비스(setplace-app.vercel.app)를 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11.). 서비스 화면 장(11~13장)은 같은 화면이 영상에 나와 뺐다. 팀명과 수상은 넣지 않는다.
const s = (n, alt = '') => ({ src: `/case/setplace/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const v = (n, alt) => ({ src: `/case/setplace/v/${n}.webp`, video: `/case/setplace/v/${n}.mp4`, w: 780, h: 1688, alt })
const links = [{ label: '서비스 열기', url: 'https://setplace-app.vercel.app' }]

export default {
  id: 'setplace',
  brand: '#435BD1',
  // theme 출처: 발표 PDF 픽셀 대표색(흰 바탕, 남색 장 #131E53, 파랑 #3F58D4)과 setplace-app client/src/cc/tokens.css(브랜드 #3F58D4, 옅은 브랜드 #E3EEFF, 글자 #111111).
  // 제목 서체는 DESIGN.md와 tokens.css의 Pretendard, 로고는 client/public/setplace-logo.svg.
  theme: {
    page: '#FFFFFF', ink: '#111111', accent: '#3F58D4',
    alt: '#3F58D4', altInk: '#FFFFFF', altAccent: '#E3EEFF',
    deep: '#131E53', deepInk: '#FFFFFF', deepAccent: '#E3EEFF',
    band: '#3F58D4', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'panel',
    layout: 'left',
    motion: { text: 'mask', media: 'curtain', stagger: 110, parallax: 0.05, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/setplace/icons/logo.svg',
      logoTitle: true,
      title: 'Setplace',
      sub: '첫 직장이 시작되는 강원, 받을 혜택은 입사 첫날 알려 드립니다',
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: '회사가 채용공고에 링크 하나를 붙이면 강원 중소기업에 입사한 청년이 받을 혜택과 신청 시점, 동네 정보를 한 번에 봅니다.',
      body: ['청년은 받을 돈을 몰라서 놓치고, 회사는 신입이 일찍 나가 장려금을 놓칩니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '창업 아이디어 경진대회 출품, 2명'],
        ['내 역할', '공동창업자로 서비스 기획과 UX/UI 디자인'],
        ['개발', 'AI 개발과 웹 서비스 배포'],
      ],
      links,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Background',
      title: '춘천 중소기업 첫 직장에는 청년이 받을 돈이 있습니다',
      body: ['장려금 참여 회사에 정규직으로 2년 다니면 최대 480만 원, 다른 혜택까지 합치면 최대 760만 원입니다.'],
      images: [s(3, '질문 장')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'DESK RESEARCH',
      title: '청년 혜택은 신청처와 시기가 모두 다릅니다',
      body: [
        '고용노동부 근속 인센티브와 춘천시 복리후생 지원, 강원특별자치도 디딤돌 적금은 안내하는 곳과 신청 시기가 모두 다릅니다.',
        '회사도 신입이 6개월 안에 나가면 720만 원의 장려금을 받지 못하고, 재학생 설문에서는 117명 중 106명이 춘천 입사 혜택을 하나도 몰랐습니다.',
      ],
      images: [s(4, '강원 청년의 지역 이탈'), s(5, '혜택 안내'), s(6, '신입 퇴사와 장려금'), s(7, '재학생 설문')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'SOLUTION',
      title: '채용공고에 링크 하나를 붙이면 청년이 혜택과 동네를 봅니다',
      body: ['청년은 앱 설치와 로그인 없이 링크를 열고, 지원 전과 입사 직후, 근속 시점마다 필요한 정보를 받습니다.'],
      images: [s(8, '문제 정의'), s(9, '공고에서 신청까지'), s(10, '입사 시점별 정보')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      kicker: 'SERVICE SCREENS',
      title: '첫 화면에서 물으면 공식 원문과 함께 답합니다',
      body: ['춘천에서 첫 출근하면 받을 수 있는 혜택을 물으면 지원 사업 안내와 조건, 공식 원문 링크를 한 답에 묶어 보여 줍니다.'],
      media: { phone: v('ask', '혜택 질문하기, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Benefits',
      title: '혜택마다 조건과 신청 시점을 함께 보여 줍니다',
      body: ['지원 내용과 확인할 조건 옆에 고용24 공식 원문 링크와 최종 확인일을 붙였습니다.', '입사 후 6개월부터 24개월까지 6개월 간격으로 확인할 혜택을 정리했습니다.'],
      media: { phone: v('benefits', '내 혜택과 신청 일정, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      kicker: 'Checklist',
      title: '첫 출근 전 확인 목록을 하나씩 체크합니다',
      body: ['근무지 주변 지도에서 필요한 장소를 고르고, 출근 시간과 연락 방법을 비롯해 준비물과 서류, 출근 경로까지 확인합니다.'],
      media: { phone: v('near', '근무지 주변과 첫 출근 체크리스트, 실제 서비스 녹화') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Company Data',
      title: '춘천시 공개 기업 기록 1,771건을 찾아봅니다',
      body: ['산업단지 입주기업과 제조업 공장, 건설업 현황을 지도와 목록으로 보고 공식 원문으로 넘어갑니다.'],
      media: { phone: v('map', '기업 지도와 공개 원문, 실제 서비스 녹화') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Business Model',
      title: '회사는 장려금을 지키려고 신입 1명당 30만 원을 냅니다',
      body: ['청년은 무료로 쓰고 회사는 입사 1개월 뒤 결제합니다. 첫 신입은 무료이고 7개월 안에 혜택 신청이 0건이면 환불합니다.'],
      images: [s(14, '수익 구조'), s(15, '가격')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'MARKET SIZE',
      title: '389억 원의 장려금 참여 기업부터 공략합니다',
      body: ['Setplace는 정부 정보를 대체하지 않고 청년이 이미 보는 문서에 연결하며, 매출 목표는 2027년 0.45억 원에서 2029년 15억 원입니다.'],
      images: [s(16, '시장 규모'), s(17, '경쟁 비교'), s(18, '매출 계획')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Expansion',
      title: '강원에는 이미 청년이 받을 혜택이 있습니다',
      images: [s(20, '맺음 장')],
      cols: 1,
    },
    {
      type: 'credits',
      title: 'Setplace',
      body: ['강원 중소기업 신입 청년의 혜택과 동네 정보를 채용공고 링크 하나로 전하는 서비스'],
      dl: [['기간', '2026'], ['팀', '2명'], ['출품', '한림대학교 경영대학 학술제 울림 창업 아이디어 경진대회']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/setplace.pdf' }],
    },
  ],
}
