// 휴대폰에서 보는 케이스. 모든 장을 발표 자료처럼 16:9 그대로 화면 폭에 맞춰 이어 붙인다.
// 장이나 그림을 누르면 화면 전체로 열린다. 세로로 든 휴대폰에서는 가로 그림을 90도 돌려 화면을 꽉 채운다.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Film } from './DeckFx.jsx'

// 앞뒤 배치가 같고 일부만 바뀌는 발표 장은 마지막 장만 남긴다(드르륵칵 hold 묶음).
const deck = (s) => s.t === 'image' || s.t === 'stage'
// 원본 발표가 있는 작업에서는 앱 화면만 따로 모은 장(cells, side)을 빼고 발표 장만 잇는다.
export const thin = (list) => {
  const ppt = list.filter(deck).length > list.length / 2
  return list.filter((s, k) => (list[k + 1]?.fx !== 'hold' || s.clip) && !(ppt && (s.t === 'cells' || s.t === 'side')))
}

function Clip({ g }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.4 })
    io.observe(v); return () => io.disconnect()
  }, [])
  return <video ref={ref} src={g.video} poster={g.src} width={g.w} height={g.h} muted loop playsInline preload="none" aria-label={g.alt || undefined} />
}

function Pic({ g, open, first }) {
  if (g.video) return <Clip g={g} />
  return <button type="button" className="pl-b" onClick={() => open(g.src)} aria-label={`${g.alt || '그림'} 크게 보기`}><img src={g.src} width={g.w} height={g.h} alt={g.alt || ''} loading={first ? 'eager' : 'lazy'} decoding="async" /></button>
}

const media = (m) => {
  if (m.demo) return { imgs: m.demo.slice(0, 4), phone: m.kind === 'phone' }
  if (m.proto) { const k = m.proto.start; return { imgs: [{ src: `${m.proto.dir}${k}.webp`, w: 780, h: 1688, alt: m.proto.screens[k].name }], phone: 1 } }
  if (m.pair) return { imgs: m.pair, phone: 1, labels: m.labels || ['개선 전', '개선 후'] }
  return { imgs: [m.phone || m.photo || m.screen], phone: !!m.phone }
}

function Item({ s, k, open, page }) {
  if (s.t === 'film') return <div className="pl-w"><Film on /></div>
  if (s.clip) return <Clip g={{ src: s.img.src, w: 1920, h: 1080, video: `/case/drrrk/v/${s.clip}.mp4`, alt: s.img.alt }} />
  if (s.t === 'image' || s.t === 'stage' || s.t === 'full') {
    const g = s.img || { src: s.src, w: 1920, h: 1080, alt: `발표 ${k + 1}쪽` }
    return <Pic g={g} open={open} first={k < 3} />
  }
  return <div className="pl-w fp" onClick={(e) => { const g = e.target.closest('.v-phone')?.querySelector('.v-ph-s img') || (e.target.tagName === 'IMG' && e.target); if (g) open(g.getAttribute('src')) }}>{page(s, k)}</div>
}

export function Zoom({ pics, at, close }) {
  const [n, setN] = useState(at)
  const [v, setV] = useState([window.innerWidth, window.innerHeight])
  const from = useRef(null)
  const g = pics[n]
  const step = useCallback((d) => setN((k) => Math.min(pics.length - 1, Math.max(0, k + d))), [pics.length])
  useEffect(() => {
    const size = () => setV([window.innerWidth, window.innerHeight])
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1); if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1) }
    const keep = [document.documentElement.style.overflow, document.body.style.overflow]
    document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden'
    window.addEventListener('resize', size); window.addEventListener('keydown', key)
    return () => { document.documentElement.style.overflow = keep[0]; document.body.style.overflow = keep[1]; window.removeEventListener('resize', size); window.removeEventListener('keydown', key) }
  }, [close, step])
  useEffect(() => { [pics[n + 1], pics[n - 1]].filter(Boolean).forEach((x) => { new Image().src = x.src }) }, [n, pics])
  const turn = v[1] > v[0] && g.w > g.h
  const [bw, bh] = turn ? [v[1], v[0]] : v
  const k = Math.min(bw / g.w, bh / g.h)
  const ts = (e) => { from.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null }
  const te = (e) => {
    if (!from.current || (window.visualViewport?.scale || 1) > 1.05) return
    const dx = e.changedTouches[0].clientX - from.current[0], dy = e.changedTouches[0].clientY - from.current[1]
    const d = Math.abs(dx) > Math.abs(dy) ? dx : dy
    if (Math.abs(d) > 40) step(d < 0 ? 1 : -1)
  }
  return (
    <div className="pl-z" role="dialog" aria-modal="true" aria-label="크게 보기" onTouchStart={ts} onTouchEnd={te}>
      <img key={g.src} src={g.src} alt={g.alt || ''} style={{ width: g.w * k, height: g.h * k, transform: `translate(-50%,-50%)${turn ? ' rotate(90deg)' : ''}` }} />
      <p aria-live="polite" className={turn ? 'turn' : ''}>{n + 1} / {pics.length}</p>
      <button type="button" onClick={close} aria-label="닫기" autoFocus><X size={22} aria-hidden="true" /></button>
    </div>
  )
}

