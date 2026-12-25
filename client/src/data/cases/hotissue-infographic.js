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
      sub: '유튜브 풍자 콘텐츠를 분석한 신문형 인포그래픽 포스터',
      cover: i('cover', 2400, 1134, ''),
    },
    {
      type: 'lead',
      lead: '코미디언 이수지의 채널 핫이슈지를 풍자와 조롱 사이에서 분석해 신문 한 면처럼 정리한 포스터입니다.',
      body: ['문화콘텐츠기초 수업의 5인 팀 과제에서 기획의 40%와 디자인의 90%를 맡았고, 발표 자료 21장도 같은 톤으로 맞췄습니다.'],
      dl: [
        ['기간', '2025. 4.~2025. 6.'],
        ['형태', '수업 팀 과제 포스터와 발표 자료, 5명'],
        ['내 역할', '기획 40%와 디자인 90%'],
        ['도구', 'Adobe Illustrator와 Photoshop'],
      ],
    },
    {
      type: 'band',
      tone: 'brand',
      statement: true,
      lead: '웃픈 시대의 블랙코미디',
      body: ['포스터 제목 핫이슈지 아래에 부제로 적은 문장입니다.'],
    },
    {
      type: 'gallery',
      kicker: 'Structure',
      title: '발표 차례 일곱 꼭지가 지면의 단 제목이 됐습니다',
      body: ['주제 선정 이유부터 종합적 해석과 결론까지 여섯 단을 포스터에 그대로 옮기고 마지막 꼭지에서 포스터를 소개했습니다.'],
      images: [s(2, '발표 차례')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Satire',
      title: '풍자는 사회 문제를 비추는 양날의 검입니다',
      body: ['권력과 위선을 비판하는 도구가 되기도 하고 특정 계층과 성별을 희화화하면 편견을 다시 만든다는 두 측면을 나란히 놓았습니다.'],
      images: [s(4, '디지털 풍자 콘텐츠의 영향력'), s(5, '사회적 파장과 접근성')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'Layout',
      title: '포스터는 신문처럼 제목 띠와 단으로 나눴습니다',
      body: ['회색 제목 띠 아래에 주제 선정 이유와 콘텐츠 설명을 단으로 나눠 글이 많은 분석을 한 면에 담았습니다.'],
      images: [i('grid-top', 2400, 740, '지면 위쪽 두 단')],
      cols: 1,
    },
    {
      type: 'gallery',
      kicker: 'Case Study',
      title: '대치동 도치맘 영상을 거울 치료 콘텐츠로 읽었습니다',
      body: ['극단적인 교육열과 명품 소비, 영어 남용을 과장한 장면이 한국 중산층 문화의 아이러니를 보여 준다고 정리했습니다.'],
      images: [s(7, '풍자로 보는 한국 사회의 단면')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Analysis',
      title: '짧은 유행어와 빠른 편집이 시청자를 끌어들입니다',
      body: ['밈화 전략과 시청자의 능동적 참여를 묶고, 대치맘 콘텐츠가 가능한 부모라는 환상을 다시 만든다는 비판을 덧붙였습니다.'],
      images: [s(9, '시청자를 어떻게 끌어들이는가'), s(10, '대치맘 집중 분석')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Criticism',
      title: '비판 시각은 선을 두른 단에 묶었습니다',
      body: ['풍자와 조롱을 가르는 기준과 우리가 던져야 할 질문을 오른쪽 단에 모아 다른 분석과 구분했습니다.'],
      images: [i('critique', 1869, 2341, '비판 시각 단'), i('conclusion', 1904, 1553, '종합적 해석과 결론 단')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'Analysis',
      title: '사교육과 계층, 권위를 웃음으로 해체합니다',
      body: ['현실 풍자가 공감과 해방으로 이어지고 과장된 연출이 현실을 비추는 거울이 되는 흐름을 정리했습니다.'],
      images: [s(12, '유머라는 이름의 세상 읽기')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'deep',
      kicker: 'Analysis',
      title: '풍자와 조롱 사이의 경계를 따로 짚었습니다',
      body: ['구조 비판에 공감이 더해지면 풍자이고, 외형 과장과 개인 희화화에 그치면 조롱이라는 기준을 세웠습니다.'],
      images: [s(14, '대치맘 패러디 논란'), s(15, '혐오 재현 논란')],
      cols: 2,
    },
    {
      type: 'gallery',
      kicker: 'Conclusion',
      title: '결론은 비판적 시청자의 자세로 맺었습니다',
      body: ['풍자 콘텐츠를 보는 사람에게 미디어 리터러시를, 만드는 사람에게 사회적 책임 의식을 요구했습니다.'],
      images: [s(18, '풍자 콘텐츠와 시청자의 자세')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      bg: 'alt',
      kicker: 'Poster',
      title: '지면 오른쪽 아래에 홍보 포스터를 실었습니다',
      body: ['풍자? 조롱?이라는 문구를 내건 포스터로 분석 지면과 다른 톤의 볼거리를 더했습니다.'],
      images: [i('poster', 1654, 2400, '포스터 전체'), i('inner-poster', 1303, 1979, '지면 속 홍보 포스터')],
      cols: 2,
    },
    {
      type: 'credits',
      title: '핫이슈지 밈 분석 포스터',
      body: ['문화콘텐츠기초 수업 팀 과제 결과물'],
      dl: [['기간', '2025. 4.~2025. 6.'], ['팀', '5명'], ['기여', '기획 40%와 디자인 90%']],
    },
  ],
}
