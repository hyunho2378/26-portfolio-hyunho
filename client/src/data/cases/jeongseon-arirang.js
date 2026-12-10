// 어여우라지 케이스 스터디 원고. 구성: 00_작품유형별_재제작_20261123.md 어여우라지(문화관광 NFC 여행 서비스).
// 출처: _원고/09_어여우라지.md, 발표 PDF(public/pdf/jeongseon-arirang.pdf 3쪽, 7쪽, 10쪽, 16~19쪽), 배포 프로토타입 캡처(eoyeourazi/public/img/live), 정선 현장 사진(2026. 10.).
// 팀원 이름과 팀명은 넣지 않는다. 퍼소나 얼굴 그림은 쓰지 않는다.
// theme 출처: 정선_통합사이트 client/src/cc/tokens.css와 cc/styles/ds.css(배포 프로토타입 색: 바탕 #FFFFFF, 면 #E9F2FA, 글자 #0F1E2C, 강조 글자 #006AA6, 선 #C9DFEF), 로고 글자 서체 정선아리랑체(정선군 무료 배포, public/fonts/JeongseonArirang-Full.woff2 복사).
const i = (n, w, h, alt) => ({ src: `/case/jeongseon-arirang/${n}.webp`, w, h, alt })
const P = [780, 1688]
const links = [{ label: '프로토타입', url: 'https://jeongseon-arirang.vercel.app' }]

export default {
  id: 'jeongseon-arirang',
  brand: '#008CD6',
  theme: {
    page: '#FFFFFF', ink: '#0F1E2C', accent: '#006AA6',
    alt: '#E9F2FA', altInk: '#0F1E2C', altAccent: '#006AA6',
    deep: '#0F1E2C', deepInk: '#FFFFFF', deepAccent: '#C9DFEF',
    band: '#006AA6', bandInk: '#FFFFFF',
    font: { title: "'JeongseonArirang', 'Pretendard Variable', Pretendard, sans-serif", titleWeight: 400, titleTrack: '0', faces: [{ family: 'JeongseonArirang', src: '/case/jeongseon-arirang/fonts/JeongseonArirang-Full.woff2', weight: 400 }] },
    device: 'bare',
    flow: 'stagger',
    motion: { text: 'blur', media: 'curtain', stagger: 110, parallax: 0.1, dur: 1000 },
  },
  blocks: [
    {
      type: 'hero',
      title: '어여우라지',
      sub: '정선아리랑 가사 속 장소를 실제 여행길로 옮기는 NFC 여행안내 서비스',
      cover: i('cover-museum', 2400, 1487, '정선 아리랑박물관 소리 전시실, 2026. 10.'),
    },
    {
      type: 'lead',
      lead: '2030 여행자가 질문 하나로 정선의 하루 일정을 받고, 노래 속 장소에 서면 장소를 부른 가사와 소리를 듣게 했습니다.',
      body: ['정선아리랑은 강원도 무형문화재 제1호로 지정된 민요입니다. 설문 응답자 40명 중 39명이 이름이나 가락을 알지만 가깝게 느끼지는 않았습니다.'],
      dl: [
        ['기간', '2026. 10.'],
        ['형태', '지역 길과 문학적 가치(캡스톤 디자인) 수업 팀 프로젝트, 4명'],
        ['내 역할', '서비스 기획과 UX 디자인, 챗봇과 NFC 화면 개발'],
      ],
      links,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '열차와 공연, 장날 정보가 사이트 세 곳에 나뉘어 있습니다',
      body: [
        '설문에서 정선에 가 보지 않은 30명 중 28명은 정선을 여행지로 잘 몰랐습니다.',
        '하루를 짜려면 코레일과 정선아리랑문화재단, 정선군 관광 누리집을 모두 따로 열어야 합니다.',
      ],
      cols: 3,
      images: [
        i('site-korail', 1600, 1000, '코레일 열차 시각'),
        i('site-jacf', 1600, 1000, '재단 공연 일정'),
        i('site-tour', 1600, 1000, '정선군 관광 누리집'),
      ],
    },
    {
      type: 'gallery',
      title: '지은 씨는 정선을 후보에서 지우고 와서도 아리랑을 지나칩니다',
      body: ['설문 응답을 바탕으로 차 없이 열차로 움직이는 대학생 지은의 하루를 여행지 비교부터 귀가까지 그렸습니다.'],
      cols: 1,
      full: true,
      images: [i('cjm', 2400, 957, '지은의 고객 여정 지도')],
    },
    {
      type: 'flow',
      title: '질문 하나로 열차와 공연에 맞춘 하루가 나옵니다',
      body: ['날짜를 고르면 고른 날의 아리랑열차와 공연, 장날에 맞춘 일정이 장소 사진과 함께 나옵니다. 14시 공연 줄을 누르면 재단 예매 페이지로 넘어갑니다.'],
      phones: [
        i('chat-home', ...P, '질문'),
        i('chat-calendar', ...P, '날짜 선택'),
        i('chat-answer', ...P, '사진이 붙은 답'),
        i('chat-timeline', ...P, '하루 일정'),
      ],
    },
    {
      type: 'flow',
      title: '노래 속 장소에서 휴대폰을 대면 가사와 소리가 열립니다',
      body: ['장소의 NFC 스티커에 휴대폰을 대면 앱 설치 없이 장소 화면이 열립니다. 아라리공원에서는 조양강을 부른 가사와 소리를 듣습니다.'],
      phones: [
        i('place-card', ...P, '아리랑박물관'),
        i('place-sheet', ...P, '장소 해설'),
        i('park-lyric', ...P, '가사와 소리'),
        i('place-route', ...P, '다음 장소 길'),
      ],
    },
    {
      type: 'gallery',
      title: '스티커는 정선읍의 노래 속 장소에 붙입니다',
      body: ['코스는 아리랑박물관과 아라리촌, 아라리공원과 정선아리랑시장 네 곳입니다.'],
      cols: 3,
      images: [
        i('place-museum', 1600, 1200, '아리랑박물관'),
        i('place-ararichon', 1045, 784, '아라리촌'),
        i('place-market', 1206, 904, '정선아리랑시장'),
      ],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '네 조각을 모으면 완주 카드가 남습니다',
      body: ['장소마다 기억과 삶, 노래와 오늘 가운데 한 조각이 패스에 쌓입니다. 네 조각을 다 모으면 정선아리랑 한 자락 완주 카드를 받습니다.'],
      media: { pair: [i('pass', ...P, ''), i('ui-card', 702, 1170, '')], labels: ['패스 스탬프', '완주 카드'] },
    },
    {
      type: 'credits',
      title: '어여우라지',
      body: ['정선아리랑 가사 속 정선을 실제 여행길로 옮기는 NFC 여행안내 서비스'],
      dl: [['과목', '지역 길과 문학적 가치(캡스톤 디자인)'], ['기간', '2026. 10.'], ['팀', '4명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/jeongseon-arirang.pdf' }],
    },
  ],
}
