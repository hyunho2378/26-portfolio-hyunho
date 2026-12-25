// fromis_9 '눈맞춤' 앨범 리디자인 포스터 케이스 스터디 원고. 그래픽 작품 구조.
// 출처: projects.js 카드, 원본 포스터(작품/fromis9-album.png) 글자. 1인 작업.
// theme 출처(2026. 12. 10.): 원본 포스터 픽셀. 위쪽 분홍 바탕 #F8CDEB, 아래쪽 하늘색 #A8C4F0, 눈동자 테두리 남색 #1B104F, 눈 속 우주 보라 #5431AD.
// 제목 서체: 포스터 제목 눈맞춤과 날짜를 Pretendard ExtraBold와 대조해 같은 글자꼴로 확인. 사이트 기본 Pretendard를 굵기 800으로 쓴다. 로고와 아이콘은 원본에 없다.
// 2차(2026. 12. 10.): 원본 .ai와 .psd는 컴퓨터에서 찾지 못했다. 원본 PNG(4961 × 7016px)에서 문구 두 곳과 입자 원본 픽셀을 잘랐다.
// 3차(2026. 12. 11.): .ai와 .psd를 데스크톱과 다운로드 폴더에서 다시 찾았지만 없어 원본 PNG(4961 × 7016px)를 아트보드로 삼아 소개 바로 뒤에 크게 싣는다.
// 포스터가 가운데 눈동자를 축으로 손과 문구를 대칭에 가깝게 둘러 layout 'center'. 표지는 포스터 위쪽 손과 앨범 이름(top)을 제목 아래 폭 가득 둔다.
// 포스터에 영문 소제목이 없어 kicker는 쓰지 않는다. 2차의 zoom과 hand, phrase-top은 표지 그림(top)과 같은 구역이라 뺐다.
const i = (n, w, h, alt) => ({ src: `/case/fromis9-album/${n}.webp`, w, h, alt })

export default {
  id: 'fromis9-album',
  brand: '#DCB9FF',
  theme: {
    page: '#F8CDEB', ink: '#1B104F', accent: '#5431AD',
    alt: '#A8C4F0', altInk: '#1B104F', altAccent: '#5431AD',
    deep: '#1B104F', deepInk: '#FFFFFF', deepAccent: '#F8CDEB',
    band: '#5431AD', bandInk: '#FFFFFF',
    font: { title: "'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.01em' },
    motion: { text: 'fade', media: 'curtain', stagger: 120, parallax: 0.1, dur: 1000 },
    device: 'flat',
    layout: 'center',
  },
  blocks: [
    {
      type: 'hero',
      title: '눈맞춤',
      sub: "음악 앨범 컨셉 재해석 비주얼 아이덴티티와 홍보 포스터",
      cover: i('top', 2400, 1018, ''),
    },
    {
      type: 'lead',
      lead: "음악 앨범 컨셉 재해석 비주얼 아이덴티티와 홍보 포스터",
      dl: [
        ['기간', '2025. 4.~2025. 6.'],
        ['형태', '앨범 홍보 포스터'],
        ['내 역할', '단독 기획과 제작'],
        ['도구', 'Adobe Illustrator와 Photoshop'],
      ],
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: 'Key Visual',
      images: [i('poster', 1697, 2400, '원본 포스터')],
      cols: 1,
    },
    {
      type: 'split',
      title: 'Detail',
      media: { photo: i('eye', 2399, 2400, '가운데 눈동자') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Detail',
      media: { photo: i('stars', 2355, 2104, '눈 둘레의 별자리와 동심원') },
    },
    {
      type: 'split',
      bg: 'alt',
      title: 'Typography',
      media: { photo: i('phrase-bottom', 1984, 1052, '오른쪽 아래 문구') },
    },
    {
      type: 'split',
      side: 'r',
      title: 'Typography',
      media: { photo: i('title', 2400, 606, '포스터 아래쪽 제목') },
    },
    {
      type: 'split',
      title: 'Texture',
      media: { photo: i('grain', 595, 491, '왼쪽 별자리 선 부근 원본 픽셀') },
    },
    {
      type: 'credits',
      title: '눈맞춤 앨범 리디자인 포스터',
      dl: [['기간', '2025. 4.~2025. 6.'], ['작업', '1인'], ['도구', 'Adobe Illustrator와 Photoshop']],
    },
  ],
}
