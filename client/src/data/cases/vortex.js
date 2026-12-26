// VORTEX. 발표 웹(ppt-three-pi.vercel.app)의 코드를 embed/vortex에 옮기고 그리드와 여백만 원본 PPT에 맞춰 띄운다. 빌드: embed/vortex에서 npx vite build.
const links = [
  { label: '펜싱 사이트', url: 'https://arena-vert-seven.vercel.app/' },
  { label: '휴대폰 컨트롤러', url: 'https://controller-vortex.vercel.app/' },
  { label: '브랜드 사이트', url: 'https://brand-rho-liart.vercel.app/' },
  { label: 'PPT 웹', url: 'https://ppt-three-pi.vercel.app/' },
]

export default {
  id: 'vortex',
  brand: '#3C5E8B',
  theme: {
    own: true, // 콘셉트가 따로 있는 작업이라 공통 글꼴과 배치를 쓰지 않는다
    page: '#101925', ink: '#FDFDFD', accent: '#35C8FF',
    alt: '#263E5F', altInk: '#FDFDFD', altAccent: '#35C8FF',
    deep: '#131E2C', deepInk: '#FDFDFD', deepAccent: '#35C8FF',
    band: '#3C5E8B', bandInk: '#FDFDFD',
    font: { title: "'SUIT Variable', 'SUIT', sans-serif", titleWeight: 700, titleTrack: '-0.02em', css: ['https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2.0.5/fonts/variable/woff2/SUIT-Variable.css'] },
    motion: { text: 'blur', media: 'side', stagger: 90, parallax: 0.08, dur: 800 },
    device: 'bare', flow: 'stagger',
    layout: 'offset',
  },
  embed: { title: 'VORTEX', src: '/embed/vortex/index.html', deck: true, pages: 17, shots: '/case/vortex/s/s', bg: '#101010', ink: '#FDFDFD', links },
}
