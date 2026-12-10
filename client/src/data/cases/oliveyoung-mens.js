// 올리브영 맨즈에딧 UX 개선 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/oliveyoung-mens.pdf, 25장), projects.js 카드.
// 구성은 발표 덱 순서(SERVICE OVERVIEW에서 SOLUTION 03까지)와 덱 배치(#F5F5F5 장에 왼쪽 정렬, 영문 대문자 머리말, 올리브 그린 표지와 끝 장)를 따른다.
// 장 그림은 덱 원본 장 17장을 1920x1080으로 그대로 실었다(s/sNN.webp). 뺀 장: 표지(학번과 이름), 3장과 5~7장(회사 매출과 수익 구조), 17~18장 페르소나(인물 사진 출처 미확인), 25장 감사 장.
// 배포된 앱이 없어 녹화 영상은 없다.
// 카드와 PDF에 내 역할이 적혀 있지 않아 역할 줄을 넣지 않았다. 팀원 이름과 학번, 인터뷰 참여자 이름은 넣지 않는다. 인터뷰 인용은 PDF 원문 그대로.
// theme 출처: 피그마 Portfolio 파일 정리본 "올리브영 맨즈에딧 UX 개선" 구역(127:11057) 채우기(장표 바탕 #F5F5F5 20장, 올리브 그린 #82DC28, 글자 #2D2D2D와 #1A1A1A. 검사 기준상 #2D2D2D는 회색으로 잡혀 #1A1A1A를 글자색으로 썼다),
// 제목 글꼴은 장표 제목에 쓴 Pretendard 700. 피부 고민 아이콘은 개선 화면의 icon row(건조함, 여드름, 기름진 얼굴, 모공)를 SVG로 내보냈다.
// 올리브영 로고는 회사 상표라 넣지 않았다.
// 표지 화면 fig-home, fig-search, fig-result는 같은 구역의 mockup 프레임(1176:240371, 1176:240277, 1176:240411)을 주석 없이 내보냈다. crop-s* 그림은 개선 전후 화면에서 바뀐 부분만 잘랐다.
const i = (n, w, h, alt) => ({ src: `/case/oliveyoung-mens/${n}.webp`, w, h, alt })
const ic = (n) => `/case/oliveyoung-mens/icons/${n}.svg`

