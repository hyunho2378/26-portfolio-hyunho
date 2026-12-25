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
      sub: "인제 원통전통시장 활성화를 위한 O2O 통합 브랜드 경험 및 웹 플랫폼 설계",
      screen: { src: '/case/wontong-market/s/devices.webp', w: 1760, h: 1030, alt: '' },
    },
    {
      type: 'lead',
      lead: "인제군 원통시장의 복합 위기 해결을 목표로, 오프라인 공간과 디지털 플랫폼을 결합해 ‘스쳐 가는 경유지’를 ‘머무는 문화 거점’으로 만드는 지속가능한 지역 활성화 선순환 구조 설계 프로젝트",
      dl: [
        ['기간', '2025. 9.~12.'],
        ['형태', '수업 팀 프로젝트, 디자이너 3명과 기획자 3명'],
        ['내 역할', 'PM과 UX 리서치(65%), UI 디자인(100%)'],
      ],
      links,
    },
    {
      type: 'gallery',
      images: [s(2)],
      cols: 1,
      full: true,
    },
    {
      type: 'voices',
      title: 'Interview',
      quotes: [
        ['새롭게 시작하려고 해도 창업할 공간이 마땅치 않아요', '원통시장 상인, 2025년 10월 12일'],
        ['군(官)이 이미 매입해 둔 유휴 부지와 재개발 계획을 적극 활용해 시너지를 내라', '군청 지역발전과 팀장'],
        ['외부인의 개입으로 끝내지 말고, 상인과 지역 농가의 자생적 연결고리를 만들어라', '냇강마을 이사장'],
      ],
    },
    {
      type: 'gallery',
      images: [s(3)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Mascot',
      images: [i('mascot-poses', 2400, 895, '통통이 동작 모음')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(4)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      title: 'Main',
      images: [v('rec-home', '첫 화면, 배포 웹 1440 폭 녹화')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      title: 'Mobile',
      media: { phone: v('rec-mhome', '첫 화면, 배포 웹 390 폭 녹화', 780, 1688) },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Stores',
      media: { screen: v('rec-shops', '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(5)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: '원통전통시장',
      dl: [['형태', '디자인씽킹기초 수업 팀 프로젝트'], ['기간', '2025. 9.~12.'], ['팀', '6명']],
      links: [...links, { label: '프로젝트 PPT', url: '/pdf/wontong-market.pdf' }],
    },
  ],
}
