// One Star per House 포스터 케이스 스터디 원고 v1. 출처: projects.js 카드, 포스터 원본(08. 전공 동아리/02. 아이소/1/One Star per House.png),
// 공모전 사이트 works.source.json id 17(description, aiUse), 공모전 사이트(beyond-the-known-dah.vercel.app) 수상 결과, 26-2 전시 사이트 소개 화면(2026. 12. 10. 캡처).
// 색: 포스터 하늘 픽셀 #295B6E(원본 축소 표본 최다색 부근), 구름 peach #F2C9B8과 별 gold #F5C84C, 밤 #0B1630은 26-2 전시 사이트 tokens.js(포스터에서 뽑은 값).
// 제목 글꼴: 포스터 제목 DAH EXHIBITION의 기하 고딕과 같은 Jost(전시 사이트 tokens.js sans). 전시 사이트 원고와 겹치지 않게 바탕은 포스터 하늘색으로 둔다.
// 배치: 포스터가 제목과 날짜를 왼쪽 끝에 붙여 쓰므로 layout left(offset은 표지 부제 칸이 좁아지는 렌더러 문제로 쓰지 않음). 포스터에 영문 소제목이 없어 kicker는 쓰지 않는다.
// AI 활용은 aiUse 원문 범위만 적는다. 학번과 다른 수상자 이름은 쓰지 않는다. 사이트 캡처의 학번은 가렸다.
const i = (n, w, h, alt) => ({ src: `/case/one-star-per-house/${n}.webp`, w, h, alt })
const D = [2400, 1500]
const links = [{ label: '공모전 사이트', url: 'https://beyond-the-known-dah.vercel.app/' }]

export default {
  id: 'one-star-per-house',
  brand: '#2F6F86',
  theme: {
    page: '#295B6E', ink: '#FBF7F2', accent: '#F5C84C',
    alt: '#F2C9B8', altInk: '#0E1B24', altAccent: '#0B1630',
    deep: '#0B1630', deepInk: '#FBF7F2', deepAccent: '#F5C84C',
    band: '#2F6F86', bandInk: '#FBF7F2',
    font: { title: "'Jost', 'Pretendard Variable', 'Pretendard', sans-serif", titleWeight: 400, titleTrack: '-0.01em', css: ['https://fonts.googleapis.com/css2?family=Jost:wght@400&display=swap'] },
    motion: { text: 'blur', media: 'iris', stagger: 120, parallax: 0.14, dur: 1100 },
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: 'One Star per House',
      sub: "집마다 한 사람씩 옥상에 올라 별 하나를 다는 동네",
      cover: i('cover', 2400, 1350, ''),
    },
    {
      type: 'lead',
      lead: "집마다 한 사람씩 옥상에 올라 별 하나를 다는 동네",
      dl: [
        ['기간', '2026. 11.'],
        ['형태', '전시 포스터, 개인 프로젝트'],
        ['내 역할', '단독 기획과 제작 100%'],
        ['도구', '미드저니 V7과 어도비 일러스트레이터, 클로드'],
      ],
      links,
    },
    {
      type: 'split',
      title: 'Key Visual',
      media: { photo: i('roof', 1300, 860, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: 'Story',
      media: { photo: i('right', 1073, 900, '') },
    },
    {
      type: 'split',
      title: 'Scale',
      media: { photo: i('star', 900, 900, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Process',
      media: { screen: i('ai-use', ...D, '') },
    },
    {
      type: 'gallery',
      full: true,
      cols: 1,
      title: 'Award',
      images: [i('full', 1697, 2400, '포스터 전체')],
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Website',
      media: { screen: i('exhibition', ...D, '') },
    },
    {
      type: 'credits',
      title: 'One Star per House',
      dl: [['기간', '2026. 11.'], ['형태', '개인 프로젝트'], ['도구', '미드저니 V7과 어도비 일러스트레이터, 클로드']],
      links,
    },
  ],
}
