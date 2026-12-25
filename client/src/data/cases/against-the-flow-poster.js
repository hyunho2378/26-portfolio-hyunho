// Against the Flow 전시 포스터 케이스 스터디 원고 v3. 1인 작업, 2026-1 전시회 포스터 공모전 최우수상.
// 원본: 제출본(01. 26-1학기/06. 전공 동아리/아이소/공모전/Against the Flow/20222583_주현호_Against the Flow.pdf, A2 1190.55 × 1683.78pt),
// 일러스트레이터 원본 전시회포스터.ai 대지 4개(80dpi, ab1~ab4), 전시회포스터2.ai 1쪽의 다른 시안(mistakes),
// 제출 설명(Against the Flow 설명.rtf)의 보행자 8명과 노란색 의미, AI 활용 범위.
// 수상: 운영위원회 LUCID 수상작 발표 게시물(14. 인스타게시물/08. 장서표:전시회포스터공모전/01. 결과/루시드_전시포스터수상작_2.png), 학번 줄은 잘라 냈다.
// 사용처: 전시 웹사이트(26-1-dah-exhibition.vercel.app) 첫 화면을 1440 × 900으로 녹화(2026. 12. 11., v/site.mp4). 사이트 제목 26-1 DAH EXHIBITION: Against the Flow.
// 배치: 포스터가 왼쪽 정렬(왼쪽 위 날짜, 왼쪽 아래 DAH EXHIBITION)이라 layout left. 표지는 웹사이트 첫 화면처럼 횡단보도 장면 위에 제목을 얹는다(kv).
// theme 출처: 포스터 원본 픽셀. 아스팔트 회색 #373A3C, 그림자 검정 #101113, 제목과 옷 노랑 #F0B61C. 제목 서체는 포스터 글자와 같은 Pretendard 굵은 자.
// 영문 소제목은 포스터에 없어 kicker를 쓰지 않는다. ChatGPT 원본 그림 파일은 쓰지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/against-the-flow-poster/${n}.webp`, w, h, alt })
const ab = (n, alt) => i(`ab${n}`, 1323, 1871, alt)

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
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      kv: i('cover', 2400, 1350, ''),
      title: 'Against the Flow',
      sub: '2026-1 디지털인문예술전공 프로젝트 전시회 공식 포스터',
    },
    {
      type: 'lead',
      lead: '휴대폰을 보며 걷는 군중 사이로 손잡은 부모와 아이만 반대로 걷는 횡단보도를 A2 포스터에 담았습니다.',
      body: ['2026년 6월 2일부터 4일까지 Campus Life Center 1층에서 열린 디지털인문예술전공 프로젝트 전시회의 포스터입니다. 전시회 포스터 공모전에서 최우수상을 받아 공식 포스터가 됐습니다.'],
      dl: [
        ['기간', '2026. 5.'],
        ['형태', '전시 포스터, 개인 프로젝트'],
        ['내 역할', 'AI와 그래픽 디자인 100%'],
        ['도구', '어도비 일러스트레이터와 포토샵'],
        ['수상', '2026-1 전시회 포스터 공모전 최우수상'],
      ],
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Layout',
      title: '위에는 날짜를 두고 아래에는 전시 이름을 크게 놓았습니다',
      body: ['06.02와 06.04 사이를 가는 선으로 잇고 아래쪽에 DAH EXHIBITION을 노란 글자로 두 줄에 걸쳐 놓았습니다.'],
      images: [i('full', 1697, 2400, '공모전 제출본, A2')],
      cols: 1,
    },
    {
      type: 'split',
      kicker: 'Key Visual',
      title: '부모와 아이만 손을 잡고 반대로 걷습니다',
      body: ['보행자 8명이 같은 쪽으로 흐르는 횡단보도에서 두 사람만 어떤 기기도 거치지 않고 서로의 손을 잡은 채 흐름을 거슬러 걷습니다.'],
      media: { photo: i('hands', 1550, 1600, '') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Crowd',
      title: '군중은 검은 코트에 휴대폰을 들었습니다',
      body: ['보행자 8명 모두 검은 단색 코트를 입고 휴대폰이나 헤드셋에 매여 있어 알고리즘이 요구하는 비슷함에 흡수된 도시를 보여 줍니다.'],
      media: { photo: i('walker', 1429, 1482, '휴대폰을 보며 걷는 보행자') },
    },
    {
      type: 'split',
      bg: 'alt',
      kicker: 'Color',
      title: '노란색은 신호색이자 어린이 보호색입니다',
      body: ['노란색은 도로 표지와 디지털 화면의 표준 신호색이면서 스쿨버스와 어린이 보호구역의 색이어서 두 사람의 옷과 전시 글자에만 썼습니다.'],
      media: { photo: i('yellow', 2400, 1026, '') },
    },
    {
      type: 'gallery',
      kicker: 'Exploration',
      title: '일러스트레이터 대지 4개에서 글자 배치를 골랐습니다',
      body: ['대지 1과 2는 제목만 두었고 대지 3과 4는 제목을 키운 뒤 아래에 2026-1 디지털인문예술전공 프로젝트 전시회 한 줄을 더했습니다.'],
      images: [ab(1, '대지 1'), ab(2, '대지 2'), ab(3, '대지 3'), ab(4, '대지 4')],
      cols: 2,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'deep',
      kicker: 'Exploration',
      title: '다른 시안에서는 지운 단어로 실수를 남겼습니다',
      body: ['콘크리트 바탕에 정밀과 효율 같은 영단어 4개를 빨간 선으로 지우고 MISTAKES만 남긴 시안도 함께 만들었습니다.'],
      media: { photo: i('mistakes', 1323, 1871, '전시회포스터2.ai 대지 1') },
    },
    {
      type: 'split',
      kicker: 'Process',
      title: '기획과 구도는 직접 정하고 베이스 사진만 생성했습니다',
      body: ['색과 배경 질감, 구도와 조리개, 셔터 속도는 AI 없이 정했고 생성한 베이스 사진을 포토샵과 일러스트레이터로 다듬었습니다.'],
      list: ['크기: A2, 420 × 594mm', '프롬프트 다듬기: Claude', '베이스 이미지: ChatGPT Image 2.0', '후보정: 포토샵과 일러스트레이터'],
      media: { photo: i('crowd', 1707, 2400, '') },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'Award',
      title: '최우수상을 받아 전시 공식 포스터가 됐습니다',
      body: ['디지털인문예술전공 운영위원회 LUCID가 연 전시회 포스터 공모전에서 최우수상을 받았습니다.'],
      media: { photo: i('award', 1600, 1946, '운영위원회 LUCID 수상작 발표 게시물') },
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Website',
      title: '전시 웹사이트도 횡단보도 장면으로 열립니다',
      body: ['전시 이름은 제18회 디지털인문예술전공 프로젝트 전시회: Against the Flow로 정해졌고 웹사이트 첫 화면 배경에 포스터의 횡단보도 장면이 쓰였습니다.'],
      images: [{ src: '/case/against-the-flow-poster/v/site.webp', video: '/case/against-the-flow-poster/v/site.mp4', w: 1920, h: 1200, alt: '전시 웹사이트 첫 화면' }],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'Against the Flow',
      body: ['2026년 1학기 디지털인문예술전공 프로젝트 전시회의 공식 포스터와 전시 이름으로 쓰였습니다.'],
      dl: [['기간', '2026. 5.'], ['형태', '개인 프로젝트'], ['도구', '어도비 일러스트레이터와 포토샵']],
      links: [{ label: '전시 웹사이트', url: 'https://26-1-dah-exhibition.vercel.app/' }],
    },
  ],
}
