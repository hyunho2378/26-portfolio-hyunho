// UrbanEdge 케이스 스터디 원고. 구성: 00_작품유형별_재제작_20261123.md UrbanEdge(CX 디자인).
// 출처: _원고/08_UrbanEdge.md(피그마 정리본), 현장인터뷰_2026-10-09.md, 운영사_인터뷰_2026-10-09.docx, 현장 사진(2026. 10. 9.), 배포 키오스크 시연 캡처(2026. 12. 10.).
// 팀원 이름과 팀명은 넣지 않는다. 레고 모형 사진은 사람이 없는 부분만 잘랐다.
// theme 출처: urbanedge 저장소 packages/design-system/src/tokens.js(바탕 #0A0A0A, 면 #121212, 글자 #EDEDED, 포인트 #F5C518)와 apps/web/src/index.css .ue-light(밝은 구간 #F5F5F2, 글자 #111111), 제목 서체 Wanted Sans Variable(웹과 키오스크 index.html의 jsdelivr css), 로고 apps/web/public/icons/icon.svg.
const i = (n, w, h, alt) => ({ src: `/case/urbanedge/${n}.webp`, w, h, alt })
const K = [2400, 1325]
const links = [
  { label: '영문 웹사이트', url: 'https://urbanedge-web.vercel.app' },
  { label: '키오스크', url: 'https://urbanedge-kiosk.vercel.app' },
  { label: '운영 대시보드', url: 'https://urbanedge-kiosk.vercel.app/dashboard' },
  { label: '시연 영상(웹)', url: 'https://youtu.be/tde6CT2rbm8?si=A9LpUe2rGH_ObX6r' },
  { label: '시연 영상(키오스크와 대시보드)', url: 'https://youtu.be/6dhrckHy43M?si=Bt4nPlemA1Mhh9-t' },
]

