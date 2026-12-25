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
      sub: '2026-2 전시회 포스터 공모전 최우수상',
      cover: i('cover', 2400, 1350, ''),
    },
    {
      type: 'lead',
      lead: '해 질 무렵 집마다 한 사람씩 옥상에 올라 별 하나를 다는 동네를 전시 포스터에 담았습니다.',
      body: [
        '밤이 되면 여러 나라 동네가 단 별이 모여 별자리 하나를 이룬다는 이야기로 공모전 주제인 글로컬을 그렸습니다.',
        '2026-2 전시회 포스터 공모전 BEYOND THE KNOWN에서 최우수상을 받았고 제19회 디지털인문예술전공 프로젝트 전시회 포스터로 쓰였습니다.',
      ],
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
      kicker: 'Key Visual',
      title: '옥상에 선 사람이 하늘을 올려다봅니다',
      body: ['분홍 구름이 낀 해 질 무렵 물탱크 옆 옥상에 선 사람이 하늘로 이어진 실을 붙잡고 있습니다.'],
      media: { photo: i('roof', 1300, 860, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      kicker: 'Story',
      title: '집마다 한 사람씩 올라가 별 하나를 답니다',
      body: ['아랫집 벽과 지붕에도 사다리를 오르는 사람을 두어 해가 지기 전 동네 곳곳에서 별을 다는 장면을 만들었습니다.'],
      media: { photo: i('right', 1073, 900, '') },
    },
    {
      type: 'split',
      kicker: 'Scale',
      title: '화면에서 가장 작은 요소를 별로 두었습니다',
      body: ['관람객은 옥상에 선 사람의 시선을 따라 올라가다 제목 옆 하늘에 걸린 작은 별을 찾게 됩니다.'],
      media: { photo: i('star', 900, 900, '') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Process',
      title: 'AI는 장면 생성과 배치 스크립트에 썼습니다',
      body: ['공모 요강에 따라 AI 활용 내역을 공모전 사이트의 작품 창에 함께 공개했습니다.'],
      list: [
        '이미지 생성은 미드저니 V7, 보정은 어도비 일러스트레이터',
        '주제 해석과 장면 설정은 직접 맡고 기획안 정리와 문구는 클로드와 논의',
        '서체와 날짜 표기는 직접 정하고 일러스트레이터 배치 스크립트는 클로드가 작성',
      ],
      media: { screen: i('ai-use', ...D, '') },
    },
    {
      type: 'gallery',
      full: true,
      cols: 1,
      kicker: 'Award',
      title: '포스터 공모전에서 최우수상을 받았습니다',
      body: ['2026-2 디지털인문예술전공 프로젝트 전시회 포스터 공모전 출품작 20점 가운데 최우수상으로 뽑혔습니다.'],
      images: [i('full', 1697, 2400, '포스터 전체')],
    },
    {
      type: 'split',
      bg: 'alt',
      kicker: 'Website',
      title: '전시회 웹사이트도 포스터 색으로 꾸몄습니다',
      body: ['전시회 웹사이트는 포스터의 하늘과 구름, 별 색으로 화면을 꾸미고 소개 페이지에 포스터와 작품 설명을 실었습니다.'],
      media: { screen: i('exhibition', ...D, '') },
    },
    {
      type: 'credits',
      title: 'One Star per House',
      body: ['2026-2 전시회 포스터 공모전 최우수상을 받고 제19회 디지털인문예술전공 프로젝트 전시회 포스터로 쓰였습니다.'],
      dl: [['기간', '2026. 11.'], ['형태', '개인 프로젝트'], ['도구', '미드저니 V7과 어도비 일러스트레이터, 클로드']],
      links,
    },
  ],
}
