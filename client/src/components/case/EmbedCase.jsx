// 이미 웹으로 만든 발표 페이지는 다시 그리지 않고 그 페이지를 그대로 한 화면에 띄운다. 넘김과 인터랙션은 원래 코드가 맡는다.
// deck: 1920×1080으로 그린 발표 웹. 폭에 맞춰 줄여 원본 PPT 비율과 여백을 그대로 지킨다.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft } from 'lucide-react'

export default function EmbedCase({ d }) {
  const box = useRef(null)
  const [s, setS] = useState(0)
  useEffect(() => {
    if (!d.deck) return undefined
    const ro = new ResizeObserver(([e]) => setS(Math.min(e.contentRect.width / 1920, e.contentRect.height / 1080)))
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [d])
  const focus = (e) => e.currentTarget.focus({ preventScroll: true })
  return (
    <main className="em" style={{ background: d.bg, color: d.ink }}>
      <h1 className="v-sr">{d.title}</h1>
      <div className="em-b" ref={box}>
        {d.deck
          ? <div style={{ width: 1920 * s, height: 1080 * s }}><iframe src={d.src} title={d.title} onLoad={focus} allow="fullscreen" style={{ width: 1920, height: 1080, transform: `scale(${s})` }} /></div>
          : <iframe className="fill" src={d.src} title={d.title} onLoad={focus} allow="fullscreen" />}
      </div>
      <nav className="em-n" aria-label="작업 링크">
        <Link to="/"><ChevronLeft size={18} aria-hidden="true" />작업 목록</Link>
        <span>{d.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}</span>
      </nav>
    </main>
  )
}

export const embedCss = `
.cv .em{height:100svh;display:flex;flex-direction:column;overflow:hidden}
.em-b{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden}
.em-b > div{overflow:hidden;flex:none}
.em iframe{border:0;display:block;transform-origin:0 0}
.em iframe.fill{width:100%;height:100%}
.em-n{flex:none;display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:56px;padding:0 24px;font-size:16px;font-weight:600}
.em-n span{display:flex;gap:28px;overflow-x:auto;scrollbar-width:none}
.em-n a{color:inherit;display:inline-flex;align-items:center;gap:4px;min-height:44px;white-space:nowrap;text-decoration:none}
.em-n a:hover{text-decoration:underline;text-underline-offset:4px}
.em-n a:focus-visible{outline:2px solid currentColor;outline-offset:2px}
@media (max-width:899px){.em-n{padding:0 16px;gap:16px}.em-n span{gap:18px}}
`
