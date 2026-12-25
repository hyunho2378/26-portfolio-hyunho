// '핫이슈지' 밈 분석 포스터 케이스 스터디 원고 v3. 5인 팀 과제, 내 역할은 카드 contribution 범위.
// 출처: 팀 발표 자료(public/pdf/hot-issue.pdf, 21장), 포스터 원본(~/Downloads/에이쁠 공구해조_핫이슈지 분석 포스터.pptx, A2 한 장, 작품/hotissue-infographic.png), projects.js 카드.
// 3차(2026. 12. 11.): 발표 자료 2~18쪽 가운데 9장을 1920 × 1080 원본 장 그대로 발표 순서대로 싣는다(public/case/hotissue-infographic/s/sNN.webp).
// 1쪽 표지는 학번과 이름이 있어 뺐고, 19쪽 포스터 소개는 지면 그림과 겹쳐 뺐다. 포스터의 팀원 이름과 학번, 지도교수 칸은 2차에서 흰색으로 지웠다.
// 배치: 덱이 제목을 가운데에 두고 밝은 회색 장(#F6F6F6)과 검은 장(#19191A)을 번갈아 쓰므로 layout 'center', 바탕은 #F6F6F6, bg 'deep'은 #19191A.
// 덱의 장 머리 글자는 한국어뿐이라 kicker는 쓰지 않는다.
// theme 출처: 덱 픽셀(#F6F6F6, #19191A)과 포스터 픽셀(글자 #201C1D, 유튜브 빨강 #CE2B26, 가면 노랑 #E0CE3C, 회색 제목 띠 #D4D3D1).
// 제목 서체: 포스터 제목 핫이슈지와 부제 글자를 여기어때 잘난체(무료)와 대조해 같은 글자꼴로 확인. 아이콘은 포스터 머리의 반쪽 웃는 가면(icons/mask.png).
const i = (n, w, h, alt) => ({ src: `/case/hotissue-infographic/${n}.webp`, w, h, alt })
const s = (n, alt = '') => ({ src: `/case/hotissue-infographic/s/s${String(n).padStart(2, '0')}.webp`, w: 1920, h: 1080, alt })

export default {
  id: 'hotissue-infographic',
  brand: '#B4B4B4',
  theme: {
    page: '#F6F6F6', ink: '#201C1D', accent: '#CE2B26',
    alt: '#D4D3D1', altInk: '#201C1D', altAccent: '#201C1D',
    deep: '#19191A', deepInk: '#FFFFFF', deepAccent: '#E0CE3C',
    band: '#CE2B26', bandInk: '#FFFFFF',
    font: { title: "'Jalnan', 'Pretendard', sans-serif", titleWeight: 400, titleTrack: '-0.01em', faces: [{ family: 'Jalnan', src: '/case/hotissue-infographic/fonts/Jalnan.woff', weight: 400 }] },
    motion: { text: 'mask', media: 'rise', stagger: 90, parallax: 0.06, dur: 800 },
    device: 'flat',
    layout: 'center',
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/hotissue-infographic/icons/mask.png',
      title: '핫이슈지',
      sub: "대중문화 밈 사회적 파급력 분석 인포그래픽 리포트",
      cover: i('cover', 2400, 1134, ''),
    },
    {
      type: 'lead',
      lead: "대중문화 밈 사회적 파급력 분석 인포그래픽 리포트",
      dl: [
        ['기간', '2025. 4.~2025. 6.'],
        ['형태', '수업 팀 과제 포스터와 발표 자료, 5명'],
        ['내 역할', '기획 40%와 디자인 90%'],
        ['도구', 'Adobe Illustrator와 Photoshop'],
      ],
    },
    {
      type: 'gallery',
      images: [s(2, '발표 차례')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(4, '디지털 풍자 콘텐츠의 영향력'), s(5, '사회적 파장과 접근성')],
      cols: 2,
    },
    {
      type: 'gallery',
      title: 'Layout',
      images: [i('grid-top', 2400, 740, '지면 위쪽 두 단')],
      cols: 1,
    },
    {
      type: 'gallery',
      images: [s(7, '풍자로 보는 한국 사회의 단면')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(9, '시청자를 어떻게 끌어들이는가'), s(10, '대치맘 집중 분석')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Criticism',
      images: [i('critique', 1869, 2341, '비판 시각 단'), i('conclusion', 1904, 1553, '종합적 해석과 결론 단')],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(12, '유머라는 이름의 세상 읽기')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      images: [s(14, '대치맘 패러디 논란'), s(15, '혐오 재현 논란')],
      cols: 2,
    },
    {
      type: 'gallery',
      images: [s(18, '풍자 콘텐츠와 시청자의 자세')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Poster',
      images: [i('poster', 1654, 2400, '포스터 전체'), i('inner-poster', 1303, 1979, '지면 속 홍보 포스터')],
      cols: 2,
    },
    {
      type: 'credits',
      title: '핫이슈지 밈 분석 포스터',
      dl: [['기간', '2025. 4.~2025. 6.'], ['팀', '5명'], ['기여', '기획 40%와 디자인 90%']],
    },
  ],
}
