// Against the Flow 전시 포스터 케이스 스터디 원고. 출처: projects.js 카드(objective, strategy, outcome, role), 포스터 원본(작품/against-the-flow.png).
// 1인 작업. 카드 role의 AI/Graphic Design 범위에서 AI 사용을 적는다.
// theme 출처(2026. 12. 10.): 포스터 원본 픽셀. 아스팔트 회색 #373A3C, 그림자 검정 #101113, 제목과 옷 노랑 #F0B61C.
// 제목 서체: 포스터 DAH EXHIBITION과 날짜 글자는 Pretendard(라틴 글자 Inter 계열) 굵은 자로 보인다. 사이트 기본 Pretendard를 800으로 쓴다. 로고와 아이콘은 포스터에 없다.
// 2차(2026. 12. 10.): 공모전 제출 설명(01. 26-1학기/06. 전공 동아리/아이소/공모전/Against the Flow/Against the Flow 설명.rtf)에서 보행자 8명, 노란색 의미, AI 활용(Claude, ChatGPT Image 2.0, 후보정)을 가져왔다.
// 크기 A2는 제출 PDF(20222583_주현호_Against the Flow.pdf, 1190.55 × 1683.78pt). 대지 비교는 전시회포스터.ai 4쪽을 60dpi로 뽑아 나란히 붙였다. ChatGPT 원본 그림 파일은 쓰지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/against-the-flow-poster/${n}.webp`, w, h, alt })

export default {
  id: 'against-the-flow-poster',
  brand: '#D6A622',
  theme: {
    page: '#373A3C', ink: '#FFFFFF', accent: '#F0B61C',
    alt: '#F0B61C', altInk: '#101113', altAccent: '#101113',
    deep: '#101113', deepInk: '#FFFFFF', deepAccent: '#F0B61C',
    band: '#F0B61C', bandInk: '#101113',
    font: { title: "'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.02em' },
    motion: { text: 'mask', media: 'curtain', stagger: 100, parallax: 0.1, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      title: 'Against the Flow',
      sub: '2026-1 디지털인문예술전공 프로젝트 전시회 공식 포스터',
      cover: i('cover', 2400, 1350, ''),
    },
    {
      type: 'lead',
      lead: '휴대폰을 보며 걷는 군중 사이로 손잡은 부모와 아이만 반대로 걷는 횡단보도를 포스터에 담았습니다.',
      body: ['2026년 6월 2일부터 4일까지 Campus Life Center 1층에서 열린 디지털인문예술전공 프로젝트 전시회의 포스터입니다. 전시회 포스터 공모전에서 최우수상을 받아 공식 포스터가 됐습니다.'],
      dl: [
        ['기간', '2026. 5.'],
        ['형태', '전시 포스터, 개인 프로젝트'],
        ['내 역할', 'AI와 그래픽 디자인, 단독 기획과 제작 100%'],
        ['도구', '어도비 일러스트레이터와 포토샵'],
        ['수상', '2026-1 전시회 포스터 공모전 최우수상'],
      ],
    },
    {
      type: 'split',
      title: '부모와 아이만 손을 잡고 반대로 걷습니다',
      body: ['보행자 8명이 같은 방향으로 흐르는 횡단보도에서 두 사람만 서로의 손을 잡고 흐름을 거슬러 걷습니다.'],
      media: { photo: i('hands', 1550, 1600, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: '군중은 무채색 옷에 휴대폰을 들었습니다',
      body: ['보행자 8명 모두 검은 코트를 입고 휴대폰이나 헤드셋을 들어 같은 화면을 보며 걷는 도시를 보여 줍니다.'],
      media: { photo: i('walker', 1429, 1482, '휴대폰을 보며 걷는 보행자') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: '노란색은 신호색이자 어린이 보호색입니다',
      body: ['노란색은 도로 표지와 디지털 화면의 표준 신호색이자 스쿨버스와 어린이 보호구역의 색이어서 두 사람의 옷과 전시 글자에만 썼습니다.'],
      media: { photo: i('yellow', 2400, 1026, '') },
    },
    {
      type: 'gallery',
      title: '대지 4개에서 제목 크기와 설명 줄을 바꿔 봤습니다',
      body: ['일러스트레이터 원본의 대지 4개입니다. 앞의 2개는 제목만 두었고 뒤의 2개는 제목을 키우고 아래에 전시 이름 한 줄을 더했습니다.'],
      images: [i('artboards', 2400, 824, '원본 대지 1부터 4까지')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      title: 'A2 크기로 만들고 사진을 다듬었습니다',
      body: ['기획과 구도, 색 설정은 AI 없이 정했고 베이스 사진을 생성한 뒤 포토샵과 일러스트레이터로 다듬었습니다.'],
      list: ['크기: A2, 420 × 594mm', '프롬프트 다듬기: Claude', '베이스 이미지: ChatGPT Image 2.0', '후보정: 포토샵과 일러스트레이터'],
      media: { photo: i('full', 1697, 2400, '포스터 전체') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '최우수상을 받아 공식 포스터가 됐습니다',
      body: ['위에는 전시 날짜와 장소, 아래에는 전시 제목을 두고 가운데는 횡단보도 장면으로 채웠습니다.'],
      images: [
        i('detail', 1697, 2400, '손잡은 부모와 아이'),
        i('detail2', 1697, 2400, '전시 날짜와 장소'),
      ],
      cols: 2,
      full: true,
    },
    {
      type: 'credits',
      title: 'Against the Flow',
      body: ['2026년 1학기 디지털인문예술전공 프로젝트 전시회의 공식 포스터로 쓰였습니다.'],
      dl: [['기간', '2026. 5.'], ['형태', '개인 프로젝트'], ['도구', '어도비 일러스트레이터와 포토샵']],
    },
  ],
}
