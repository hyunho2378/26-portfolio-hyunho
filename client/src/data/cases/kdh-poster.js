// 케이팝 데몬 헌터스 외전 티저 포스터 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/kdh-poster.pdf, 50쪽 중 20, 22, 35, 44쪽), 포스터 원본(작품/kdh-poster.png).
// 5인 팀 수업 프로젝트. 내 역할은 카드 contribution(기획 및 제작 100%) 범위인 포스터만 쓴다. 팀원 이름과 팀명은 넣지 않는다.
// theme 출처(2026. 12. 10.): 포스터 원본 픽셀. 검은 바탕 #0E0910, #010002, 보라 톤 바닥 #372634, 로고 보라 #7563E2, IN MY WILL 노랑 #E5DA23.
// 제목 서체: 포스터 IN MY WILL 글자는 Futura Medium과 대조해 같은 글자꼴로 보인다(유료). 무료로 가장 가까운 Jost(구글 폰트)를 쓴다. K-POP DEMON HUNTERS 로고는 원작 상표라 넣지 않는다.
// 2차(2026. 12. 10.): 원본 .ai와 .psd는 컴퓨터에서 찾지 못했다. 원본 PNG에서 맨 위 문구와 맨 아래 공개 정보 줄을 잘랐다. 크레딧 블록은 팀원 이름이 있어 쓰지 않는다.
const i = (n, w, h, alt) => ({ src: `/case/kdh-poster/${n}.webp`, w, h, alt })
const links = [
  { label: '프로젝트 포트폴리오', url: 'https://lgh1726.wixsite.com/in-my-will' },
  { label: '발표 자료 PDF', url: '/pdf/kdh-poster.pdf' },
]

export default {
  id: 'kdh-poster',
  brand: '#7563E3',
  theme: {
    page: '#0E0910', ink: '#FFFFFF', accent: '#E5DA23',
    alt: '#372634', altInk: '#FFFFFF', altAccent: '#E5DA23',
    deep: '#010002', deepInk: '#FFFFFF', deepAccent: '#E5DA23',
    band: '#7563E2', bandInk: '#010002',
    font: { title: "'Jost', 'Pretendard', sans-serif", titleWeight: 500, titleTrack: '0.02em', titleCase: 'uppercase', css: ['https://fonts.googleapis.com/css2?family=Jost:wght@500&display=swap'] },
    motion: { text: 'slide', media: 'wipe', stagger: 100, parallax: 0.1, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      title: 'IN MY WILL',
      sub: '케이팝 데몬 헌터스 외전 예고 포스터',
      cover: i('cover', 2400, 1350, ''),
    },
    {
      type: 'lead',
      lead: '주인공 루미가 내면의 악마와 싸우는 가상의 케이팝 데몬 헌터스 외전을 정하고 예고 포스터를 그렸습니다.',
      body: ['외전은 원작 2년 뒤 정체성의 혼란 속에서 자신만의 존재 가치를 찾아가는 루미의 성장 서사입니다. 팀이 외전을 함께 기획했고 저는 포스터 기획과 제작을 맡았습니다.'],
      dl: [
        ['기간', '2025. 11.~2025. 12.'],
        ['형태', '대중서사양식의 이해 수업 팀 프로젝트, 5명'],
        ['내 역할', '포스터 기획과 제작 100%'],
        ['도구', 'Google Gemini와 어도비 일러스트레이터, 포토샵'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: 'OTT 공식 포스터 형식으로 짰습니다',
      body: ['글로벌 OTT 플랫폼의 공식 포스터를 참고해 위에 한 줄 문구를 두고 아래에 제목과 공개 날짜를 모았습니다.'],
      images: [i('full', 1697, 2400, '포스터 전체')],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      title: '루미 캐릭터 디자인에 AI를 썼습니다',
      body: ['Google Gemini로 다듬은 루미를 화면 가운데에 세우고 노란 오드아이와 얼굴의 균열 무늬로 내면의 악마를 드러냈습니다.'],
      media: { photo: i('face', 1700, 1300, '') },
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '의상 한 벌을 흰색과 검은색으로 나눴습니다',
      body: ['몸 가운데를 기준으로 흰 쪽과 검은 쪽을 이어 붙여 선과 악이 한 사람 안에 함께 있는 양면성을 그렸습니다.'],
      media: { photo: i('outfit', 2400, 1800, '') },
    },
    {
      type: 'split',
      title: '가슴에는 깨진 나전칠기 장식을 달았습니다',
      body: ['균열이 간 나전칠기 사이로 빛이 새어 나오게 해 깨진 자리에서도 남는 본래의 모습을 표현했습니다.'],
      media: { photo: i('brooch', 1050, 1050, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: '배경을 대리석과 번개로 갈랐습니다',
      body: ['무너진 왕좌가 놓인 공간을 선을 뜻하는 대리석과 악을 뜻하는 번개로 나눠 루미의 혼란한 내면을 보여 줍니다.'],
      media: { photo: i('split-bg', 2400, 983, '') },
    },
    {
      type: 'gallery',
      title: '위에는 한 줄 문구, 아래에는 공개 정보를 뒀습니다',
      body: ['맨 위에 내면의 악마와 싸운다를 가는 글씨로 적고 맨 아래에 공개 플랫폼과 날짜, QR 코드를 한 줄로 모았습니다.'],
      images: [i('tagline', 2400, 377, '포스터 맨 위 문구'), i('release', 2400, 340, '포스터 맨 아래 공개 정보')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      images: [i('title', 2400, 852, '제목 글자')],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: 'IN MY WILL 예고 포스터',
      body: ['다섯 명이 기획한 외전의 갈등과 상징을 포스터 한 장에 담았습니다.'],
      dl: [['과목', '대중서사양식의 이해'], ['기간', '2025. 11.~2025. 12.'], ['팀', '5명']],
      links,
    },
  ],
}
