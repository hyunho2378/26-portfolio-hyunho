// 멈블 앰버서더 1기 카드뉴스 케이스 스터디 원고. 그래픽 작품 구조.
// 출처: projects.js 카드, thumbs/mumble-cardnews.png(카드 여섯 장 원본 묶음). 1인 작업(카드: 단독 기획 및 제작).
// 2차(2026. 12. 10.): 표지는 phone-2, 4, 5(카드 2, 4, 5)를 canvas로, 마무리 묶음은 thumbs 원본 한 장(sheet)으로 바꿔 같은 카드가 두 블록에 겹치지 않게 했다.
// theme 출처(2026. 12. 10.): 카드 픽셀 대표색(바탕 #FF5BC0, 짙은 제목 글자 #280022, 흰 판 #FFFFFF). 원본 피그마 파일이 없어 제목 서체는
// 카드 제목 글자 모양으로 판별한 Pretendard 굵은 체. 로고는 thumbs 원본에서 흰 MUMBLE 워드마크를, 반짝이는 카드 6에서 잘라 바탕만 투명하게 뺐다.
const i = (n, w, h, alt) => ({ src: `/case/mumble-cardnews/${n}.webp`, w, h, alt })
const C = [423, 528]

export default {
  id: 'mumble-cardnews',
  brand: '#FB59BD',
  theme: {
    page: '#FF5BC0', ink: '#280022', accent: '#280022',
    alt: '#FFFFFF', altInk: '#280022', altAccent: '#280022',
    deep: '#280022', deepInk: '#FFFFFF', deepAccent: '#FF5BC0',
    band: '#FF5BC0', bandInk: '#280022',
    font: { title: "'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.03em' },
    device: 'panel',
    flow: 'straight',
    motion: { text: 'rise', media: 'side', stagger: 120, parallax: 0.08, dur: 800 },
  },
  blocks: [
    // 표지: 앱 소개와 기능 카드 셋을 프로젝트 alt 판 위에 나란히
    {
      type: 'hero',
      title: '멈블',
      sub: '앰버서더 1기 카드 뉴스',
      logo: '/case/mumble-cardnews/icons/mumble-logo.png',
      layout: 'canvas',
      phones: [i('phone-2', 446, 869, ''), i('phone-4', 446, 869, ''), i('phone-5', 446, 869, '')],
    },
    {
      type: 'lead',
      lead: '멈블 앰버서더 1기로 활동하며 앱 기능을 알리는 카드 뉴스를 혼자 기획하고 만들었습니다.',
      body: ['멈블은 단둘이나 소수가 쓰는 프라이빗 메신저입니다.'],
      dl: [
        ['기간', '2025. 9.~2025. 10.'],
        ['형태', '멈블 앰버서더 1기 활동'],
        ['내 역할', '단독 기획과 제작'],
      ],
    },
    // musinsa 6 글 반, 그림 반
    {
      type: 'split',
      icon: '/case/mumble-cardnews/icons/sparkle.png',
      title: '표지는 휴대폰을 든 손 하나로 앱을 소개합니다',
      body: ['핫핑크 바탕 가운데 멈블 화면을 띄우고 둘레에 짧은 문구 네 개를 놓았습니다.'],
      media: { photo: i('card-1', ...C, '첫 장') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '기능 카드마다 앱 화면과 장점 세 줄을 붙였습니다',
      body: ['왼쪽에 실제 앱 화면을 두고 오른쪽에 기능 이름과 장점 세 줄을 두었습니다.', '핑 카드에는 터치 한 번으로 신호 전송과 자유로운 답장 타이밍을 적었습니다.'],
      media: { photo: i('card-3', ...C, '핑 기능 카드') },
    },
    {
      type: 'split',
      title: '마지막 장은 한 문장과 로고만 남겼습니다',
      body: ['앞 장의 화면과 설명을 모두 걷어 내고 오늘, 누구에게 보낼까요라는 문장 하나로 끝냅니다.'],
      media: { photo: i('card-6', ...C, '마지막 장') },
    },
    // 원본 묶음 그림 한 장(thumbs/mumble-cardnews.png): 휴대폰 틀 안 카드 여섯 장
    {
      type: 'gallery',
      bg: 'alt',
      title: '카드 뉴스 여섯 장을 휴대폰 화면 크기로 맞췄습니다',
      body: ['인스타그램에서 넘겨 보는 크기 그대로 휴대폰 틀 안에 놓고 검토했습니다.'],
      images: [i('sheet', 1444, 1901, '카드 뉴스 여섯 장 원본 묶음')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '멈블 카드 뉴스',
      body: ['멈블 앰버서더 1기 공식 카드 뉴스'],
      dl: [['기간', '2025. 9.~2025. 10.'], ['작업', '1인'], ['도구', 'Figma']],
    },
  ],
}
