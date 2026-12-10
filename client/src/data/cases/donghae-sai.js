// 동해사이 케이스 스터디 원고. 구성: 00_작품유형별_재제작_20261123.md 동해사이(관광 서비스와 비즈니스 모델).
// 출처: 발표 PDF(public/pdf/donghae-sai.pdf 5쪽, 9쪽, 19쪽, 20쪽, 33쪽, 35쪽), donghae-sai/docs/재제작2/구성안.md, 배포 서비스 캡처(donghae-sai/public/img).
// 팀원 이름과 팀명은 넣지 않는다. 바다 사진과 큰 수치 글자는 쓰지 않는다.
// theme 출처: 배포 서비스 소스(G-Local-Station-main/client/tailwind.config.js: 바탕 #FFFFFF, 글자 #101010, 브랜드 #4AB8CD와 soft #E8F6F9, deep #2A6B78, deeper #1F515B), 제목 서체 Pretendard Variable 700(배포 사이트 h1 실측), 로고 images/logo/logo-wordmark.svg.
const i = (n, w, h, alt) => ({ src: `/case/donghae-sai/${n}.webp`, w, h, alt })
const P = [780, 1688]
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
    deep: '#1F515B', deepInk: '#FFFFFF', deepAccent: '#E8F6F9',
    band: '#2A6B78', bandInk: '#FFFFFF',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.025em' },
    device: 'flat',
    flow: 'straight',
    motion: { text: 'slide', media: 'wipe', stagger: 80, parallax: 0.08, dur: 850 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/donghae-sai/icons/logo-wordmark.svg',
      logoTitle: true,
      title: '동해사이',
      sub: '흩어진 동해의 관광지를 패스 하나로 잇는 체류형 관광 서비스',
      objects: [
        { ...i('passcard', 625, 455, ''), style: { width: '34%', left: '6%', top: '18%', rotate: '-6deg' } },
        { ...i('sticker', 1000, 1194, ''), style: { width: '17%', left: '42%', top: '34%', rotate: '8deg' } },
        { ...i('screen-next-phone', 700, 1470, ''), style: { width: '19%', right: '10%', top: '2%' } },
      ],
    },
    {
      type: 'lead',
      lead: '동해에 들른 여행자가 하룻밤 더 머물도록 이미 영업 중인 가게를 NFC 패스 하나로 묶었습니다.',
      body: ['패스를 산 여행자는 제휴 가게의 스티커에 휴대폰을 대고 할인과 스탬프를 받습니다. 동해 자료만 읽는 AI가 다음 장소를 먼저 제안합니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '자율 팀 프로젝트, 3명'],
        ['내 역할', '서비스 기획과 브랜딩, AI와 웹'],
      ],
      links,
    },
    {
      type: 'band',
      tone: 'dark',
      title: '동해에 온 사람 10명 중 8명은 자지 않고 돌아갑니다',
      body: ['동해시 방문객 가운데 숙박한 사람은 17.2%였습니다. 출처: 한국관광공사, 한국관광 데이터랩(2025. 8.~2026. 7.)'],
      items: [
        { k: '별누리천문대 주사', t: '기차 타기 애매한 시간까지 잡아줄 콘텐츠를 몰라 당일치기를 하게 된다.', b: '2026년 8월 18일 인터뷰' },
        { k: '관광진흥팀장', t: '왜 여기서 자고 가야 되는지를 관광객에게 제시해줘야 한다.', b: '2026년 8월 21일 인터뷰' },
      ],
    },
    {
      type: 'gallery',
      title: '관광객은 패스를 사고 할인은 동해시와 상권이 나눠 냅니다',
      body: ['가게는 할인을 내주는 대신 새 손님을 받고, 동해시는 서버와 운영을 맡아 관광 실적과 이동 기록을 얻습니다.'],
      cols: 1,
      full: true,
      images: [i('stakeholders', 2400, 1090, '관광객과 가게, 동해시가 주고받는 돈과 혜택')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '스티커에 휴대폰을 대면 할인과 스탬프가 쌓입니다',
      body: ['앱 설치 없이 휴대폰을 대면 도착이 인증되고 스탬프가 찍힙니다. 이어서 다음에 갈 장소와 길 안내가 나옵니다.'],
      media: { pair: [i('s-nfc1', ...P, ''), i('s-nfc-now', ...P, '')], labels: ['스티커에 태그', '스탬프 적립'] },
    },
    {
      type: 'flow',
      title: '챗봇은 동해 자료에서 찾은 근거를 함께 보여 줍니다',
      body: ['오늘 밤 묵호에서 무엇을 할지 물으면 동해 자료집에서 찾은 장소와 근거 3곳을 답합니다. 로컬 자원 화면에서는 권역별 장소와 가격을 봅니다.'],
      phones: [i('s-nfc3', ...P, '다음 장소 추천'), i('s-m', ...P, '첫 화면 질문'), i('s-chat1', ...P, '챗봇 답과 근거'), i('s-m-stays', ...P, '로컬 자원'), i('s-m-pass', ...P, '내 패스')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '오래 머물수록 하루 값이 내려가는 패스 세 종',
      body: ['패스는 하루권과 이틀권, 사흘권이고 길게 살수록 하루 단가가 내려갑니다. 관광지는 자체 할인이 있어 패스에는 상권 할인과 안내를 담았습니다.'],
      media: { pair: [i('s-m-membership', ...P, ''), i('s-buy1', ...P, '')], labels: ['패스 상품', '결제'] },
    },
    {
      type: 'gallery',
      title: '첫 리빙랩은 묵호권 다섯 곳으로 정했습니다',
      body: ['도째비골 스카이밸리와 논골담길, 묵호항 어시장과 묵호등대, 제휴 숙소에 스티커를 붙입니다. 석 달 동안 야간 안내가 숙박으로 이어지는지 봅니다.'],
      cols: 1,
      full: true,
      images: [i('livinglab', 2400, 811, '묵호권 스티커 위치')],
    },
    {
      type: 'gallery',
      title: '묵호의 문어 무코가 스티커와 패스에 들어갑니다',
      body: ['로고와 캐릭터 무코는 묵호와 문어를 합쳐 만들었습니다. 사진 찍는 무코와 서핑하는 무코처럼 장면마다 다른 동작을 제휴 가게 스티커와 묵호 패스 카드에 넣었습니다.'],
      cols: 1,
      images: [i('muko', 2400, 1207, '캐릭터 무코와 동작'), i('sticker-sheet', 2400, 1207, '제휴 가게 스티커와 묵호 패스 카드')],
    },
    {
      type: 'credits',
      title: '동해사이',
      body: ['흩어진 동해의 관광지를 패스 하나로 잇는 체류형 관광 서비스'],
      dl: [['형태', '자율 팀 프로젝트'], ['전시', '제19회 디지털인문예술전공 프로젝트 전시회(2026. 12. 1.~12. 3.)'], ['팀', '3명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/donghae-sai.pdf' }],
    },
  ],
}
