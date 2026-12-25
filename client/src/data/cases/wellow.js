// 웰로우 케이스 스터디 원고 v3. 출처: projects.js 카드, 포스터 원본(public/thumbs/wellow.png, 4760x6736), 피그마 보고서 파일(0x8rjGHE6m1qeU0Ggb0eaF, UX 보고서 쪽 3장과 UI 쪽, 2026. 12. 11. 내보냄).
// 구성과 배치는 포스터를 따른다(파란 바탕 #1E44FC, 흰 판 위 왼쪽 정렬, 영문 소제목 Desk Research, Interview, Solution을 머리말로 씀, 라임 워드마크).
// 포스터 부분 그림 p-*는 포스터 왼쪽 단을 잘랐다. 뺀 부분: Persona(인물 그림 출처 미확인), Benchmarking(다른 회사 앱 로고), 오른쪽 휴대폰 목업(본문 화면과 겹침).
// r-*는 피그마 UX 보고서 쪽 그룹(37:3144, 37:3230, 37:3344), fig-onboarding은 UI 쪽 온보딩 구역(10:1113)을 내보낸 그림이다. 설문 수치는 그림 속에만 있고 본문 글에는 쓰지 않았다.
// 배포된 앱이 없어 녹화 영상은 없다. 인터뷰 인용은 피그마 보고서 원문 그대로.
// theme 출처: 포스터와 피그마 UI 쪽 채우기(브랜드 파랑 #1E44FC, 라임 #D1FF42, 글자 #0E101F, 어두운 면 #01031A), 워드마크 League Gothic(온보딩 글자 노드 10:1251, 포스터처럼 라임으로 칠한 wellow-logo-lime.svg).
const i = (n, w, h, alt) => ({ src: `/case/wellow/${n}.webp`, w, h, alt })
const P = [786, 1704]
const links = [{ label: '피그마 보고서 열기', url: 'https://www.figma.com/design/0x8rjGHE6m1qeU0Ggb0eaF/' }]

export default {
  id: 'wellow',
  brand: '#1C43FB',
  theme: {
    page: '#1E44FC', ink: '#FFFFFF', accent: '#D1FF42',
    alt: '#FFFFFF', altInk: '#0E101F', altAccent: '#1E44FC',
    deep: '#01031A', deepInk: '#FFFFFF', deepAccent: '#D1FF42',
    band: '#D1FF42', bandInk: '#0E101F',
    font: { title: "'League Gothic', 'Pretendard Variable', sans-serif", titleWeight: 400, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=League+Gothic&display=swap'] },
    motion: { text: 'fade', media: 'iris', stagger: 120, parallax: 0.1, dur: 1000 },
    device: 'bare',
    flow: 'straight',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/wellow/icons/wellow-logo-lime.svg',
      logoTitle: true,
      title: 'Wellow',
      sub: "비수도권 2030 청년을 위한 AI 맞춤 운동 루틴과 기록 공유 서비스 디자인",
      cover: i('poster', 1800, 2547, ''),
    },
    {
      type: 'lead',
      lead: "운동 인프라가 부족한 비수도권 청년들은 진입 장벽과 함께할 사람의 부재로 웰니스 활동을 지속하기 어렵다. AI 맞춤 운동 루틴을 형성하고 기록을 공유하는 서비스를 기획하였다.",
      dl: [
        ['기간', '2026. 4.~6.'],
        ['형태', 'UX/UI 전공 동아리 팀 프로젝트, 11명'],
        ['내 역할', 'UX 리서치와 UX/UI 디자인'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: 'Desk Research',
      images: [i('p-research', 2400, 1878, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      title: 'Interview',
      images: [i('p-interview', 2400, 595, '')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      title: 'HUSS UX Research',
      images: [i('r-problem', 1600, 2680, '문제 인식'), i('r-pain', 1600, 2680, 'Pain Points'), i('r-needs', 1600, 2680, 'Needs & Core Insights')],
      cols: 3,
    },
    {
      type: 'voices',
      title: 'Interview',
      quotes: [
        ['루틴을 지켜야 한다는 압박이 스트레스가 되어서 앱을 하루 만에 삭제했다.', '루틴 압박'],
        ['3주라는 짧은 목표여서 끝까지 할 수 있었고, 그 뒤에도 계속 뛰게 됐다.', '짧은 목표'],
      ],
    },
    {
      type: 'gallery',
      title: 'Solution',
      images: [i('p-solution', 2400, 1170, '')],
      cols: 1,
    },
    {
      type: 'split',
      title: 'AI Routine',
      media: { pair: [i('check', ...P, ''), i('ai', 786, 1818, '')], labels: ['오늘 나의 상태', 'AI 추천 운동'] },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Map',
      media: { pair: [i('near', ...P, ''), i('map', ...P, '')], labels: ['장소 목록', '지도'] },
    },
    {
      type: 'split',
      title: 'Record',
      media: { pair: [i('home', 786, 1948, ''), i('stats', 786, 2086, '')], labels: ['홈', '이번 주 통계'] },
    },
    {
      type: 'flow',
      bg: 'deep',
      title: 'Onboarding',
      phones: [i('on-1', 364, 790, '시작'), i('on-2', 364, 790, '이름'), i('on-3', 364, 790, '생년월일'), i('on-4', 364, 790, '성별'), i('on-5', 364, 790, '신체 정보')],
    },
    {
      type: 'flow',
      title: 'Crew',
      phones: [
        i('community', ...P, '커뮤니티'),
        i('archive', ...P, '아카이브'),
        i('mypage', ...P, '마이페이지'),
      ],
    },
    {
      type: 'credits',
      title: 'Wellow',
      dl: [['기간', '2026. 4.~6.'], ['팀', '11명'], ['내 역할', 'UX 리서치와 UX/UI 디자인']],
      links,
    },
  ],
}
