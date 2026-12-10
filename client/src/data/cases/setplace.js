// Setplace 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/setplace.pdf, 20쪽), 이전 원고(03. 케이스 스터디/_원고/13_Setplace.md)와
// 재제작2 구성안, 공개 서비스 setplace-app.vercel.app 캡처(2026. 12. 10.), 작품 폴더 setplace/public/img의 실제 화면과 공고 캡처. 팀명과 수상은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/setplace/${n}.webp`, w, h, alt })
const L = [780, 1688]
const links = [{ label: '서비스 열기', url: 'https://setplace-app.vercel.app' }]

export default {
  id: 'setplace',
  brand: '#435BD1',
  // theme 출처: setplace-app client/src/cc/tokens.css(바탕 --ui-page #F2F7FF, 글자 #111111, 브랜드 #3F58D4, 옅은 브랜드 #E3EEFF, 지역 강조 #F4B400)와
  // 배포 CSS의 짙은 남색 #0F1E2C. 제목 서체는 DESIGN.md와 tokens.css의 Pretendard, 로고는 client/public/setplace-logo.svg.
  theme: {
    page: '#F2F7FF', ink: '#111111', accent: '#3F58D4',
    alt: '#3F58D4', altInk: '#FFFFFF', altAccent: '#E3EEFF',
    deep: '#0F1E2C', deepInk: '#FFFFFF', deepAccent: '#F4B400',
    band: '#3F58D4', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css'] },
    device: 'panel',
    motion: { text: 'mask', media: 'rise', stagger: 110, parallax: 0.06, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/setplace/icons/logo.svg',
      logoTitle: true,
      title: 'Setplace',
      sub: '첫 직장이 시작되는 강원, 받을 혜택은 입사 첫날 알려 드립니다',
      layout: 'row',
      phones: [
        i('live-neighborhood', ...L, ''),
        i('live-home', ...L, ''),
        i('live-companies', ...L, ''),
      ],
    },
    {
      type: 'lead',
      lead: '회사가 채용공고에 링크 하나를 붙이면 강원 중소기업에 입사한 청년이 받을 혜택과 신청 시점, 동네 정보를 한 번에 봅니다.',
      body: ['한림대학교 재학생 117명 가운데 106명이 춘천 입사 혜택을 하나도 몰랐습니다. 출처: 재학생 온라인 설문(2026. 10. 17.~18.)'],
      dl: [
        ['기간', '2026'],
        ['형태', '창업 아이디어 경진대회 출품, 2명'],
        ['내 역할', '공동창업자로 서비스 기획과 UX/UI 디자인'],
        ['개발', 'AI 개발과 웹 서비스 배포'],
      ],
      links,
    },
    {
      type: 'split',
      title: '청년 혜택은 기관마다 다른 공고 속에 있습니다',
      body: [
        '고용노동부 근속 인센티브와 춘천시 복리후생 지원, 강원특별자치도 디딤돌 적금은 안내하는 곳과 신청 시기가 모두 다릅니다.',
        '세 혜택을 모두 받으면 최대 760만 원입니다. 출처: 고용노동부와 춘천시, 강원특별자치도 2026년 사업 안내',
      ],
      media: { photo: i('notice-chuncheon', 1150, 278, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: '회사는 신입이 일찍 나가면 장려금을 받지 못합니다',
      body: [
        '장려금은 청년 1명당 1년 최대 720만 원이고 6개월 이상 고용해야 나옵니다. 출처: 고용노동부 2026 청년일자리도약장려금 안내(복지로, 2026. 3. 27.)',
        '신입 퇴사를 겪은 중소기업 인사담당자의 87.2%가 주로 6개월 안에 나간다고 답했습니다. 출처: 잡코리아 중소기업 인사담당자 746명 조사(2016)',
      ],
      media: { photo: i('notice-work24', 1080, 745, '') },
    },
    {
      type: 'band',
      tone: 'brand',
      statement: true,
      lead: '청년은 혜택을 놓치고 회사는 장려금을 놓칩니다.',
      body: ['혜택은 채용공고에도 입사 안내에도 없어서 알려 주는 곳이 없는 채로 입사 첫날을 맞습니다.'],
    },
    {
      type: 'gallery',
      title: '회사가 공고에 링크를 붙이면 청년이 입사 시점마다 혜택을 확인합니다',
      body: ['청년은 앱 설치와 로그인 없이 링크를 열고, 근속 시점이 되면 공식 원문 링크로 가서 신청합니다.'],
      cols: 1,
      full: true,
      images: [i('steps', 2400, 347, '공고에서 신청까지')],
    },
    {
      type: 'split',
      bg: 'alt',
      title: '혜택마다 조건과 신청 시점을 함께 보여 줍니다',
      body: ['지원 내용과 확인할 조건 옆에 고용24 공식 원문 링크와 최종 확인일을 붙였습니다.', '입사 후 6개월부터 24개월까지 6개월 간격으로 확인할 혜택을 정리했습니다.'],
      media: { pair: [i('live-benefits', ...L, ''), i('live-timeline', ...L, '')], labels: ['내 혜택', '신청 일정'] },
    },
    {
      type: 'split',
      title: '첫 출근 전 확인 목록을 하나씩 체크합니다',
      body: ['출근 시간과 연락 방법을 비롯해 준비물과 서류, 출근 경로까지 확인합니다.'],
      media: { pair: [i('live-first0', ...L, ''), i('live-first5', ...L, '')], labels: ['체크 전', '모두 확인'] },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '근로 질문 답변에는 공식 출처가 붙습니다',
      body: ['계약서와 월급, 연차 같은 21개 주제를 공식 원문과 확인일을 붙여 답합니다.'],
      media: { pair: [i('s-ask', ...L, ''), i('s-labor', ...L, '')], labels: ['혜택 질문', '근로 질문'] },
    },
    {
      type: 'split',
      title: '춘천시 공개 기업 기록 1,771건을 찾아봅니다',
      body: ['청년은 근무지 주변 생활 정보와 회사 위치를 같은 지도에서 확인합니다.'],
      media: { photo: i('company-map', 692, 884, '춘천 기업 위치 지도') },
    },
    {
      type: 'gallery',
      title: '회사는 장려금을 지키려고 신입 1명당 30만 원을 냅니다',
      body: ['청년은 무료로 쓰고 회사는 입사 1개월 뒤 결제합니다. 첫 신입은 무료이고 7개월 안에 혜택 신청이 0건이면 환불합니다.'],
      cols: 1,
      images: [i('model', 2400, 1172, '')],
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