export default {
  id: 'urbanedge',
  brand: '#FFD821',
  theme: {
    page: '#0A0A0A', ink: '#EDEDED', accent: '#F5C518',
    alt: '#F5F5F2', altInk: '#111111', altAccent: '#111111',
    deep: '#121212', deepInk: '#EDEDED', deepAccent: '#F5C518',
    band: '#F5C518', bandInk: '#0A0A0A',
    font: { title: "'Wanted Sans Variable', 'Wanted Sans', 'Pretendard Variable', sans-serif", titleWeight: 700, titleTrack: '-0.02em', css: ['https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css'] },
    device: 'panel',
    motion: { text: 'mask', media: 'curtain', stagger: 100, parallax: 0.14, dur: 1000 },
  },
  blocks: [
    {
      type: 'hero',
      logo: '/case/urbanedge/icons/icon.svg',
      title: 'UrbanEdge',
      sub: '외국인 여행자가 혼자 찾아와 찍고 저장하는 경주 황리단길 무인 셀프 사진관',
      cover: i('hero-store', 2400, 1487, ''),
    },
    {
      type: 'lead',
      lead: '골목 안 무인 사진관을 외국인 여행자가 혼자 찾아와 찍고 저장하도록 구글맵과 입구, 키오스크와 QR 안내까지 다시 설계했습니다.',
      body: ['어반엣지는 경주 황리단길 골목 안의 셀프 사진관입니다. 지하철과 노래방, 레트로 세 방을 직원 없이 운영합니다.'],
      dl: [
        ['기간', '2026. 10. 8.~10. 9.'],
        ['형태', '2026 월드경주포럼 임팩트 캠퍼스 글로컬 프로그램 팀 프로젝트, 5명'],
        ['내 역할', 'UX 리서치와 웹 개발'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: '외국인 여행자는 찾기부터 저장까지 매번 멈춰 섰습니다',
      body: [
        '프랑스에서 온 26세 여행자 마리를 대표 고객으로 두고 구글맵과 인스타그램, 입구와 키오스크를 직접 확인했습니다.',
        '구글맵 검색어 9개 모두에서 매장이 나오지 않았고 방 앞 키오스크와 QR 안내는 한국어뿐이었습니다.',
      ],
      cols: 3,
      images: [
        i('asis-find', 822, 1027, '찾기: 구글맵 검색에 안 나옴'),
        i('asis-ig', 1170, 1462, '찾기: 한국어 프로필'),
        i('asis-enter', 1120, 1400, '들어가기: 셔터 입구'),
        i('asis-wait', 1200, 1500, '주문: 시작 안내 없음'),
        i('asis-kiosk', 1200, 1500, '촬영: 한국어 키오스크'),
        i('asis-save', 1200, 1500, '저장: 한국어 QR'),
      ],
    },
    {
      type: 'band',
      tone: 'dark',
      title: '현장에서 만난 12명 중 미리 검색하고 온 사람은 없었습니다',
      body: ['2026년 10월 9일 황리단길 길거리 인터뷰와 운영사 인터뷰에서 들은 말입니다.'],
      items: [
        { k: '한국인 방문객', t: '밥 먹고 지나가다 특색 있어 보여서 들어옴.' },
        { k: '외국인 여행자', t: '굳이 가야 할 이유를 모르겠음.' },
        { k: '외국인 여행자', t: '실사 배경으로 찍는 게 더 좋음. 포토부스에서 찍을 필요성을 못 느낌.' },
        { k: '운영사 담당자', t: '그게 코딩 자체가 전체적으로 다 바뀌어야 되는 이제 경향이 있더라고요.', b: '프레임 하나를 더하려고 외주사에 물었을 때 받은 답입니다.' },
      ],
    },
    {
      type: 'split',
      title: '세 방을 시대별 승강장으로 묶었습니다',
      body: [
        '처음 온 외국인이 혼자 시작 순서를 알고 사장님은 개발자 없이 프레임과 가격을 바꾸는 매장을 목표로 했습니다.',
        '현재의 지하철 방에서 1968년 레트로 방까지 바닥의 시간 축을 따라 거슬러 걷습니다.',
      ],
      media: { photo: i('iso3d', 1690, 1360, '') },
    },
    {
      type: 'demo',
      title: '찾기: 여행 전에 영문 웹에서 방과 길을 봅니다',
      body: ['전에는 구글맵에도 영문 소개에도 매장이 없었습니다. 영어가 기본인 웹에서 세 방을 보고 지도 앱으로 길을 찾습니다.'],
      kind: 'screen',
      frames: [i('web-hero', 2400, 1500, ''), i('web-rooms', 2400, 1500, ''), i('web-location', 2400, 1500, '')],
    },
    {
      type: 'split',
      side: 'r',
      title: '찾기: 인스타그램도 영어로\u00a0안내합니다',
      body: ['영업시간과 요금, 이용 순서를 영어로 적었습니다. 하이라이트 다섯 칸에는 방과 가격, 찾아오는 길을 모았습니다.'],
      media: { phone: i('ig-tobe', 1170, 2532, '') },
    },
    {
      type: 'split',
      title: '들어가기: 입구 앞 입간판이 사진관임을 알립니다',
      body: ['전에는 큰길에서 꺾여 들어가는 셔터 입구에 아무 안내가 없었습니다. 입간판에 어반엣지 테이프와 포스터 장면을 그대로 옮겼습니다.'],
      media: { photo: i('sign-tobe', 941, 1672, '') },
    },
    {
      type: 'demo',
      title: '주문: 상품과 가격부터 고르는 영어 키오스크',
      body: ['전에는 방 앞 키오스크가 한국어뿐이었고 가격도 보이지 않았습니다. 언어를 먼저 고르고 상품 4종의 가격을 본 뒤 결제합니다.'],
      kind: 'screen',
      frames: [i('kiosk-lang', ...K, ''), i('kiosk-product', ...K, ''), i('kiosk-pay', ...K, ''), i('kiosk-frame', ...K, '')],
    },
    {
      type: 'split',
      side: 'r',
      bg: 'alt',
      title: '촬영: 방마다 장면 포스터를 붙였습니다',
      body: ['노래방 방과 레트로 방의 벽면 포스터입니다. 같은 그림에 한국어판과 영어판 문안을 올렸습니다.'],
      media: { photo: i('posters', 2179, 1448, '') },
    },
    {
      type: 'split',
      title: '저장: 인화물과 파일을 따로\u00a0받습니다',
      body: ['전에는 인화물과 QR 안내가 한국어로만 나왔습니다. 인화 2장은 트레이에서 꺼내고 사진과 영상은 QR로 휴대폰에\u00a0받습니다.'],
      media: { photo: i('kiosk-save', ...K, '') },
    },
    {
      type: 'split',
      side: 'r',
      title: '사장님은 대시보드로 하루 매출을\u00a0봅니다',
      body: ['부스별 현황과 시간대별 매출, 결제수단별 건수를 한 화면에서 확인합니다.'],
      media: { photo: i('dash-top', 2400, 1500, '') },
    },
    {
      type: 'split',
      title: '가격과 프레임을 사장님이 직접\u00a0바꿉니다',
      body: ['상품 가격을 고치거나 판매를 끄면 키오스크에 바로 반영됩니다. 프레임은 색과 컷 수만 골라\u00a0추가합니다.'],
      media: { photo: i('ops', 1980, 1816, '') },
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '직원 없는 매장의 하루를 서비스 청사진에 담았습니다',
      body: ['고객이 키오스크와 안내물을 만나는 순간마다 사장님의 후방 운영을 맞대어 노란 칸에 개선 지점을 표시했습니다.'],
      cols: 1,
      full: true,
      images: [i('blueprint', 2400, 1152, '서비스 청사진')],
    },
    {
      type: 'gallery',
      title: '레고 모형에서 인형을 옮기며 동선을 확인했습니다',
      body: ['접근 가능성과 이해 가능성, 시간 체험과 환대 경험을 기준으로 레고 인형을 움직이며 입장부터 저장까지 따라갔습니다.'],
      cols: 3,
      images: [
        i('lego-top', 1800, 1350, '레고 매장 모형'),
        i('lego-plan', 1400, 1400, '위에서 본 배치'),
        i('lego-walk', 1400, 1400, '레고 인형 복도 동선'),
      ],
    },
    {
      type: 'credits',
      title: 'UrbanEdge',
      body: ['외국인 여행자가 혼자 찾아와 찍고 저장하는 경주 황리단길 무인 셀프 사진관'],
      dl: [['프로그램', '2026 월드경주포럼 임팩트 캠퍼스 글로컬 프로그램'], ['기간', '2026. 10. 8.~10. 9.'], ['팀', '5명']],
      links: [...links, { label: '발표 자료 PDF', url: '/pdf/urbanedge.pdf' }],
    },
  ],
}
