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
      sub: '앰버서더 1기 카드 뉴스',
      logo: '/case/mumble-cardnews/icons/mumble-logo.png',
      screen: c(1, ''),
    },
    {
      type: 'lead',
      lead: '멈블 앰버서더 1기로 활동하며 앱 기능을 알리는 카드 뉴스 8장을 혼자 기획하고 만들었습니다.',
      body: ['멈블은 단둘이나 소수가 쓰는 프라이빗 메신저입니다.'],
      dl: [
        ['기간', '2025. 9.~2025. 10.'],
        ['형태', '멈블 앰버서더 1기 활동'],
        ['내 역할', '단독 기획과 제작'],
      ],
    },
    {
      type: 'split',
      kicker: 'Overview',
      title: '앱 소개 장은 칸을 넷으로 나눴습니다',
      body: ['소수 대화와 읽음 부담 없는 느낌, 프라이빗 구성, 기념하고 싶은 순간을 칸마다 적었습니다.'],
      media: { photo: c(2, '앱 소개') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Feature',
      title: '기능 장마다 앱 화면과 장점 세 줄을 붙였습니다',
      body: ['왼쪽에 실제 앱 화면을 두고 오른쪽에 기능 이름과 장점 세 줄을 두었습니다.'],
      images: [c(3, '핑'), c(4, '같이 여는 타임캡슐')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: '3D Object',
      title: '기능마다 3D 오브제를 하나씩 띄웠습니다',
      body: ['뿅 메시지에는 구름 고리를, 멈블박스에는 열린 선물 상자를 올렸습니다.'],
      images: [c(5, '뿅 메시지'), c(6, '멈블박스')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      kicker: 'Profile',
      title: '프로필 장은 이모티콘으로 기분을 보여 줍니다',
      body: ['상태 문구와 이모티콘 17종으로 오늘의 무드를 고르는 화면을 담았습니다.'],
      media: { photo: c(7, '오늘의 무드') },
    },
    {
      type: 'split',
      kicker: 'Closing',
      title: '마지막 장은 한 문장과 로고만 남겼습니다',
      body: ['앞 장의 화면과 설명을 모두 걷어 내고 오늘, 누구에게 보낼까요라는 문장 하나로 끝냅니다.'],
      media: { photo: c(8, '마지막 장') },
    },
    {
      type: 'credits',
      title: '멈블 카드 뉴스',
      body: ['멈블 앰버서더 1기 공식 카드 뉴스'],
      dl: [['기간', '2025. 9.~2025. 10.'], ['작업', '1인'], ['도구', 'Figma']],
    },
  ],
}
