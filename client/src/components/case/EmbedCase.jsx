// 이미 웹으로 만든 발표 페이지는 다시 그리지 않고 그 페이지를 그대로 한 화면에 띄운다. 넘김과 인터랙션은 원래 코드가 맡는다.
// deck: 1920×1080으로 그린 발표 웹. 폭에 맞춰 줄여 원본 PPT 비율과 여백을 그대로 지킨다.
import { useEffect, useRef, useState } from 'react'

export default function EmbedCase({ d }) {
  const box = useRef(null)
  const [s, setS] = useState(0)
  // 폭 900px 미만에서는 발표 PDF 쪽을 세로로 이어 보여 준다. 넘김 조작 없이 끝까지 내려 보고 손가락으로 확대한다.
  const [small, setSmall] = useState(() => window.innerWidth < 900)
  useEffect(() => {
    const f = () => setSmall(window.innerWidth < 900)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  const list = small && d.pages
  useEffect(() => {
    if (!d.deck || !box.current) return undefined
    const ro = new ResizeObserver(([e]) => setS(Math.min(e.contentRect.width / 1920, e.contentRect.height / 1080)))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [d, list])
  const focus = (e) => e.currentTarget.focus({ preventScroll: true })
  if (list) return (
    <main className="em-l" style={{ background: d.bg }}>
      <h1 className="v-sr">{d.title}</h1>
      {Array.from({ length: d.pages }, (_, i) => <img key={i} src={`${d.shots}${String(i + 1).padStart(2, '0')}.webp`} width="1920" height="1080" alt={`${d.title} 발표 ${i + 1}쪽`} loading={i < 3 ? 'eager' : 'lazy'} />)}
    </main>
  )
  return (
    <main className="em" style={{ background: d.bg, color: d.ink }}>
      <h1 className="v-sr">{d.title}</h1>
      <div className="em-b" ref={box}>
        {d.deck
          ? <div style={{ width: 1920 * s, height: 1080 * s }}><iframe src={d.src} title={d.title} onLoad={focus} allow="fullscreen" style={{ width: 1920, height: 1080, transform: `scale(${s})` }} /></div>
          : <iframe className="fill" src={d.src} title={d.title} onLoad={focus} allow="fullscreen" />}
      </div>
    </main>
  )
}

export const embedCss = `
.cv .em{height:100svh;display:flex;flex-direction:column;overflow:hidden}
.em-l{min-height:100svh}
.em-l img{display:block;width:100%;height:auto}
.em-b{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden}
.em-b > div{overflow:hidden;flex:none}
.em iframe{border:0;display:block;transform-origin:0 0}
.em iframe.fill{width:100%;height:100%}
`
