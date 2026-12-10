// 강원디자인랩 플랫폼 리디자인 케이스 스터디 원고. 그래픽 작품 구조(표지, 개요, 의도와 화면 짝, 갤러리, 마무리).
// 출처: projects.js 카드, 전람회 패널(작품/강원디자인랩 플랫폼 UX UI 리디자인.pdf), 피그마 프로토타입 실제 캡처(2026. 12. 10., 1440x900 2배).
// theme 출처(2026. 12. 10.): 피그마 파일 yDGBd9U1EiiYdU1aHaoMiF 노드 1:434(메인 홈) 채우기와 글자 스타일을 REST로 읽었다. 흰 바탕 #FFFFFF,
// 본문 검정 #000000, 배너 그라데이션 시작 #2030C8, 버튼 보라 #454ECC, 연보라 #BEB3FF, 로고 차콜 #3E3939. 제목과 본문 서체 Noto Sans KR(700, 400).
// 로고는 노드 1:1304(강원 디자인 로고), 아이콘은 노드 1:1298(머리글 AI 어드바이저 눈) SVG 내보내기.
// 2차(2026. 12. 10.): 메인배너 원본(갓생살기프로젝트/실사용 가능 파일/강원디자인랩 메인 배너_데스크탑.pdf, 메인배너_모바일.pdf) 렌더와
// 피그마 프레임 1:28288(로그인창), 1:29797(회원가입 4) PNG 내보내기에서 카드 부분만 자른 그림을 더했다.
// 2인 작업이므로 내 역할은 카드 contribution 범위(UX 50%, UI 70%)만 적는다. 팀원 이름은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/gangwon-design-platform/${n}.webp`, w, h, alt })
const D = [2880, 1800]
const links = [
  { label: '피그마 프로토타입', url: 'https://www.figma.com/proto/yDGBd9U1EiiYdU1aHaoMiF/%EA%B0%95%EC%9B%90%EB%94%94%EC%9E%90%EC%9D%B8%EC%A7%84%ED%9D%A5%EC%9B%90-%EC%97%AD%EB%9F%89-%EA%B0%95%ED%99%94-%ED%94%8C%EB%9E%AB%ED%8F%BC-%EB%A6%AC%EB%94%94%EC%9E%90%EC%9D%B8-%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85?node-id=1-434&p=f&viewport=355%2C25%2C0.02&t=C9kZ5pKLjRnShftU-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A434&page-id=0%3A1' },
]

export default {
  id: 'gangwon-design-platform',
  brand: '#514F9B',
  theme: {
    page: '#FFFFFF', ink: '#000000', accent: '#454ECC',
    alt: '#2030C8', altInk: '#FFFFFF', altAccent: '#BEB3FF',
    deep: '#3E3939', deepInk: '#FFFFFF', deepAccent: '#BEB3FF',
    band: '#454ECC', bandInk: '#FFFFFF',
    font: { title: "'Noto Sans KR', sans-serif", titleWeight: 700, titleTrack: '-0.02em', body: "'Noto Sans KR', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap'] },
    device: 'flat',
    flow: 'straight',
    motion: { text: 'mask', media: 'wipe', stagger: 100, parallax: 0.06, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      title: 'GDL 웹',
      sub: '강원디자인진흥원 온라인 역량 강화 플랫폼 리디자인',
      logo: '/case/gangwon-design-platform/icons/gdl-logo.svg',
      screen: i('home', ...D, ''),
    },
    {
      type: 'lead',
      lead: '공공 온라인 디자인 교육 플랫폼에서 강의를 찾고 신청하는 흐름이 한 페이지 안에서 이어지도록 다시 설계했습니다.',
      body: ['강원디자인랩은 강원디자인진흥원이 운영하는 공공 온라인 교육 플랫폼으로 입문에서 실무 프로젝트까지 단계형 강의를 엽니다.'],
      dl: [
        ['기간', '2025. 7.~2025. 8.'],
        ['형태', '2인 작업'],
        ['내 역할', 'UX 50%와 UI 70%'],
        ['수상', '제4회 강원디자인전람회 특별상(사단법인 강원디자인협회장상)'],
      ],
      links,
    },
    // 메인배너 원본(데스크톱)
    {
      type: 'gallery',
      title: '메인 배너는 문구와 그림을 좌우로 나눴습니다',
      body: ['누구나 시작할 수 있는 공공 디자인 교육이라는 문구 오른쪽에 노트북 위에 앉은 사람 그림을 놓았습니다.'],
      images: [i('banner-desktop', 2400, 625, '데스크톱 메인 배너 원본')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      title: '모바일 배너는 그림을 문구 아래로 내렸습니다',
      body: ['좁은 화면에서는 문구와 강의 보러 가기 단추를 위에 두고 그림을 줄여 아래에 놓았습니다.'],
      media: { photo: i('banner-mobile', 1112, 1389, '모바일 메인 배너 원본') },
    },
    {
      type: 'demo',
      icon: '/case/gangwon-design-platform/icons/ai-eyes.svg',
      title: '메뉴를 줄인 머리글을 화면 위에 고정했습니다',
      body: ['메뉴는 강원디자인랩 소개와 강의 보기, 전시공간과 소통 공간만 남겼습니다.', '로그인 단추와 AI 어드바이저 눈 단추는 메뉴와 떼어 오른쪽 끝에 두고 머리글은 내려도 화면 위에 남습니다.'],
      frames: [
        i('home-popular', ...D, '주간 인기 강의'),
        i('home-category', ...D, '추천 분야'),
        i('home-featured', ...D, '추천 강의'),
        i('home-footer', ...D, '공지사항'),
      ],
      kind: 'screen',
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '강의 탐색 조건을 한 화면에 둡니다',
      body: ['왼쪽에 분야 여섯 개를 두고 위에 검색창과 정렬을 놓았습니다.', '강의 카드마다 형식과 난이도 표시를 같은 자리에 붙였습니다.'],
      media: { photo: i('list', ...D, '강의 탐색') },
    },
    {
      type: 'split',
      title: '신청 정보를 오른쪽 칸에 모아 둡니다',
      body: ['학습 시간과 신청 기간, 수료증 발급 여부를 수강신청 단추 바로 위에 두었습니다.', '본문은 강의 소개와 커리큘럼, 강의 후기 탭으로 나눴습니다.'],
      media: { photo: i('detail', ...D, '강의 상세') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '작품은 분야와 연도로 나눠 봅니다',
      body: ['수강생 작품은 시각디자인과 UI/UX, 영상/3D 탭을 고른 뒤 연도 탭으로 작품을 넘겨 봅니다.'],
      media: { photo: i('exhibit', ...D, '전시공간') },
    },
    // 피그마 원본 프레임에서 카드 부분만 자름
    {
      type: 'gallery',
      title: '로그인과 회원가입 창도 같은 보라로 맞췄습니다',
      body: ['로그인 창 아래에는 네이버와 카카오, 구글과 애플 간편 로그인 단추를 놓았습니다.'],
      images: [
        i('login-card', 1522, 932, '로그인 창'),
        i('signup-form', 1173, 2000, '회원가입 입력 창'),
      ],
      cols: 2,
    },
    {
      type: 'credits',
      title: '강원디자인랩',
      body: ['강원디자인진흥원 온라인 역량 강화 플랫폼 리디자인'],
      dl: [['기간', '2025. 7.~2025. 8.'], ['작업', '2인'], ['도구', 'Figma와 Adobe Illustrator']],
      links,
    },
  ],
}
