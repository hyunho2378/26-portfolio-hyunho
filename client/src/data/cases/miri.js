// 미리. 케이스 스터디 페이지(저장소 miri의 case-live)를 public/embed/miri에 복사해 띄운다. 원래 사이트가 닫혀도 열린다. 다시 옮기는 법은 scripts/miri-embed.mjs.
const links = [
  { label: '서비스 열기', url: 'https://miri-indol.vercel.app' },
  { label: '도우미 휴대폰 화면', url: 'https://miri-indol.vercel.app/m/h/demo' },
  { label: '시연 영상', url: 'https://youtu.be/lfojAwQRqic' },
]

export default {
  id: 'miri',
  brand: '#1E6EF4',
  // theme 출처: 본선 발표 PDF 픽셀 대표색(바탕 #F4F5F6, 덱 파랑 #256EF4)과 미리 client/src/kitTokens.js(M3 primary #005BC1, 글자 #000000).
  // 덱 파랑 #256EF4는 회색 바탕 위 작은 글자 대비가 4.5에 못 미쳐 글자 강조색은 #005BC1을 쓰고, #256EF4는 부록 표지처럼 면으로만 깐다.
  // 제목 서체는 서비스 client/index.html이 불러오는 Pretendard GOV Variable, 로고는 client/public/logo-mark.svg.
  theme: {
    page: '#F4F5F6', ink: '#000000', accent: '#005BC1',
    alt: '#256EF4', altInk: '#FFFFFF', altAccent: '#FFFFFF',
    deep: '#FFFFFF', deepInk: '#000000', deepAccent: '#005BC1',
    band: '#256EF4', bandInk: '#FFFFFF',
    font: { title: "'Pretendard GOV Variable', 'Pretendard', sans-serif", titleWeight: 800, titleTrack: '-0.035em', css: ['https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-gov-dynamic-subset.min.css'] },
    device: 'flat',
    layout: 'left',
    motion: { text: 'mask', media: 'side', stagger: 90, parallax: 0.05, dur: 900 },
  },
  embed: { title: '미리', src: '/embed/miri/index.html', pages: 45, shots: '/case/miri/d/', bg: '#FFFFFF', ink: '#111111', links },
}