const s = (n, alt = '') => ({ src: `/case/oliveyoung-mens/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })

export default {
  id: 'oliveyoung-mens',
  brand: '#82DC28',
  theme: {
    page: '#F5F5F5', ink: '#1A1A1A', accent: '#1A1A1A',
    alt: '#82DC28', altInk: '#1A1A1A', altAccent: '#1A1A1A',
    deep: '#1A1A1A', deepInk: '#FFFFFF', deepAccent: '#82DC28',
    band: '#82DC28', bandInk: '#1A1A1A',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.02em' },
    motion: { text: 'mask', media: 'side', stagger: 110, parallax: 0.06, dur: 850 },
    device: 'flat',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: '맨즈에딧',
      sub: '올리브영 앱에서 남성 사용자가 피부 고민으로 제품을 찾는 화면 개선',
      layout: 'bleed',
      phones: [
        i('fig-search', 1023, 2271, ''),
        i('fig-home', 1023, 2271, ''),
        i('fig-result', 1023, 2271, ''),
      ],
    },
    {
      type: 'lead',
      lead: '올리브영 앱의 남성 전용 공간 맨즈에딧에서 남성 사용자가 자기 피부 고민으로 제품을 찾고 앱 안에서 구매를 판단하도록 화면을 고쳤습니다.',
      body: ['설문과 카드 소팅, 맥락적 질문법과 심층 인터뷰를 차례로 진행하고 발견점마다 개선 화면을 만들었습니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '디지털디자인 3 수업 팀 프로젝트, 3명'],
      ],
    },
    {
      type: 'gallery',
      kicker: 'SERVICE OVERVIEW',
      title: '맨즈에딧은 올리브영 앱 안의 남성 전용 공간입니다',
      body: ['올리브영 앱을 중심으로 유저와 입점 브랜드, 오프라인 매장이 이어지는 서비스 맵을 먼저 그렸습니다.'],
      images: [s(2), s(4)],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'BACKGROUND',
      title: '남성 뷰티 시장이 커지며 맨즈에딧도 넓어졌습니다',
      body: ['연구 목표는 맨즈에딧 안에서 남성 사용자의 탐색을 분석하고 개선 방향을 찾는 일로 잡았습니다.'],
      images: [s(8)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'RESEARCH METHOD',
      title: '앱을 떠난 남성과 탐색에 실패한 남성을 따로 만났습니다',
      body: ['여성 대리 구매자까지 그룹을 나누고 설문과 카드 소팅, 맥락적 질문법을 거쳐 심층 인터뷰로 마무리했습니다.'],
      images: [s(9)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'SURVEY',
      title: '설문 응답자 26명 중 16명이 맨즈에딧을 처음 알았습니다',
      body: ['2026년 4월 28일부터 5월 7일까지 최근 6개월 안에 앱을 쓴 20~30대 남성에게 구글 폼으로 물었습니다.'],
      images: [s(10)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'CARD SORTING',
      title: '참여자 4명 모두 모르는 용어부터 빼고 카드를 묶었습니다',
      body: ['앱 전문 용어 10장과 남성이 쓰는 말 10장을 섞어 주었고 참여자는 제품 기능 대신 자기 고민으로 카드를 나눴습니다.'],
      images: [s(11)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'CONTEXTUAL INQUIRY',
      title: '참여자 3명은 카테고리 대신 검색창을 먼저 눌렀습니다',
      body: ['탐색에 실패한 경험이 있는 남성이 실제 앱을 60분 동안 조작하는 모습을 옆에서 지켜봤습니다.'],
      images: [s(12)],
      cols: 1,
      full: true,
    },
    {
      type: 'voices',
      kicker: 'IN-DEPTH INTERVIEW',
      title: '세 그룹 모두 앱 밖에서 문제를 풀었습니다',
      body: ['그룹마다 60분 반구조화 인터뷰를 했고 말한 그대로 옮깁니다.'],
      quotes: [
        ['사고 싶으면 키워드 중심으로 검색 후 직접가서 구매한다', '앱 이탈 남성'],
        ['내가 원하는 건 어디 있지, 계속 밑으로 내리는데 내가 원하는 카테고리가 어디 있는지 모르겠다', '탐색 실패 남성'],
        ['동생이 직접 앱을 눌러볼 것 같지 않아 진입 자체에서 어려울 것 같다', '대리 구매 여성'],
      ],
      photos: [s(13, '심층 인터뷰 개요와 결과')],
    },
    {
      type: 'gallery',
      kicker: 'AFFINITY DIAGRAM',
      title: '관찰과 인터뷰 노트 238개를 13개 그룹으로 묶었습니다',
      body: ['맥락적 질문법 3명과 심층 인터뷰 7명의 말을 노트로 옮겨 같은 뜻끼리 모았습니다.'],
      images: [s(14, '어피니티 노트 수집'), s(15, '그룹화')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'RESEARCH SYNTHESIS',
      title: '발견 장벽과 진입 장벽에서 두 번 이탈했습니다',
      body: ['맨즈에딧을 모르는 단계와 알고도 들어가지 않는 단계에서 사용자가 빠져나갔습니다.'],
      images: [s(16)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'CUSTOMER JOURNEY MAP',
      title: '번들거림으로 검색해도 앱은 전문 용어로 답했습니다',
      body: ['맨즈에딧 버튼은 광고로 보여 눌리지 않았고 들어와도 예상과 다른 구성에 당황했습니다.'],
      images: [s(19)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'FINDINGS',
      title: '세범컨트롤 같은 분류 용어를 사용자는 알아보지 못했습니다',
      body: ['사용자는 번들거림과 건조함 같은 증상으로 생각하는데 앱은 어려운 용어로 제품을 진열했습니다.'],
      images: [s(20)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'UX STRATEGY',
      title: '피부 고민 입구와 증상 태그, 상단 키워드를 전략으로 정했습니다',
      body: ['발견점을 시사점으로 묶고 시사점마다 화면에서 바꿀 자리를 하나씩 정했습니다.'],
      images: [s(21)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      icon: ic('skin-dry'),
      kicker: 'SOLUTION 01',
      title: '홈 위쪽에서 피부 고민을 골라 제품을 모아 봅니다',
      body: ['쿠폰과 타임세일 광고 사이에 피부 고민 카드를 넣고 건조함이나 모공 같은 칩을 누르면 맞는 제품만 보여 줍니다.'],
      images: [s(22)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'SOLUTION 02',
      title: '번들거림이라고 검색해도 제품이 나옵니다',
      body: ['개선 전에는 번들거림을 검색하면 결과가 없었고 개선 뒤에는 제품명 아래 자연어 태그로 용도를 바로 봅니다.'],
      images: [s(23)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      icon: ic('skin-pore'),
      kicker: 'SOLUTION 03',
      title: '상세 페이지 위쪽에서 바르는 순서와 고민을 봅니다',
      body: ['스킨에서 선크림까지 바르는 순서 가운데 보는 제품의 자리를 칠하고 맞는 피부 고민 키워드를 붙였습니다.'],
      images: [s(24)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: '맨즈에딧 UX\u00a0개선',
      body: ['남성 사용자가 피부 고민으로 제품을 찾도록 올리브영 앱 화면을 다시 설계했습니다.'],
      dl: [['기간', '2026'], ['팀', '3명']],
      links: [{ label: '발표 자료 PDF', url: '/pdf/oliveyoung-mens.pdf' }],
    },
  ],
}
