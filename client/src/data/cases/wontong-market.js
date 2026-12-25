// 원통전통시장 케이스 스터디 원고 v3. 출처: 프로젝트 덱(public/pdf/wontong-market.pdf, 5장) 원본 장을 덱 순서(리서치, 전문가 피드백, 디지털 플랫폼, 오프라인 공간)대로 싣고(public/case/wontong-market/s/sNN.webp),
// 배포 웹(wontongtraditionalmarket2025.figma.site)을 1440 폭과 390 폭에서 직접 조작하며 녹화(2026. 12. 11., v/rec-*), 마스코트 원본(통통이 PNG), 현장 인터뷰 원문(수업 발표 자료 「원통시장 살리기 대작전!」, 2025. 12.).
// 배치는 덱을 따른다: 덱 바탕 회청색(#E0E6E5)을 페이지 바탕으로, 리서치 장의 가운데 정렬 제목, 덱의 영문 머리말(kicker). 표지 로고와 기기 그림은 덱 1장에서 잘랐다(144dpi).
// 팀원 이름과 팀명은 넣지 않는다. 웹 안의 상점과 입구 사진은 생성 이미지라 웹 화면 안에서만 보인다.
// theme 출처: 덱 픽셀(바탕 #E0E6E5, 카드 #EBF0F0, 주색 #409E9B)과 배포 웹 실측(글자 #333333). 바탕 위 머리말과 숫자는 배포 웹 글자색 #000000. 장 제목 Pretendard 700, 로고 글자는 KCC무럭무럭(덱 표지).
const s = (n, alt = '') => ({ src: `/case/wontong-market/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const i = (n, w, h, alt) => ({ src: `/case/wontong-market/${n}.webp`, w, h, alt })
const v = (n, alt, w = 1920, h = 1200) => ({ src: `/case/wontong-market/v/${n}.webp`, video: `/case/wontong-market/v/${n}.mp4`, w, h, alt })
const links = [
  { label: '원통시장 웹사이트', url: 'https://wontongtraditionalmarket2025.figma.site/' },
  { label: '프로젝트 포트폴리오', url: 'https://rootl004y.wixsite.com/injesinnam/%EC%9D%B8%EC%A0%9C%EC%9D%98-%EB%A7%9B-%EB%A7%88%EC%B9%B4-%EC%97%AC%EA%B8%B0' },
]

export default {
  id: 'wontong-market',
  brand: '#3DC1A7',
  theme: {
    page: '#E0E6E5', ink: '#1A1A1A', accent: '#000000',
    alt: '#409E9B', altInk: '#000000', altAccent: '#000000',
    deep: '#333333', deepInk: '#FFFFFF', deepAccent: '#E0E6E5',
    band: '#409E9B', bandInk: '#000000',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.025em' },
    device: 'flat',
    layout: 'center',
    motion: { text: 'rise', media: 'wipe', stagger: 90, parallax: 0.08, dur: 850 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/wontong-market/icons/wordmark.png',
      logoTitle: true,
      title: '원통전통시장',
      sub: '로컬 상권을 살리는 O2O 통합 브랜드 경험과 웹 플랫폼',
      screen: { src: '/case/wontong-market/s/devices.webp', w: 1760, h: 1030, alt: '' },
    },
    {
      type: 'lead',
      lead: '손님 대부분이 군인이던 인제 원통시장에 새 마스코트와 장날 웹사이트, 시장 안 문화 공간을 기획했습니다.',
      body: ['부대 해체로 고정 손님이 빠지는 시장에 외부 방문객이 들를 이유를 만들었습니다. 웹사이트는 장날과 상점 소식을 한 화면에 모으고 오프라인 공간이 방문객을 시장 안에 붙잡습니다.'],
      dl: [
        ['기간', '2025. 9.~12.'],
        ['형태', '수업 팀 프로젝트, 디자이너 3명과 기획자 3명'],
        ['내 역할', 'PM과 UX 리서치(65%), UI 디자인(100%)'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'RESEARCH & PROBLEM DEFINITION',
      title: '고정 손님이 빠지고 새 가게가 들어올 자리도\u00a0없었습니다',
      body: ['79포병대대 해체로 군인과 가족 수요가 줄고 인근 대형 마트로 주민 수요가 빠졌습니다. 고속철도가 개통되면 경유 관광객마저 지나칠 수 있습니다.'],
      images: [s(2)],
      cols: 1,
      full: true,
    },
    {
      type: 'voices',
      kicker: 'Interview',
      title: '상인과 군청, 마을 대표가 같은 방향을 말했습니다',
      body: ['처음 안은 시장 옆에 새 건물을 짓는 계획이었고, 현장 인터뷰와 전문가 피드백을 들은 뒤 건축을 뺐습니다.'],
      quotes: [
        ['새롭게 시작하려고 해도 창업할 공간이 마땅치 않아요', '원통시장 상인, 2025년 10월 12일'],
        ['군(官)이 이미 매입해 둔 유휴 부지와 재개발 계획을 적극 활용해 시너지를 내라', '군청 지역발전과 팀장'],
        ['외부인의 개입으로 끝내지 말고, 상인과 지역 농가의 자생적 연결고리를 만들어라', '냇강마을 이사장'],
      ],
    },
    {
      type: 'gallery',
      kicker: 'EXPERT FEEDBACK & VISION',
      title: '건축을 빼고 군이 가진 빈 공간을 채우는 계획으로\u00a0고쳤습니다',
      body: ['자작나무 잎 음료는 위생 문제로 공예 상품으로 바꾸고, 매장 음악 저작권료는 운영 원가에 넣었습니다.'],
      images: [s(3)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Mascot',
      title: '자작나무에서 태어난 마스코트 통통이',
      body: ['이름은 원통과 소통을 합쳤습니다. 인제 자작나무 숲의 아기 나무가 시장으로 내려왔다는 설정입니다.'],
      images: [i('mascot-poses', 2400, 895, '통통이 동작 모음')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'DIGITAL PLATFORM',
      title: '장날 달력과 상점 소식을 웹 한 곳에\u00a0모았습니다',
      body: ['원통 장날은 매달 2일과 7일로 끝나는 날입니다. 첫 화면 달력이 장날을 표시해 방문객이 날짜를 따로 셈하지 않습니다.'],
      images: [s(4)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'Main',
      title: '첫 화면은 새 상점과 장날 달력으로\u00a0시작합니다',
      body: ['달력을 넘겨 다음 달 장날을 보고, 아래로 내리면 통통이와 냇강마을 소개, 시장 위치가 이어집니다.'],
      images: [v('rec-home', '첫 화면, 배포 웹 1440 폭 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      kicker: 'Mobile',
      title: '휴대폰에서도 같은 순서로 시장을\u00a0둘러봅니다',
      body: ['좁은 화면에서는 소식 카드와 달력, 마스코트 소개가 한 줄로 이어집니다.'],
      media: { phone: v('rec-mhome', '첫 화면, 배포 웹 390 폭 녹화', 780, 1688) },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Stores',
      title: '새 점포 5곳의 운영 정보를 한 페이지에\u00a0정리했습니다',
      body: ['상점소개 화면은 점포마다 사진과 소개, 운영 시간과 연락처를 한 줄씩 보여 줍니다.'],
      media: { screen: v('rec-shops', '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'OFFLINE EXPERIENCE',
      title: '시장 안에 머물 공간을 기획했습니다',
      body: ['청춘마루는 공연과 쉼터, 팝업스토어는 냇강마을 특산물을 맡습니다. 온기식당은 상인이 여는 요리 수업이고 깡통책방은 밤에 여는 책과 음악 공간입니다.'],
      images: [s(5)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: '원통전통시장',
      body: ['스쳐 가는 경유지에서 머무는 문화 거점으로 바꾸는 시장 브랜드와 웹 플랫폼'],
      dl: [['형태', '디자인씽킹기초 수업 팀 프로젝트'], ['기간', '2025. 9.~12.'], ['팀', '6명']],
      links: [...links, { label: '프로젝트 PPT', url: '/pdf/wontong-market.pdf' }],
    },
  ],
}