export default function PhoneList({ list: all, page }) {
  const list = useMemo(() => thin(all), [all])
  const pics = useMemo(() => {
    const out = [], add = (g) => { if (g && !g.video && !out.some((x) => x.src === g.src)) out.push(g) }
    list.forEach((s, k) => {
      if (s.t === 'film' || s.clip) return
      if (s.t === 'stage') return add({ src: s.src, w: 1920, h: 1080, alt: `발표 ${k + 1}쪽` })
      if (s.img?.w) add(s.img)
      s.imgs?.forEach(add)
      if (s.m && s.t !== 'image' && s.t !== 'full') media(s.m).imgs.forEach(add)
      s.cells?.forEach((c) => media(c.m).imgs.forEach(add))
    })
    return out
  }, [list])
  const [zoom, setZoom] = useState(-1)
  const open = useCallback((src) => { const k = pics.findIndex((g) => g.src === src); if (k < 0) return; window.history.pushState({ ...window.history.state, zoom: 1 }, ''); setZoom(k) }, [pics])
  const close = useCallback(() => window.history.back(), [])
  useEffect(() => { const f = () => setZoom(-1); window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f) }, [])

  // 긴 발표는 아래 막대로 바로 옮겨 간다. 스크롤하는 동안만 보인다.
  const root = useRef(null), hold = useRef(false)
  const [cur, setCur] = useState(0)
  const [show, setShow] = useState(false)
  useEffect(() => {
    let raf = 0, t = 0
    const on = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const mid = window.innerHeight * 0.4
        const k = [...(root.current?.children || [])].filter((e) => e.tagName === 'SECTION').findIndex((e) => e.getBoundingClientRect().bottom > mid)
        if (k >= 0 && !hold.current) setCur(k)
        setShow(true); clearTimeout(t); t = setTimeout(() => { if (!hold.current) setShow(false) }, 1800)
      })
    }
    document.addEventListener('scroll', on, { passive: true, capture: true })
    return () => { document.removeEventListener('scroll', on, { capture: true }); cancelAnimationFrame(raf); clearTimeout(t) }
  }, [])
  const jump = (k) => { setCur(k); root.current.querySelectorAll(':scope > section')[k]?.scrollIntoView({ block: 'start', behavior: 'instant' }) }
  return (
    <main className="pl" ref={root}>
      {list.map((s, k) => <section key={k} style={{ ...s.p, background: s.p['--page'] }}><Item s={s} k={k} open={open} page={page} /></section>)}
      {list.length > 8 && (
        <div className={`pl-n${show ? ' on' : ''}`}>
          <input type="range" min="0" max={list.length - 1} value={cur} aria-label="장 이동" onChange={(e) => jump(Number(e.target.value))} onPointerDown={() => { hold.current = true }} onPointerUp={() => { hold.current = false }} onPointerCancel={() => { hold.current = false }} />
          <span>{cur + 1} / {list.length}</span>
        </div>
      )}
      {zoom >= 0 && <Zoom pics={pics} at={zoom} close={close} />}
    </main>
  )
}

export const phoneCss = `
.pl-w{position:relative;aspect-ratio:16 / 9;overflow:hidden}
.pl{font-family:var(--fb);letter-spacing:-0.02em}
.pl > section{color:var(--ink)}
.pl img,.pl video{display:block;width:100%;height:auto}
.pl-b{display:block;width:100%;padding:0;margin:0;border:0;background:none;color:inherit;cursor:zoom-in}
.pl button:focus-visible,.pl input:focus-visible{outline:3px solid currentColor;outline-offset:-3px}
.pl .pl-w.fp{position:relative;inset:auto}
.pl .fp-f *{transition:none !important}
.pl-n{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;align-items:center;gap:16px;padding:0 20px env(safe-area-inset-bottom);background:#111111;color:#FFFFFF;opacity:0;visibility:hidden;transition:opacity 200ms ease,visibility 200ms}
.pl-n.on,.pl-n:focus-within{opacity:1;visibility:visible}
.pl-n input{flex:1;min-width:0;height:48px;margin:0;accent-color:#FFFFFF;background:none}
.pl-n span{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.pl-n{transition:none}}
`
export const zoomCss = `
.pl-z{position:fixed;inset:0;z-index:60;background:#000000;color:#FFFFFF;overflow:hidden;touch-action:pinch-zoom}
.pl-z > img{position:absolute;left:50%;top:50%;max-width:none}
.pl-z > p{position:absolute;left:16px;bottom:16px;font-size:13px;line-height:20px;font-weight:600;padding:2px 8px;background:#000000;font-variant-numeric:tabular-nums}
.pl-z > p.turn{left:auto;right:auto;left:8px;bottom:auto;top:16px;writing-mode:vertical-rl;padding:8px 2px}
.pl-z > button{position:absolute;right:12px;top:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:0;background:#000000;color:#FFFFFF;cursor:pointer}
`
