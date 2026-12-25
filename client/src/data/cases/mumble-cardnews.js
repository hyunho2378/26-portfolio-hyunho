// 멈블 앰버서더 1기 카드뉴스 케이스 스터디 원고 v3. 1인 작업(카드: 단독 기획 및 제작).
// 출처: 원본 카드 뉴스 PDF(~/Downloads/멈블 앱 홍보 카드뉴스.pdf, 8장, 1080 × 1350)와 projects.js 카드.
// 3차(2026. 12. 11.): 2차의 휴대폰 틀 목업(phone-*, sheet) 대신 PDF 8장을 원본 크기 그대로 싣는다(public/case/mumble-cardnews/s/cN.webp).
// 카드 순서는 PDF 순서(표지, 앱 소개, 핑, 타임캡슐, 뿅 메시지, 멈블박스, 오늘의 무드, 마지막 장)를 따른다.
// 배치: 카드 제목과 태그가 모두 왼쪽 위에 붙어 있어 layout 'left'. 카드에 영문 소제목이 없어 kicker는 쓰지 않는다.
// theme 출처: 카드 PDF 픽셀(아래쪽 핫핑크 #FC50C0, 위쪽 연분홍 #F3A2E3, 짙은 글자 #280022, 흰 판 #FFFFFF).
// 제목 서체: 원본 피그마 파일이 없어 카드 제목 글자 모양으로 판별한 Pretendard 굵은 체. 로고는 카드 1의 흰 MUMBLE 워드마크.
const c = (n, alt = '') => ({ src: `/case/mumble-cardnews/s/c${n}.webp`, w: 1080, h: 1350, alt })

export default {
  id: 'mumble-cardnews',
  brand: '#FB59BD',
  theme: {
    page: '#FC50C0', ink: '#280022', accent: '#280022',
    alt: '#FFFFFF', altInk: '#280022', altAccent: '#280022',
    deep: '#280022', deepInk: '#FFFFFF', deepAccent: '#FFFFFF',
    band: '#FC50C0', bandInk: '#280022',
    font: { title: "'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em' },
    device: 'flat',
    layout: 'left',
    motion: { text: 'rise', media: 'side', stagger: 120, parallax: 0.08, dur: 800 },
  },
  blocks: [
    {
      type: 'hero',
      title: '멈블',
      sub: "멈블(MUMBLE) 앰버서더 1기 공식 카드뉴스",
      logo: '/case/mumble-cardnews/icons/mumble-logo.png',
      screen: c(1, ''),
    },
    {
      type: 'lead',
      lead: "멈블(MUMBLE) 앰버서더 1기 공식 카드뉴스",
      dl: [
        ['기간', '2025. 9.~2025. 10.'],
        ['형태', '멈블 앰버서더 1기 활동'],
        ['내 역할', '단독 기획과 제작'],
      ],
    },
    {
      type: 'split',
      title: 'Overview',
      media: { photo: c(2, '앱 소개') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Feature',
      images: [c(3, '핑'), c(4, '같이 여는 타임캡슐')],
      cols: 2,
    },
    {
      type: 'gallery',
      title: '3D Object',
      images: [c(5, '뿅 메시지'), c(6, '멈블박스')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: 'Profile',
      media: { photo: c(7, '오늘의 무드') },
    },
    {
      type: 'split',
      title: 'Closing',
      media: { photo: c(8, '마지막 장') },
    },
    {
      type: 'credits',
      title: '멈블 카드 뉴스',
      dl: [['기간', '2025. 9.~2025. 10.'], ['작업', '1인'], ['도구', 'Figma']],
    },
  ],
}
