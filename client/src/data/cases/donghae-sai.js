// 동해사이 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/donghae-sai.pdf, 39장) 원본 장을 덱 순서(공감, 정의, 발상, 프로토타입, 테스트)대로 싣고(public/case/donghae-sai/s/sNN.webp, 1920x1080),
// 배포 서비스(donghae-sai.vercel.app)를 390 폭 2배로 직접 조작하며 녹화(2026. 12. 11., v/rec-*). 표지 그림은 기존 원본 그래픽(패스 카드와 스티커, 서비스 화면).
// 배치는 덱을 따른다: 흰 바탕, 왼쪽 정렬, 덱의 영문 머리말(kicker), 단계마다 검은 장(#242426)에 큰 한글 단어(공감, 정의, 발상). 퍼소나 얼굴 장(14~15장)과 팀원 이름이 있는 표지는 쓰지 않는다.
// theme 출처: 덱 픽셀(바탕 #FFFFFF, 단계 장 #242426, 강조 #4AB8CD)과 배포 서비스 tailwind.config.js(글자 #101010, deep #2A6B78). 흰 바탕 위 머리말과 숫자는 대비 때문에 #2A6B78. 제목 Pretendard Variable 700.
const s = (n, alt = '') => ({ src: `/case/donghae-sai/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const i = (n, w, h, alt) => ({ src: `/case/donghae-sai/${n}.webp`, w, h, alt })
const v = (n, alt) => ({ src: `/case/donghae-sai/v/${n}.webp`, video: `/case/donghae-sai/v/${n}.mp4`, w: 780, h: 1688, alt })
const links = [
  { label: '서비스', url: 'https://donghae-sai.vercel.app/' },
  { label: '패스 구매 화면', url: 'https://donghae-sai.vercel.app/membership' },
]

export default {
  id: 'donghae-sai',
  brand: '#4AB8CD',
  theme: {
    page: '#FFFFFF', ink: '#101010', accent: '#2A6B78',
    alt: '#E8F6F9', altInk: '#101010', altAccent: '#1F515B',
    deep: '#242426', deepInk: '#FFFFFF', deepAccent: '#4AB8CD',
    band: '#2A6B78', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.025em' },
    device: 'bare',
    layout: 'left',
    motion: { text: 'slide', media: 'wipe', stagger: 80, parallax: 0.08, dur: 850 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/donghae-sai/icons/logo-wordmark.svg',
      logoTitle: true,
      title: '동해사이',
      sub: "흩어진 동해의 관광 사이를 패스로 잇고 AI가 먼저 제안하는 체류형 관광 서비스",
      objects: [
        { ...i('passcard', 625, 455, ''), style: { width: '34%', left: '6%', top: '18%', rotate: '-6deg' } },
        { ...i('sticker', 1000, 1194, ''), style: { width: '17%', left: '42%', top: '34%', rotate: '8deg' } },
        { ...i('screen-next-phone', 700, 1470, ''), style: { width: '19%', right: '10%', top: '2%' } },
      ],
    },
    {
      type: 'lead',
      lead: "동해에 오는 사람 10명 중 8명은 숙박하지 않고 돌아갑니다. 동해의 밤이 비어 있지 않고 흩어져 있다고 문제를 다시 정의하고, 장소를 NFC 패스 하나로 잇고 동해 자료만 읽는 로컬 AI가 다음 코스를 먼저 제안하는 서비스를 설계했습니다.",
      dl: [
        ['기간', '2026'],
        ['형태', '자율 팀 프로젝트, 3명'],
        ['내 역할', '서비스 기획과 브랜딩, AI와 웹'],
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
      type: 'chapter',
      bg: 'deep',
      word: '공감',
    },
    {
      type: 'split',
      title: 'Desk Research',
      media: { screen: s(5) },
    },
    {
      type: 'gallery',
      images: [s(6), s(7), s(8)],
      cols: 3,
    },
    {
      type: 'voices',
      title: 'Expert Interview',
      quotes: [
        ['기차 타기 애매한 시간까지 잡아줄 콘텐츠를 몰라 당일치기를 하게 된다.', '별누리천문대 주사, 2026년 8월 18일'],
        ['왜 여기서 자고 가야 되는지를 관광객에게 제시해줘야 한다.', '관광진흥팀장, 2026년 8월 21일'],
      ],
    },
    {
      type: 'gallery',
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'chapter',
      bg: 'deep',
      word: '정의',
      lead: '동해의 밤은 비어 있지 않고 흩어져 있습니다.',
    },
    {
      type: 'gallery',
      images: [s(12), s(13)],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Key Moment',
      media: { screen: s(16) },
    },
    {
      type: 'chapter',
      bg: 'deep',
      word: '발상',
    },
    {
      type: 'gallery',
      images: [s(18), s(19)],
      cols: 2,
    },
    {
      type: 'split',
      title: 'Pass Pricing',
      media: { phone: v('rec-pass', '패스 상품, 배포 서비스 녹화') },
    },
    {
      type: 'gallery',
      images: [s(21), s(22)],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Course',
      media: { phone: v('rec-course', '여행 코스, 배포 서비스 녹화') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [s(23), s(24), s(25)],
      cols: 3,
    },
    {
      type: 'split',
      title: 'Step 04 Prototype',
      media: { phone: v('rec-chat', '묵호 밤 산책 질문, 배포 서비스 녹화') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Local Resources',
      media: { phone: v('rec-stays', '로컬 자원, 배포 서비스 녹화') },
    },
    {
      type: 'gallery',
      images: [s(28), s(29)],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(33)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Funding & Stakeholders',
      media: { screen: s(35) },
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(39)],
      cols: 1,
    },
    {
      type: 'credits',
      title: '동해사이',
      dl: [['형태', '자율 팀 프로젝트'], ['전시', '제19회 디지털인문예술전공 프로젝트 전시회(2026. 12. 1.~12. 3.)'], ['팀', '3명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/donghae-sai.pdf' }],
    },
  ],
}
