// '핫이슈지' 밈 분석 포스터 케이스 스터디 원고. 그래픽 작품 구조. 5인 팀 과제, 내 역할은 카드 contribution 범위.
// 출처: projects.js 카드, 원본 포스터(작품/hotissue-infographic.png) 글자. 포스터의 팀원 이름과 학번, 지도교수 칸은 흰색으로 지웠다.
// 발표 PDF(public/pdf/hot-issue.pdf)는 1쪽에 학번과 이름이 있어 링크하지 않는다.
// theme 출처(2026. 12. 10.): 원본 포스터 픽셀. 바탕 흰색(#FFFFFF), 글자와 테두리 #201C1D, 유튜브 아이콘 빨강 #CE2B26, 가면 노랑 #E0CE3C, 회색 제목 띠 #D4D3D1.
// 제목 서체: 포스터 제목 핫이슈지와 부제 글자를 여기어때 잘난체(무료)와 대조해 같은 글자꼴로 확인. 웹폰트는 projectnoonnu jsdelivr 파일을 fonts/에 복사.
// 아이콘: 포스터 머리의 반쪽 웃는 가면을 원본 PNG에서 잘라 바탕만 투명하게 바꿨다(icons/mask.png).
// 2차(2026. 12. 10.): 발표 PDF 2쪽 차례(학번 없음)를 150dpi로 뽑아 toc로 쓴다. text는 원본 포스터 주제 선정 이유 단 크롭.
const i = (n, w, h, alt) => ({ src: `/case/hotissue-infographic/${n}.webp`, w, h, alt })

export default {
  id: 'hotissue-infographic',
  brand: '#B4B4B4',
  theme: {
    page: '#FFFFFF', ink: '#201C1D', accent: '#CE2B26',
    alt: '#D4D3D1', altInk: '#201C1D', altAccent: '#201C1D',
    deep: '#201C1D', deepInk: '#FFFFFF', deepAccent: '#E0CE3C',
    band: '#CE2B26', bandInk: '#FFFFFF',
    font: { title: "'Jalnan', 'Pretendard', sans-serif", titleWeight: 400, titleTrack: '-0.01em', faces: [{ family: 'Jalnan', src: '/case/hotissue-infographic/fonts/Jalnan.woff', weight: 400 }] },
    motion: { text: 'mask', media: 'rise', stagger: 90, parallax: 0.06, dur: 800 },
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
      body: ['문화콘텐츠기초 수업의 5인 팀 과제에서 기획의 40%와 디자인의 90%를 맡았습니다.'],
      dl: [
        ['기간', '2025. 4.~2025. 6.'],
        ['형태', '수업 팀 과제 포스터, 5명'],
        ['내 역할', '기획 40%와 디자인 90%'],
        ['도구', 'Adobe Illustrator와 Photoshop'],
      ],
    },
    {
      type: 'list',
      title: '발표 차례를 그대로 지면의 단으로 옮겼습니다',
      body: ['팀 발표 자료 21쪽의 차례 01부터 06까지가 포스터의 단 제목이 됐습니다.'],
      items: [
        { k: '01 주제 선정 이유', t: '사회 풍자, 논란을 품다' },
        { k: '02 콘텐츠 설명', t: '풍자로 보는 한국 사회의 단면' },
        { k: '03 콘텐츠 분석', t: '시청자를 어떻게 끌어들이는가' },
        { k: '04 사회문화적 분석', t: '유머라는 이름의 세상 읽기' },
        { k: '05 비판적 시각', t: '풍자와 조롱 사이의 경계' },
        { k: '06 종합과 결론', t: '풍자 콘텐츠 소비와 비판적 시선' },
      ],
    },
    {
      type: 'gallery',
      images: [i('toc', 2400, 1350, '팀 발표 자료의 차례 쪽')],
      cols: 1,
    },
    {
      type: 'split',
      title: '신문처럼 제목 띠와 단으로 나눴습니다',
      body: ['회색 제목 띠 아래에 주제 선정 이유와 콘텐츠 설명을 단으로 나눠 글이 많은 분석을 한 면에 담았습니다.'],
      media: { photo: i('grid-top', 2400, 740, '지면 위쪽 두 단') },
    },
    {
      type: 'gallery',
      title: '본문의 핵심어는 굵게 찍었습니다',
      body: ['사회적 비판과 조롱, 디지털 환경처럼 단마다 붙잡을 단어를 굵게 표시해 훑어 읽어도 흐름이 잡히게 했습니다.'],
      images: [i('text', 1488, 702, '주제 선정 이유 단의 본문')],
      cols: 1,
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '비판 시각은 선을 두른 단에 묶었습니다',
      body: ['풍자와 조롱을 가르는 기준과 우리가 던져야 할 질문을 오른쪽 단에 모아 다른 분석과 구분했습니다.'],
      media: { photo: i('critique', 1869, 2341, '비판 시각 단') },
    },
    {
      type: 'split',
      title: '인물 사진은 흑백으로 바꿔 붙였습니다',
      body: ['유머라는 이름의 세상 읽기 단 끝에 흑백 인물 사진을 넣어 회색 지면과 톤을 맞췄습니다.'],
      media: { photo: i('culture', 2400, 1445, '유머라는 이름의 세상 읽기 단') },
    },
    {
      type: 'gallery',
      full: true,
      images: [i('middle', 2400, 740, '지면 가운데 콘텐츠 분석 단과 비판 시각 단')],
    },
    {
      type: 'split',
      side: 'r',
      title: '결론 단은 지면 맨 아래에 넓게 두었습니다',
      body: ['풍자 콘텐츠를 보는 사람이 가져야 할 태도는 지면 마지막 단에 적었습니다.'],
      media: { photo: i('conclusion', 1904, 1553, '종합적 해석과 결론 단') },
    },
    {
      type: 'gallery',
      bg: 'alt',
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
