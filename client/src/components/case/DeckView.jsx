// 원본 발표 장표를 자르거나 고치지 않고 한 화면에서 넘겨 본다.
// 가로 스크롤 스냅이라 터치로 밀어도 되고, 화살표와 아래 작은 장, 키보드 방향키로도 넘어간다.
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function DeckView({ slides, onTurn }) {
  const ref = useRef(null)
  const bar = useRef(null)
  const [n, setN] = useState(0)
  const go = (k) => { const el = ref.current; el.scrollTo({ left: el.clientWidth * Math.max(0, Math.min(slides.length - 1, k)), behavior: 'smooth' }) }
  const sync = () => { const el = ref.current, k = Math.round(el.scrollLeft / el.clientWidth); if (k !== n) setN(k) }
  useEffect(() => {
    onTurn?.(n)
    const b = bar.current, t = b?.children[n]
    if (t) b.scrollTo({ left: t.offsetLeft - (b.clientWidth - t.clientWidth) / 2, behavior: 'smooth' })
  }, [n]) // eslint-disable-line react-hooks/exhaustive-deps
  const cur = slides[n]
  return (
    <div className="v-dv" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(n + 1); if (e.key === 'ArrowLeft') go(n - 1) }}>
      <div className="v-dv-main">
        <div className="v-dv-s" ref={ref} onScroll={sync} tabIndex={0} aria-label="발표 장표">
          {slides.map((g, k) => <img key={k} src={g.src} width={g.w} height={g.h} alt={g.alt || g.title || ''} loading={k < 2 ? 'eager' : 'lazy'} decoding="async" />)}
        </div>
        <button type="button" className="p" onClick={() => go(n - 1)} disabled={n === 0} aria-label="이전 장"><ChevronLeft size={28} /></button>
        <button type="button" className="n" onClick={() => go(n + 1)} disabled={n === slides.length - 1} aria-label="다음 장"><ChevronRight size={28} /></button>
      </div>
      <div className="v-dv-t">{cur.title && <h2>{cur.title}</h2>}{(cur.body || []).map((p) => <p key={p}>{p}</p>)}</div>
      <div className="v-dv-bar" ref={bar}>
        {slides.map((g, k) => <button key={k} type="button" className={k === n ? 'on' : ''} onClick={() => go(k)} aria-label={`${k + 1}번째 장`}><img src={g.src} width={g.w} height={g.h} alt="" loading="lazy" decoding="async" /></button>)}
      </div>
    </div>
  )
}
