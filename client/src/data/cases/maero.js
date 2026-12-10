// 마에로와 삐삐로 케이스 스터디 원고. 출처: projects.js 카드, 발표 PDF(public/pdf/maero.pdf)의 캐릭터 그림 쪽(5, 6, 8, 9, 10, 14쪽).
// 대외비 규칙: 사업계획서 숫자와 설문, 인터뷰, 재단과 협력처, 멘토링, 매출과 단가, 굿즈 목업 사진은 넣지 않는다. 팀명과 팀원 이름도 넣지 않는다.
// theme 출처: 피그마 발표 파일 마에로와삐삐로(Ktz6nMxU2XNQN8y6idWfAE) 채우기(바탕 #FFFFFF, 노랑 #F5C518, 글자 #261715), 캐릭터 이름 글꼴 BM DoHyeon(구글 폰트 Do Hyeon),
// 강조색은 마에로 소개 사이트 tokens.js의 fire #D7261E와 water #1F4FE0. 로고 파일은 없다.
const i = (n, w, h, alt) => ({ src: `/case/maero/${n}.webp`, w, h, alt })
const S = [1760, 1530]
// pose-flower와 pose-painter는 일러스트레이터 원본(마에로 캐릭터.ai 5쪽과 6쪽)을 200dpi로 렌더했다.
const links = [{ label: '인스타그램', url: 'https://www.instagram.com/maero_ppippiro/' }]

export default {
  id: 'maero',
  brand: '#F5C518',
  theme: {
    page: '#FFFFFF', ink: '#261715', accent: '#D7261E',
    alt: '#F5C518', altInk: '#261715', altAccent: '#261715',
    deep: '#261715', deepInk: '#FFFFFF', deepAccent: '#F5C518',
    band: '#1F4FE0', bandInk: '#FFFFFF',
    font: { title: "'Do Hyeon', 'Pretendard Variable', sans-serif", titleWeight: 400, titleTrack: '0', css: ['https://fonts.googleapis.com/css2?family=Do+Hyeon&display=swap'] },
    motion: { text: 'slide', media: 'iris', stagger: 140, parallax: 0.1, dur: 1000 },
    device: 'panel',
  },
  blocks: [
    {
      type: 'hero',
      title: '마에로',
      sub: '춘천마임축제 관객의 하루를 닮은 캐릭터 마에로와 삐삐로',
      cover: i('cover', 2400, 1468, ''),
    },
    {
      type: 'lead',
      lead: '마에로는 축제에 처음 온 관객을 닮은 마임맨이고, 삐삐로는 말하지 않는 마에로의 감정을 대신 외치는 앵무새입니다.',
      body: ['마에로가 물과 불을 지나며 가면을 바꿔 쓰는 순서는 관객이 축제에 녹아드는 순서와 같고, 장면마다 만나는 가면 굿즈가 축제 날의 기억을 손에 남깁니다.'],
      dl: [
        ['기간', '2026'],
        ['형태', '축제 캐릭터 IP 기획, 4명 팀'],
        ['내 역할', '그래픽과 프로덕트 디자인'],
      ],
      links,
    },
    {
      type: 'gallery',
      title: '춘천마임축제는 물로 열고 불로 닫습니다',
      body: ['개막 아!水라장은 아스팔트에 물을 뿌리는 물난장이고, 폐막 도깨비난장은 불과 도깨비가 새벽까지 이어지는 밤샘 난장입니다.'],
      images: [i('journey', 2400, 689, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '마에로는 가면을 바꿔 쓰며 축제에 빠져듭니다',
      body: ['처음 온 관객처럼 낯설어하던 기본 마에로가 아!水라장에서 파란 가면을 쓰고, 도깨비난장에서 빨간 가면을 씁니다.'],
      images: [i('state-basic', ...S, ''), i('state-blue', ...S, ''), i('state-red', ...S, '')],
      cols: 3,
    },
    {
      type: 'gallery',
      title: '세 모습은 축제 순서와 관객의 마음에 맞췄습니다',
      body: ['기본 마에로는 처음 입장한 관객이고, 블루 마에로는 물에 젖으며 어울리기 시작한 관객, 레드 마에로는 불 앞에서 밤새 달아오른 관객입니다.'],
      images: [i('states', 2400, 998, '')],
      cols: 1,
    },
    {
      type: 'gallery',
      title: '말하지 않는 마에로 곁에서 삐삐로가 먼저 나섭니다',
      body: ['마에로는 낯을 가리지만 배려심이 깊은 마임맨이고, 삐삐로는 마에로가 망설일 때 먼저 길을 여는 작은 새입니다.'],
      images: [i('profile', 2400, 703, '캐릭터 소개')],
      cols: 1,
      full: true,
    },
    {
      type: 'gallery',
      title: '꽃을 건네고 그림을 그리는 포즈도 그렸습니다',
      body: ['일러스트레이터 원본에서 꽃을 든 마에로와 팔레트를 든 마에로를 그대로 옮겼습니다.'],
      images: [i('pose-flower', 1293, 1124, '꽃을 든 마에로와 삐삐로'), i('pose-painter', 1120, 974, '붓과 팔레트를 든 마에로')],
      cols: 2,
    },
    {
      type: 'gallery',
      bg: 'alt',
      title: '어느 방향에서 봐도 같은 캐릭터로 그렸습니다',
      body: ['색은 다홍과 분홍, 연노랑에 흰색과 검은색을 더해 정했고 마에로와 삐삐로를 여러 방향에서 그렸습니다.'],
      images: [i('turnaround', 2400, 924, '색견본과 턴어라운드')],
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
