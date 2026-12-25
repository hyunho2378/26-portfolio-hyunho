// 마에로와 삐삐로 케이스 스터디 원고 v3. 출처: projects.js 카드, 발표 덱(public/pdf/maero.pdf)의 캐릭터 장(6, 7, 8, 9, 10, 14, 24장),
// 일러스트레이터 원본(09_캐릭터_디자인/전달_디자이너_20261031/3_일러스트원본/마에로와 삐삐로.ai, 200dpi 렌더)과 같은 폴더 계열 원본(pose-*, 마에로 캐릭터.ai 5쪽과 6쪽).
// 구성은 발표 덱 순서(SOLUTION, CHARACTER, CHARACTER DESIGN, 3-STATE SYSTEM, JOURNEY MATCH, KEY TAKEAWAY)와 덱 배치(미색 장 #FAFAFA에 왼쪽 정렬, 영문 대문자 머리말, 노란 강조, 검은 끝 장 #1F1D1B)를 따른다.
// 대외비 규칙: 모두의 창업 1R 사업계획서 수치와 설문, 인터뷰, 재단과 협력 내용, 멘토링, 매출과 단가, 시장 규모 장(2~5장, 11~13장, 15~23장)은 넣지 않는다. 표지(팀원 이름)도 뺐다. 팀명과 팀원 이름은 넣지 않는다.
// theme 출처: 덱 장 바탕 픽셀, 피그마 발표 파일 마에로와삐삐로(Ktz6nMxU2XNQN8y6idWfAE) 채우기(노랑 #F5C518, 글자 #261715), 캐릭터 이름 글꼴 BM DoHyeon(구글 폰트 Do Hyeon), 강조 fire #D7261E.
const i = (n, w, h, alt) => ({ src: `/case/maero/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/maero/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })
const links = [{ label: '인스타그램', url: 'https://www.instagram.com/maero_ppippiro/' }]

export default {
  id: 'maero',
  brand: '#F5C518',
  theme: {
    page: '#FAFAFA', ink: '#261715', accent: '#C21F18',
    alt: '#F5C518', altInk: '#261715', altAccent: '#261715',
    deep: '#1F1D1B', deepInk: '#FFFFFF', deepAccent: '#F5C518',
    band: '#1F4FE0', bandInk: '#FFFFFF',
    font: { title: "'Do Hyeon', 'Pretendard Variable', sans-serif", titleWeight: 400, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=Do+Hyeon&display=swap'] },
    motion: { text: 'slide', media: 'iris', stagger: 140, parallax: 0.1, dur: 1000 },
    device: 'panel',
    layout: 'left',
  },
  blocks: [
    {
      type: 'hero',
      title: '마에로',
      sub: '춘천마임축제 관객의 하루를 닮은 캐릭터 마에로와 삐삐로',
      cover: s(6, ''),
    },
    {
      type: 'lead',
      lead: '마에로는 축제에 처음 온 관객을 닮은 마임맨이고, 삐삐로는 말하지 않는 마에로의 감정을 대신 외치는 앵무새입니다.',
      body: ['마에로가 물과 불을 지나며 가면을 바꿔 쓰는 순서는 관객이 축제에 녹아드는 순서와 같습니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '축제 캐릭터 IP 기획, 4명 팀'],
        ['내 역할', '그래픽과 프로덕트 디자인'],
      ],
      links,
    },
    {
      type: 'gallery',
      kicker: 'SOLUTION',
      title: '관객의 하루를 담은 축제 캐릭터는 없었습니다',
      body: ['축제를 알리는 마스코트 몽도리 곁에 관객 자신을 비추는 캐릭터를 새로 세웠습니다.'],
      images: [s(7)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'CHARACTER',
      title: '마에로는 축제에 처음 온 관객을 닮았습니다',
      body: ['마에로는 말 대신 몸짓과 표정으로만 전하고, 삐삐로는 마에로가 망설일 때 먼저 길을 엽니다.'],
      images: [s(8)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Turnaround',
      title: '벡터 원본 한 장에 색과 턴어라운드를 모았습니다',
      body: ['일러스트레이터 원본 대지를 그대로 렌더했습니다. 마에로와 삐삐로를 정면과 측면, 후면으로 그렸습니다.'],
      images: [i('ai-sheet', 2400, 1697, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'CHARACTER DESIGN',
      title: '어느 각도에서 봐도 같은 캐릭터로 보이게 그렸습니다',
      body: ['다홍과 분홍, 연노랑에 흰색과 검은색을 더해 색을 정했습니다.'],
      images: [s(9)],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: '3-STATE SYSTEM',
      title: '마에로는 관객처럼 낯설게 왔다가 물과 불에 빠져듭니다',
      body: ['기본 마에로가 개막 아!水라장에서 파란 가면을 쓰고, 폐막 도깨비난장에서 빨간 가면을 씁니다.'],
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      kicker: 'JOURNEY MATCH',
      title: '관객이 축제에 빠져드는 순간마다 가면이 바뀝니다',
      body: ['개막과 축제 기간, 폐막 장면마다 삐삐로가 마에로에게 다른 가면을 건넵니다.'],
      images: [s(14)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Pose',
      title: '꽃을 건네고 그림을 그리는 포즈도 그렸습니다',
      body: ['일러스트레이터 원본에서 꽃을 든 마에로와 팔레트를 든 마에로를 그대로 옮겼습니다.'],
      images: [i('pose-flower', 1293, 1124, '꽃을 든 마에로와 삐삐로'), i('pose-painter', 1120, 974, '붓과 팔레트를 든 마에로')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Key Takeaway',
      title: '축제는 8일이지만 마에로는 365일이라는 문장으로 맺었습니다',
      images: [s(24)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: '마에로와 삐삐로',
      body: ['춘천마임축제 관객의 하루를 닮은 캐릭터 IP입니다.'],
      dl: [['기간', '2026'], ['팀', '4명'], ['내 역할', '그래픽과 프로덕트 디자인']],
      links,
    },
  ],
}
