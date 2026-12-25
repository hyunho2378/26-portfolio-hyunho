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
      sub: '비수도권 2030 청년에게 AI가 오늘의 운동을 골라 주고 기록을 나누는 서비스',
      cover: i('poster', 1800, 2547, ''),
    },
    {
      type: 'lead',
      lead: '운동 인프라가 부족한 비수도권 청년이 오늘 몸 상태에 맞는 짧은 운동을 받고 동네에서 함께할 사람과 장소를 찾는 앱을 디자인했습니다.',
      body: ['포스터 한 장에 배경과 리서치, 인터뷰와 해결 방향, 주요 화면을 모두 담았습니다.'],
      dl: [
        ['기간', '2026. 4.~6.'],
        ['형태', 'UX/UI 전공 동아리 팀 프로젝트, 11명'],
        ['내 역할', 'UX 리서치와 UX/UI 디자인'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'Desk Research',
      title: '춘천 청년은 의지보다 환경 때문에 운동을 미뤘습니다',
      body: ['지역별 여가 생활 만족도와 운동 이탈 이유를 모으고 설문으로 실천이 이어지지 않는 지점을 확인했습니다.'],
      images: [i('p-research', 2400, 1878, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'Interview',
      title: '청년들은 운동 정보보다 시작할 계기를 찾았습니다',
      body: ['춘천과 원주의 20~30대를 반구조화 인터뷰로 만났고 포스터에는 대표 발화를 그대로 실었습니다.'],
      images: [i('p-interview', 2400, 595, '')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'HUSS UX RESEARCH',
      title: 'UX 보고서에 문제와 불편, 필요를 차례로 정리했습니다',
      body: ['피그마 보고서 쪽은 문제 인식과 Pain Points, Needs & Core Insights 3장으로 나뉩니다.'],
      images: [i('r-problem', 1600, 2680, '문제 인식'), i('r-pain', 1600, 2680, 'Pain Points'), i('r-needs', 1600, 2680, 'Needs & Core Insights')],
      cols: 3,
    },
    {
      type: 'voices',
      kicker: 'Interview',
      title: '앱을 지운 이유는 루틴의 압박이었습니다',
      body: ['보고서에 옮긴 인터뷰 원문입니다.'],
      quotes: [
        ['루틴을 지켜야 한다는 압박이 스트레스가 되어서 앱을 하루 만에 삭제했다.', '루틴 압박'],
        ['3주라는 짧은 목표여서 끝까지 할 수 있었고, 그 뒤에도 계속 뛰게 됐다.', '짧은 목표'],
      ],
    },
    {
      type: 'gallery',
      kicker: 'Solution',
      title: '동네 연결과 가벼운 루틴, 감정 피드백으로 풀었습니다',
      body: ['시공간 제약 없이 이어 가는 맞춤형 웰니스 라이프 서비스를 콘셉트로 정했습니다.'],
      images: [i('p-solution', 2400, 1170, '')],
      cols: 1,
    },
    {
      type: 'split',
      kicker: 'AI Routine',
      title: '오늘 상태를 고르면 AI가 30분 루틴을 추천합니다',
      body: ['컨디션과 장소, 쓸 수 있는 시간을 고르면 러닝이나 사이클처럼 지금 바로 할 수 있는 운동 2개를 제안합니다.'],
      media: { pair: [i('check', ...P, ''), i('ai', 786, 1818, '')], labels: ['오늘 나의 상태', 'AI 추천 운동'] },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Map',
      title: '내 주변 공원과 코트를 지도에서 찾습니다',
      body: ['러닝과 배드민턴 같은 종목을 고르면 가까운 운동 장소와 다른 사용자의 짧은 후기가 함께 나옵니다.'],
      media: { pair: [i('near', ...P, ''), i('map', ...P, '')], labels: ['장소 목록', '지도'] },
    },
    {
      type: 'split',
      kicker: 'Record',
      title: '연속 방문과 한 주 기록으로 꾸준함을 봅니다',
      body: ['홈에서 연속 방문 일수와 오늘 목표를 확인하고 통계 화면에서 한 주 활동과 스트레스 지수를 그래프로 봅니다.'],
      media: { pair: [i('home', 786, 1948, ''), i('stats', 786, 2086, '')], labels: ['홈', '이번 주 통계'] },
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Onboarding',
      title: '온보딩은 이름과 몸 정보를 한 화면에 하나씩 묻습니다',
      body: ['피그마 UI 쪽 온보딩 구역을 그대로 내보냈습니다.'],
      images: [i('fig-onboarding', 2400, 2813, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'Crew',
      title: '함께 운동할 크루와 기록을 나눕니다',
      body: ['커뮤니티에서 크루를 모으고 아카이브 달력에 남긴 운동 사진을 다시 봅니다.'],
      images: [
        i('community', ...P, '커뮤니티'),
        i('archive', ...P, '아카이브'),
        i('mypage', ...P, '마이페이지'),
      ],
      cols: 3,
    },
    {
      type: 'credits',
      title: 'Wellow',
      body: ['오늘도 가볍게, 나를 움직이게 하는 웰니스 서비스입니다.'],
      dl: [['기간', '2026. 4.~6.'], ['팀', '11명'], ['내 역할', 'UX 리서치와 UX/UI 디자인']],
      links,
    },
  ],
}
