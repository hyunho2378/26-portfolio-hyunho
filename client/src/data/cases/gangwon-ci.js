// 강원디자인랩 CI 케이스 스터디 원고. 그래픽 작품 구조.
// 출처: projects.js 카드, 일러스트레이터 원본 3개(갓생살기프로젝트/실사용 가능 파일/강원디자인랩 CI 디자인 매뉴얼.ai 15쪽, CI 소개.ai, CI 사용 규정.ai)를
// pdftoppm 200dpi로 렌더한 쪽 그림(man-NN, ci-intro, ci-rule), 매뉴얼 5쪽 도식 크롭(concept), 전람회 패널의 사무용품 적용 시안(mockup).
// 원본 3개에 금지 사례 쪽은 없다.
// 1인 작업(카드: 단독 기획 및 제작).
// theme 출처(2026. 12. 10.): 원본 강원디자인랩 CI 디자인 매뉴얼.ai 채우기 값. GDL Red #E60013(M100+Y100), GDL Black #231916(K100),
// GDL Charcoal #3E3A39(K90), GDL Gray #BFC0C0(K35), 바탕 흰색. 제목 서체는 매뉴얼 지정 국문 본고딕 Bold(웹에서는 같은 글꼴인 Noto Sans KR 700), 자간 -25.
// 로고는 같은 워드마크가 든 플랫폼 피그마 노드 1:1304 SVG 내보내기.
const i = (n, w, h, alt) => ({ src: `/case/gangwon-ci/${n}.webp`, w, h, alt })
const P = [2339, 1654]
const V = [1654, 2339]
const links = [{ label: 'CI 매뉴얼 PDF', url: '/pdf/gangwon-ci.pdf' }]

export default {
  id: 'gangwon-ci',
  brand: '#EA301C',
  theme: {
    page: '#FFFFFF', ink: '#231916', accent: '#E60013',
    alt: '#E60013', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#3E3A39', deepInk: '#FFFFFF', deepAccent: '#BFC0C0',
    band: '#E60013', bandInk: '#FFFFFF',
    font: { title: "'Noto Sans KR', sans-serif", titleWeight: 700, titleTrack: '-0.025em', body: "'Noto Sans KR', 'Pretendard', sans-serif", css: ['https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap'] },
    motion: { text: 'slide', media: 'iris', stagger: 120, parallax: 0.06, dur: 900 },
  },
  blocks: [
    // 표지: 매뉴얼 .ai 1쪽 원본 렌더
    {
      type: 'hero',
      title: 'GDL CI',
      sub: '강원디자인진흥원 온라인 역량 강화 플랫폼의 이름과 로고',
      logo: '/case/gangwon-ci/icons/gdl-logo.svg',
      cover: i('man-01', ...P, ''),
    },
    {
      type: 'lead',
      lead: '플랫폼 이름의 머리글자 gdl을 끊었다가 다시 이어 워드마크를 만들었습니다.',
      body: ['색과 여백, 시그니처와 서체 규정까지 15쪽 매뉴얼로 정리했습니다.'],
      dl: [
        ['기간', '2025. 7.~2025. 8.'],
        ['형태', '플랫폼 CI와 매뉴얼'],
        ['내 역할', '단독 기획과 제작'],
      ],
      links,
    },
    // CI 소개.ai 한 장
    {
      type: 'split',
      title: 'CI 소개 한 장에 이름 뜻을 풀었습니다',
      body: [
        '강원은 지역과 도민, 디자인은 사용자 역량 강화, 랩은 학습과 실험 공간을 뜻한다고 적었습니다.',
        '글자는 수평과 수직 단위로 나눈 뒤 다시 배열했습니다.',
      ],
      media: { photo: i('ci-intro', ...V, 'CI 소개 원본') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'gdl은 강원과 디자인, 랩의 머리글자입니다',
      body: ['세 글자를 따로 그린 뒤 겹쳐 하나의 워드마크로 묶었습니다.', '디자인 콘셉트 쪽에 적은 표어는 Learn. Design. Do입니다.'],
      media: { photo: i('concept', 1053, 337, '세 글자를 겹쳐 워드마크로 묶는 도식') },
    },
    // 매뉴얼 원본 쪽: 기본 규정
    {
      type: 'gallery',
      bg: 'alt',
      title: '격자와 여백, 색 규정은 매뉴얼 쪽 그대로입니다',
      body: [
        '워드마크는 가로 20칸 격자 위에서 그렸고 가로 12mm보다 작게 쓰지 않습니다.',
        '인쇄 값은 빨강 M100+Y100과 차콜 K90이고 보조 색 GDL Gray(K35)를 더했습니다.',
      ],
      images: [
        i('man-04', ...P, '워드마크 격자'),
        i('man-06', ...P, '최소 공간과 최소 크기'),
        i('man-07', ...P, '전용 색상'),
        i('man-08', ...P, '색상별 워드마크'),
      ],
      cols: 2,
      full: true,
    },
    {
      type: 'gallery',
      title: '시그니처와 서체, 그래픽 모티브도 정했습니다',
      body: ['국문 서체는 본고딕, 영문 서체는 Noto Sans이고 자간은 -25로 맞췄습니다.'],
      images: [
        i('man-12', ...P, '국문 시그니처'),
        i('man-13', ...P, '국문과 영문 시그니처'),
        i('man-14', ...P, '지정 서체'),
        i('man-15', ...P, '그래픽 모티브'),
      ],
      cols: 2,
      full: true,
    },
    // CI 사용 규정.ai 한 장
    {
      type: 'split',
      side: 'r',
      title: '사용 규정은 한 장으로 따로 뽑았습니다',
      body: ['워드마크와 로고타이프, 시그니처를 격자 도면과 함께 한 장에 모았습니다.'],
      media: { photo: i('ci-rule', ...V, 'CI 사용 규정 원본') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '사무 용품에 워드마크를 붙여 봤습니다',
      images: [i('mockup', 1459, 1095, '사무 용품 적용 시안')],
      cols: 1,
    },
    {
      type: 'credits',
      title: '강원디자인랩 CI',
      body: ['강원디자인진흥원 온라인 역량 강화 플랫폼 CI 디자인'],
      dl: [['기간', '2025. 7.~2025. 8.'], ['작업', '1인'], ['도구', 'Adobe Illustrator']],
      links,
    },
  ],
}
