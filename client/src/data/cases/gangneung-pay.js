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
      sub: "강릉 지역화폐 결제 경험 개선 프로젝트",
      screen: s(1, '발표 표지'),
    },
    {
      type: 'lead',
      lead: "대규모 업데이트에도 해소되지 않은 시니어의 금융 불안을 짚고, 원하는 순간 막힘없이 내 돈을 다룰 수 있는 강릉페이로 재설계한 지역화폐 UX 개선 프로젝트",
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
      images: [s(2, '프로젝트 배경과 목적'), s(3, '더블 다이아몬드 프로세스')],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(4, '조사 대상과 방법'), s(5, '사용자 설문조사'), s(6, '심층 인터뷰'), s(7, '어피니티 패턴과 리뉴얼 사후 진단')],
      cols: 2,
    },
    {
      type: 'band',
      tone: 'brand',
      statement: true,
      lead: '혜택보다 불편이 커지는 순간 사용자는 떠납니다.',
    },
    {
      type: 'gallery',
      images: [s(9, '퍼소나'), s(8, '인사이트 도출')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(10, '디자인 방향'), s(11, 'UX 전략')],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Prototype',
      media: { phone: v('tabs', '아래 탭 다섯 개를 차례로 누르는 장면, 실제 프로토타입 녹화') },
    },
    {
      type: 'gallery',
      images: [s(12, '메인 홈 개선 전후')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(13, '코치마크와 이용내역 탭'), s(14, '환불내역과 결제 매장')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Map',
      media: { phone: v('store', '업종 고르기와 매장 열기, 실제 프로토타입 녹화') },
    },
    {
      type: 'gallery',
      images: [s(15, 'IA 구조 재설계')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(17, '전문가 평가와 실무 자문'), s(18, 'LLM 퍼소나 사용성 평가')],
      cols: 2,
    },
    {
      type: 'voices',
      title: 'Usability Test',
      quotes: [
        ['단계별 온보딩 및 코치마크 제공은 매우 효과적인 개선안입니다.', '강릉시청과 코나아이 실무진'],
        ['이전에는 복잡해서 포기했던 환불이나 캐시백 조회를 새 화면에선 헤매지 않고 한눈에 볼 수 있어 아주 편리합니다.', '4050 실사용자'],
        ['화면을 어지럽히던 요소가 사라지고 숫자가 강조되니 금융앱다워졌어요.', '2030 이탈 경험자'],
      ],
    },
    {
      type: 'gallery',
      images: [s(19, '사용성 평가 결과'), s(20, 'AI 활용 종합')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(21, '최종 프로토타입')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '강릉페이 UX 개선',
      dl: [['과목', 'UX 디자인'], ['기간', '2026. 3.~2026. 6.'], ['팀', '6명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/gangneung-pay.pdf' }],
    },
  ],
}
