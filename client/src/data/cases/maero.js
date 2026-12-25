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
      sub: "축제에 녹아드는 여정을 담은 캐릭터 IP 비즈니스",
      cover: s(6, ''),
    },
    {
      type: 'lead',
      lead: "마에로는 축제에 처음 온 관객을 닮은 마임맨이고, 삐삐로는 말하지 않는 마에로의 감정을 대신 외치는 앵무새입니다. 마에로가 물과 불을 지나며 가면을 바꿔 쓰는 순서는 관객이 축제에 녹아드는 순서와 같고, 장면마다 만나는 가면 굿즈가 그날의 기억을 손에 남깁니다.",
      dl: [
        ['기간', '2026'],
        ['형태', '축제 캐릭터 IP 기획, 4명 팀'],
        ['내 역할', '그래픽과 프로덕트 디자인'],
      ],
      links,
    },
    {
      type: 'gallery',
      images: [s(7)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(8)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Turnaround',
      images: [i('ai-sheet', 2400, 1697, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(9)],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(10)],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      images: [s(14)],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Pose',
      images: [i('pose-flower', 1293, 1124, '꽃을 든 마에로와 삐삐로'), i('pose-painter', 1120, 974, '붓과 팔레트를 든 마에로')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(24)],
      cols: 1,
      full: true,
    },
    {
      type: 'credits',
      title: '마에로와 삐삐로',
      dl: [['기간', '2026'], ['팀', '4명'], ['내 역할', '그래픽과 프로덕트 디자인']],
      links,
    },
  ],
}
