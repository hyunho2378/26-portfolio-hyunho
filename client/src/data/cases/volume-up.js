// Volume Up! 케이스 스터디 원고 v3. 출처: 발표 덱(public/pdf/volume-up.pdf, 16장) 원본 장을 덱 순서(배경, 문제, 현장 조사, 해결안, 검증, 모델)대로 싣고(public/case/volume-up/s/sNN.webp, 1920x1080),
// 현장 인터뷰 원문은 강원디자인전람회 판넬 원고(춘천_청소년도서관_A1_v8_텍스트원고.md), A1 판넬 원본 JPG(panel.webp).
// 배치는 덱을 따른다: 표지는 덱 1장(어둡게 누른 2층 사진 위 Gasoek One 로고, 오른쪽 위 팀 이름은 지움) 그대로, 본문은 흰 바탕 왼쪽 정렬과 덱의 영문 머리말(kicker), 해결안 장은 덱 파랑(#009FE3) 면, 맺음 장은 덱의 검은 장(#1A1A1A).
// 빼는 장: 얼굴이 보이는 현장 인터뷰 사진 장(4장), 덱 7장(표지와 같은 사진), 팀 이름이 있는 마지막 장(16장). 팀명과 팀원 이름, 행사 이름은 넣지 않는다.
// theme 출처: 피그마 Portfolio 파일 발표 덱 표지(429:7993)와 마지막 쪽(429:8523): 로고 Gasoek One 400과 색 #009FE3, 쪽 제목 Pretendard 700과 글자 #1A1A1A. 바탕 #FFFFFF와 검은 장 #1A1A1A는 발표 PDF 픽셀. 흰 바탕 머리말은 대비 때문에 #141414.
const s = (n, alt = '') => ({ src: `/case/volume-up/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const i = (n, w, h, alt) => ({ src: `/case/volume-up/${n}.webp`, w, h, alt })
const links = [{ label: '발표 자료 PDF', url: '/pdf/volume-up.pdf' }]

export default {
  id: 'volume-up',
  brand: '#009FE3',
  theme: {
    page: '#FFFFFF', ink: '#1A1A1A', accent: '#141414',
    alt: '#009FE3', altInk: '#141414', altAccent: '#141414',
    deep: '#1A1A1A', deepInk: '#FFFFFF', deepAccent: '#009FE3',
    band: '#009FE3', bandInk: '#141414',
    font: { title: "'Pretendard Variable', Pretendard, sans-serif", titleWeight: 700, titleTrack: '-0.025em' },
    device: 'bare',
    layout: 'left',
    motion: { text: 'slide', media: 'side', stagger: 90, parallax: 0.1, dur: 900 },
  },
  blocks: [
    {
      type: 'hero',
      logoTitle: true,
      title: 'Volume Up!',
      sub: '청소년이 소리를 고르고 직접 운영하는 청소년도서관 2층',
      cover: s(1, ''),
    },
    {
      type: 'lead',
      lead: '청소년이 찾지 않던 춘천시립청소년도서관 2층을 떠드는 곳과 조용한 곳으로 나누고, 중고등학교 동아리가 모인 운영위원회가 2층을 운영하게 했습니다.',
      body: ['새 건물과 새 인력 없이 지금의 2층 배치와 학교 동아리 제도를 다시 짰습니다. 매 학기 청소년 이용률이 다음 해 예산의 근거가 되도록 동아리 활동과 도서관 운영을 묶었습니다.'],
      dl: [
        ['기간', '2026. 6.~7.'],
        ['형태', '팀 프로젝트, 6명'],
      ],
      links,
    },
    {
      type: 'split',
      kicker: 'BACKGROUND',
      title: '도서관마저 청소년을 놓치고\u00a0있습니다',
      body: ['인구감소지역 청소년 152명 가운데 78.1%가 지역을 떠나고 싶다고 답했습니다. 출처: 이대학보, 「지방소년표류기」(2025. 9.)와 통계청 KOSIS 주민등록인구(2019~2024)'],
      media: { screen: s(2) },
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'PROBLEM STATEMENT',
      title: '머물 공간도, 올 이유도, 목소리 낼 곳도\u00a0없습니다',
      body: ['층 전체가 정숙이라 친구와 오는 청소년이 머물 자리가 없고, 서가와 규칙은 어른이 정합니다.'],
      media: { screen: s(3) },
    },
    {
      type: 'voices',
      kicker: 'FIELD RESEARCH',
      title: '청소년이 쓰라고 지은 도서관을 정작 청소년은 찾지 않았습니다',
      body: ['도서관 안에서 시니어 이용자 7명과 사서 1명, 매점 직원 3명을 만났습니다. 명동과 효자동 번화가에서는 중학생 12명과 고등학생 6명을 인터뷰했습니다.'],
      quotes: [
        ['남는 시간에 카페나 학원에 가요. 도서관은 자유롭게 행동할 수 있는 공간이 부족해요', '고등학생, 번화가 인터뷰'],
        ['저는 청소년 도서관이라는게 있는 줄도 몰랐어요', '중학생, 번화가 인터뷰'],
        ['아이들의 취향이 중요한데 어른들이 책을 놓으니까 안 오지', '도서관 매점 직원'],
      ],
    },
    {
      type: 'gallery',
      kicker: 'WHY HERE',
      title: '전용 만화방까지 열었지만 만화방은 비어\u00a0있었습니다',
      body: ['관장은 2층을 청소년이 머무는 공간으로 바꿔 달라고 직접 요청했고, 팀은 청소년의 공간을 청소년에게 돌려주는 쪽으로 문제를 정의했습니다.'],
      images: [s(5), s(6)],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'SOLUTION 01 / SPACE',
      title: '벽 대신 소리 크기로 2층을 다섯 구역으로\u00a0나눴습니다',
      body: ['구석의 만화방 자리는 반투명 유리방으로 바꾸고 가운데에는 누워도 되는 마루를 두었습니다. 창가에는 혼자 읽는 1인 부스를 남겼습니다.'],
      images: [s(8)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      kicker: 'SOLUTION 02 / GOVERNANCE',
      title: '어른이 정하던 도서관을 청소년이 직접\u00a0운영합니다',
      body: ['관내 중고등학교 도서부와 미술부, 방송부 같은 정규 동아리가 운영위원회를 꾸려 소리 구역 배치와 서가, 이용 규칙을 정합니다.'],
      media: { screen: s(9) },
    },
    {
      type: 'gallery',
      kicker: 'SYSTEM LINKAGE',
      title: '위원회 활동을 학교 동아리 제도에 넣어 참여가\u00a0이어집니다',
      body: ['위원회 활동은 창의적 체험활동(동아리)으로 편성해 수업 시간에 하고 생활기록부에 남깁니다. 졸업해도 후배에게 인수인계됩니다.'],
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'split',
      side: 'r',
      kicker: 'VALIDATION',
      title: '해결안을 들고 청소년을 다시\u00a0찾아갔습니다',
      body: ['명동 번화가를 다시 찾아 고등학생 2명과 중학생 2명에게 운영위원회와 대화 공간 안을 보여 줬습니다.'],
      media: { screen: s(11) },
    },
    {
      type: 'voices',
      quotes: [
        ['어른들이 ‘청소년 공간\'이라고 만들어 놓은 곳은 촌스러워서 안가는데, 직접 공간을 감성적으로 꾸밀 수 있다면 좋을 거 같아요.', '운영위원회 안, 재방문 인터뷰'],
        ['그런 공간이 생기면 비싼 돈 내고 만화 카페나 피씨방 안 가고 도서관에 갈 거 같고, 친구들과 모일 때도 먼저 고려할 거 같아요.', '대화 공간 안, 재방문 인터뷰'],
      ],
    },
    {
      type: 'gallery',
      kicker: 'BENCHMARK',
      title: '설계를 청소년에게 맡긴 도서관에 청소년이 다시\u00a0왔습니다',
      body: ['세종시립도서관 스페이스 이도와 전주시립도서관 우주로 1216, 수원 슬기생도서관 트윈웨이브를 살폈습니다.'],
      images: [s(12)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'STAKEHOLDER MODEL',
      title: '청소년 이용률이 다음 해 예산의 근거가\u00a0됩니다',
      body: ['청소년을 가운데 두고 학교와 도서관, 춘천시와 대학이 함께 도는 순환 모델과 공공 비즈니스 모델을 그렸습니다.'],
      images: [s(13), s(14)],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Key Message',
      title: '오지 않던 청소년이 친구를 초대하는 도서관',
      images: [s(15)],
      cols: 1,
    },
    {
      type: 'split',
      kicker: 'Panel',
      title: '조사와 해결안을 A1 판넬 한 장에 묶었습니다',
      body: ['발표 자료의 배경과 해결안, 이해관계자 순환도를 판넬 한 장에 다시 배치해 제5회 강원디자인전람회에 출품했습니다.'],
      media: { photo: i('panel', 1695, 2400, 'A1 판넬, 조망도와 장면은 AI 렌더') },
    },
    {
      type: 'credits',
      title: 'Volume Up!',
      body: ['작은 목소리에 볼륨을 높여 더 큰 변화를 만듭니다.'],
      dl: [['형태', '팀 프로젝트, 6명'], ['기간', '2026. 6.~7.'], ['출품', '제5회 강원디자인전람회']],
      links,
    },
  ],
}
