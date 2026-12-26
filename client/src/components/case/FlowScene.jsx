// 스크롤 장면: 장표 그림 대신 SVG 요소를 스크롤 위치에 맞춰 이어서 그린다. 같은 동그라미(돈)가 끝까지 화면에 남아 단계를 잇는다.
// 데이터: nodes[{x,y,label,sub,img}], paths[{d}], steps[{title,body}], split[받는 몫, 수수료 몫]. 마지막 단계에서 동그라미가 몫 고리로 바뀐다.
import { useEffect, useRef } from 'react'

const clamp = (v) => Math.min(1, Math.max(0, v))

export default function FlowScene({ b, children, auto }) {
  const root = useRef(null)
  useEffect(() => {
    const el = root.current
    const lines = [...el.querySelectorAll('.v-fl-on')]
    const len = lines.map((l) => l.getTotalLength())
    const coin = el.querySelector('.v-fl-coin')
    const ring = el.querySelector('.v-fl-ring')
    const [keep, fee] = el.querySelectorAll('.v-fl-arc')
    const steps = [...el.querySelectorAll('.v-fl-step')]
    const nodes = [...el.querySelectorAll('.v-fl-node')]
    const C = 2 * Math.PI * b.ring.r
    const draw = (p) => {
      const n = lines.length
      lines.forEach((l, k) => { l.style.strokeDasharray = len[k]; l.style.strokeDashoffset = len[k] * (1 - clamp(p - k)); if (p - k >= 1) l.setAttribute('marker-end', 'url(#v-fl-m)'); else l.removeAttribute('marker-end') })
      const k = Math.min(n - 1, Math.floor(p))
      const at = lines[k].getPointAtLength(len[k] * clamp(p - k))
      const s = clamp((p - n) * 3)
      coin.setAttribute('transform', `translate(${at.x + (b.ring.x - at.x) * s} ${at.y + (b.ring.y - at.y) * s})`)
      coin.style.opacity = 1 - clamp((s - 0.6) * 2.5)
      ring.style.opacity = clamp((s - 0.5) * 2)
      const g = clamp((s - 0.5) * 2)
      keep.style.strokeDasharray = `${C * b.split[0] * g} ${C}`
      fee.style.strokeDasharray = `${C * b.split[1] * g} ${C}`
      fee.style.strokeDashoffset = -C * b.split[0] * g
      nodes.forEach((x, i) => x.classList.toggle('on', p >= b.nodes[i].at))
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(lines.length + 1); steps.forEach((s) => s.classList.add('on')); return }
    let raf = 0
    if (auto) { // 넘김 화면: 장이 보이면 단계를 차례로 재생한다
      const n = steps.length
      let t0 = 0
      const run = (t) => { t0 = t0 || t; const p = Math.min(n, (t - t0 - 500) / 1300); draw(Math.max(0, p)); steps.forEach((s, i) => s.classList.toggle('on', p >= i)); if (p < n) raf = requestAnimationFrame(run) }
      const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); t0 = 0; if (e.isIntersecting) raf = requestAnimationFrame(run) }, { threshold: 0.5 })
      io.observe(el)
      return () => { cancelAnimationFrame(raf); io.disconnect() }
    }
    const tick = () => {
      const stage = el.querySelector('.v-fl-stage').getBoundingClientRect()
      const wide = window.innerWidth >= 900
      const line = wide ? window.innerHeight * 0.7 : stage.bottom + (window.innerHeight - stage.bottom) * 0.55
      let p = 0
      steps.forEach((s, i) => { const r = s.getBoundingClientRect(); const q = clamp((line - r.top) / r.height); if (q > 0) p = i + q })
      draw(p)
    }
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick) }
    tick()
    document.addEventListener('scroll', on, { passive: true, capture: true })
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); document.removeEventListener('scroll', on, { capture: true }); window.removeEventListener('resize', on) }
  }, [b, auto])
  return (
    <section className="v-sec">
      {children}
      <div className="v-fl" ref={root}>
        <div className="v-fl-stage">
          <svg viewBox={b.view} role="img" aria-label={b.alt}>
            <defs><marker id="v-fl-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1 L8 5 L1 9" fill="none" stroke="context-stroke" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></marker></defs>
            {b.paths.map((d, k) => <path key={k} className="v-fl-off" d={d} markerEnd="url(#v-fl-m)" />)}
            {b.paths.map((d, k) => <path key={k} className="v-fl-on" d={d} />)}
            {b.nodes.map((n, k) => (
              <g key={k} className="v-fl-node">
                {n.img
                  ? <image href={n.img} x={n.x - n.w / 2} y={n.y - n.h / 2} width={n.w} height={n.h} />
                  : <text x={n.x} y={n.y} className="v-fl-name">{n.label}</text>}
                {n.sub && <text x={n.x} y={n.y + (n.subGap || 34)} className="v-fl-sub">{n.sub}</text>}
              </g>
            ))}
            <g className="v-fl-ring" transform={`translate(${b.ring.x} ${b.ring.y})`}>
              <g transform="rotate(-90)"><circle className="v-fl-arc" r={b.ring.r} /><circle className="v-fl-arc fee" r={b.ring.r} /></g>
              <text y="-4" className="v-fl-big">{b.ring.big}</text>
              <text y="30" className="v-fl-sub">{b.ring.sub}</text>
              <text y={b.ring.r + 62} className="v-fl-sub">{b.ring.side}</text>
            </g>
            <g className="v-fl-coin"><circle r="26" /><text y="9">₩</text></g>
          </svg>
        </div>
        <ol className="v-fl-steps">
          {b.steps.map((s) => <li key={s.title} className="v-fl-step"><div><h3 className="v-title">{s.title}</h3>{s.body && <p className="v-body">{s.body}</p>}</div></li>)}
        </ol>
      </div>
    </section>
  )
}
