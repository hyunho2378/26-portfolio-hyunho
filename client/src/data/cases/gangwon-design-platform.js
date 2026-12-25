// 강원디자인랩 플랫폼 리디자인 케이스 스터디 원고 v3. 전람회 패널 원본의 순서(Context, Goal, Problem, Solution, Main Screen, Redesign, 홍보물)를 따른다.
// 출처: projects.js 카드, 전람회 패널 원본(작품/강원디자인랩 플랫폼 UX UI 리디자인.pdf, A1 세로 1쪽)을 150dpi로 렌더해 구역별로 자른 panel-*.webp
// (panel-problem: Context와 Goal, Problem과 Solution 5줄 / panel-main: Main Screen 구역 설명 / panel-r1~r6: Redesign 카드 6장 / panel-promo: 홍보물),
// 피그마 프로토타입 실제 캡처(2026. 12. 10., 1440x900 2배), 메인배너 원본(갓생살기프로젝트/실사용 가능 파일/강원디자인랩 메인 배너_데스크탑.pdf, 메인배너_모바일.pdf) 렌더,
// 피그마 프레임 1:28288(로그인창), 1:29797(회원가입 4) PNG 내보내기에서 카드 부분만 자른 그림.
// 배치: 패널이 왼쪽 정렬 제목과 영문 머리글(Context, Main Screen, Redesign)을 쓰므로 layout left, kicker는 패널 머리글 그대로.
// 바탕은 패널 오른쪽 단의 연보라 #EEEEF6, 색 장(alt)은 패널 왼쪽 단 보라 #5E5DA6, deep은 패널 위쪽 남보라 #39418F(패널 픽셀 표본).
// theme 그 밖의 값: 피그마 파일 yDGBd9U1EiiYdU1aHaoMiF 노드 1:434(메인 홈) 버튼 보라 #454ECC, 연보라 #BEB3FF, 제목과 본문 서체 Noto Sans KR(700, 400).
// 로고는 노드 1:1304(강원 디자인 로고), 아이콘은 노드 1:1298(머리글 AI 어드바이저 눈) SVG 내보내기.
// 2인 작업이므로 내 역할은 카드 contribution 범위(UX 50%, UI 70%)만 적는다. 팀원 이름은 넣지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/gangwon-design-platform/${n}.webp`, w, h, alt })
const D = [2880, 1800]
const R = [878, 812]
const links = [
  { label: '피그마 프로토타입', url: 'https://www.figma.com/proto/yDGBd9U1EiiYdU1aHaoMiF/%EA%B0%95%EC%9B%90%EB%94%94%EC%9E%90%EC%9D%B8%EC%A7%84%ED%9D%A5%EC%9B%90-%EC%97%AD%EB%9F%89-%EA%B0%95%ED%99%94-%ED%94%8C%EB%9E%AB%ED%8F%BC-%EB%A6%AC%EB%94%94%EC%9E%90%EC%9D%B8-%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85?node-id=1-434&p=f&viewport=355%2C25%2C0.02&t=C9kZ5pKLjRnShftU-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A434&page-id=0%3A1' },
]

export default {
  id: 'gangwon-design-platform',
  brand: '#514F9B',
  theme: {
    page: '#EEEEF6', ink: '#000000', accent: '#454ECC',
    alt: '#5E5DA6', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#39418F', deepInk: '#FFFFFF', deepAccent: '#BEB3FF',
    band: '#454ECC', bandInk: '#FFFFFF',
    font: { title: "'Noto Sans KR', sans-serif", titleWeight: 700, titleTrack: '-0.02em', body: "'Noto Sans KR', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap'] },
    device: 'flat',
    flow: 'straight',
    layout: 'left',
    motion: { text: 'mask', media: 'wipe', stagger: 100, parallax: 0.06, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      title: 'GDL 웹',
      sub: "강원디자인랩 역량강화 플랫폼 UX/UI 리디자인",
      logo: '/case/gangwon-design-platform/icons/gdl-logo.svg',
      screen: i('home', ...D, ''),
    },
    {
      type: 'lead',
      lead: "강원디자인랩 역량강화 플랫폼 UX/UI 리디자인",
      dl: [
        ['기간', '2025. 7.~2025. 8.'],
        ['형태', '2인 작업'],
        ['내 역할', 'UX 50%와 UI 70%'],
        ['수상', '제4회 강원디자인전람회 특별상(사단법인 강원디자인협회장상)'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: 'Context',
      images: [i('panel-problem', 2070, 1837, '전람회 패널의 Context와 Goal, Problem과 Solution')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Main Screen',
      media: { photo: i('panel-main', 1077, 2400, '전람회 패널의 Main Screen 구역 설명') },
    },
    {
      type: 'gallery',
      title: 'Banner',
      images: [i('banner-desktop', 2400, 625, '데스크톱 메인 배너 원본')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      title: 'Mobile Banner',
      media: { photo: i('banner-mobile', 1112, 1389, '모바일 메인 배너 원본') },
    },
    {
      type: 'gallery',
      title: 'Redesign',
      icon: '/case/gangwon-design-platform/icons/ai-eyes.svg',
      images: [i('panel-r1', ...R, '머리글과 내비게이션 단순화'), i('panel-r2', ...R, '홈 레이아웃 표준화')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'deep',
      title: 'Search',
      media: { photo: i('list', ...D, '강의 탐색') },
    },
    {
      type: 'split',
      title: 'Application',
      media: { photo: i('detail', ...D, '강의 상세') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Archive',
      media: { photo: i('exhibit', ...D, '전시공간') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Main Slide',
      media: { photo: i('panel-r6', ...R, '추천 강의 슬라이드') },
    },
    {
      type: 'gallery',
      title: 'Sign In',
      images: [
        i('login-card', 1522, 932, '로그인 창'),
        i('signup-form', 1173, 2000, '회원가입 입력 창'),
      ],
      cols: 2,
    },
    {
      type: 'gallery',
      title: 'Print',
      images: [i('panel-promo', 1438, 869, '전람회 패널의 홍보물 칸')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '강원디자인랩',
      dl: [['기간', '2025. 7.~2025. 8.'], ['작업', '2인'], ['도구', 'Figma와 Adobe Illustrator']],
      links,
    },
  ],
}
