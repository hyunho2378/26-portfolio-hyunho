// 웰로우 케이스 스터디 원고. 출처: projects.js 카드, 포스터(public/thumbs/wellow.png), 피그마 보고서 파일(UI 쪽 화면과 UX 보고서 쪽, 2026. 12. 10. 열람).
// PDF가 없다. 설문 수치와 외부 통계, 인터뷰 참여자 이름은 넣지 않는다. 인용은 피그마 보고서 원문 그대로.
// theme 출처: 피그마 보고서 파일 UI 쪽(1:2) 채우기(화면 바탕 #FFFFFF, 브랜드 파랑 #1E44FC, 라임 #D1FF42, 글자 #0E101F, 어두운 면 #01031A),
// 워드마크는 온보딩 시작 화면 글자 노드(10:1251, League Gothic)를 SVG로 내보냈다. 포스터 픽셀 대표색도 흰색과 #1840F8 계열 파랑이다.
// 표지 화면 ob-start, ob-name, ob-body는 같은 파일 온보딩 프레임(10:1247, 10:1219, 10:1165)을 내보냈다. 본문 블록과 겹치지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/wellow/${n}.webp`, w, h, alt })
const P = [786, 1704]
const links = [{ label: '피그마 보고서 열기', url: 'https://www.figma.com/design/0x8rjGHE6m1qeU0Ggb0eaF/' }]

export default {
  id: 'wellow',
  brand: '#1C43FB',
  theme: {
    page: '#FFFFFF', ink: '#0E101F', accent: '#1E44FC',
    alt: '#1E44FC', altInk: '#FFFFFF', altAccent: '#D1FF42',
    deep: '#01031A', deepInk: '#FFFFFF', deepAccent: '#D1FF42',
    band: '#1E44FC', bandInk: '#FFFFFF',
    font: { title: "'League Gothic', 'Pretendard Variable', sans-serif", titleWeight: 400, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=League+Gothic&display=swap'] },
    motion: { text: 'fade', media: 'iris', stagger: 120, parallax: 0.1, dur: 1000 },
    device: 'bare',
    flow: 'straight',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/wellow/icons/wellow-logo.svg',
      logoTitle: true,
      title: 'Wellow',
      sub: '비수도권 2030 청년에게 AI가 오늘의 운동을 골라 주고 기록을 나누는 서비스',
      layout: 'canvas',
      phones: [i('ob-start', ...P, ''), i('ob-name', ...P, ''), i('ob-body', ...P, '')],
    },
    {
      type: 'lead',
      lead: '운동 인프라가 부족한 비수도권 청년이 오늘 몸 상태에 맞는 짧은 운동을 받고 동네에서 함께할 사람과 장소를 찾는 앱을 디자인했습니다.',
      body: ['청년들은 운동이 필요한 줄 알지만 시작할 계기와 함께할 사람이 없어 며칠 만에 그만두었습니다.'],
      dl: [
        ['기간', '2026. 4.~6.'],
        ['형태', 'UX/UI 전공 동아리 팀 프로젝트, 11명'],
        ['내 역할', 'UX 리서치와 UX/UI 디자인'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: '청년들은 건강을 몸이 가벼운 느낌으로 말했습니다',
      body: ['인터뷰한 청년 모두 건강을 숫자로 말하지 않았습니다. 그래서 동네에서 함께 운동할 사람과 가벼운 루틴, 느낌 중심 피드백으로 서비스를 짰습니다.'],
      images: [i('solutions', 2159, 1157, '해결 방향')],
      cols: 1,
      full: true,
    },
    {
      type: 'voices',
      bg: 'alt',
      title: '춘천과 원주 청년 7명을 인터뷰했습니다',
      body: [
        '2026년 5월 비수도권과 수도권 청년에게 온라인 설문을 하고, 춘천과 원주의 20~30대를 반구조화 인터뷰로 만났습니다.',
      ],
      quotes: [
        ['루틴을 지켜야 한다는 압박이 스트레스가 되어서 앱을 하루 만에 삭제했다.', '루틴 압박'],
        ['3주라는 짧은 목표여서 끝까지 할 수 있었고, 그 뒤에도 계속 뛰게 됐다.', '짧은 목표'],
        ['SNS나 유튜브로 정보는 찾기 쉬워졌지 그 정보가 나에게 적합한지는 모르겠어요', '정보의 적합성'],
      ],
    },
    {
      type: 'split',
      title: '오늘 상태를 고르면 AI가 30분 루틴을 추천합니다',
      body: ['컨디션과 장소, 쓸 수 있는 시간을 고르면 러닝이나 사이클처럼 지금 바로 할 수 있는 운동 2개를 제안합니다.'],
      media: { pair: [i('check', ...P, ''), i('ai', 786, 1818, '')], labels: ['오늘 나의 상태', 'AI 추천 운동'] },
    },
    {
      type: 'split',
      side: 'r',
      title: '내 주변 공원과 코트를 지도에서 찾습니다',
      body: ['러닝과 배드민턴 같은 종목을 고르면 가까운 운동 장소와 다른 사용자의 짧은 후기가 함께 나옵니다.'],
      media: { pair: [i('near', ...P, ''), i('map', ...P, '')], labels: ['장소 목록', '지도'] },
    },
    {
      type: 'split',
      title: '연속 방문과 한 주 기록으로 꾸준함을 봅니다',
      body: ['홈에서 연속 방문 일수와 오늘 목표를 확인하고, 통계 화면에서 한 주 활동과 스트레스 지수를 그래프로 봅니다.'],
      media: { pair: [i('home', 786, 1948, ''), i('stats', 786, 2086, '')], labels: ['홈', '이번 주 통계'] },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '함께 운동할 크루와 기록을 나눕니다',
      body: ['커뮤니티에서 크루를 모으고, 아카이브 달력에 남긴 운동 사진을 다시 볼 수 있습니다.'],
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
