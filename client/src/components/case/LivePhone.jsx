// 녹화 영상 대신 배포된 앱을 그 자리에서 실제로 돌린다. 앱이 뜨기 전에는 녹화 영상이나 캡처(children)가 보인다.
// 화면 근처에 오면 켜지고 멀어지면 꺼진다. 페이지 스크롤이 앱 안에 갇히지 않게, 누른 뒤에만 앱을 조작한다.
// 터치 환경은 데이터와 배터리를 아끼려고 누른 뒤에 켠다.
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { noBar } from '../../data/live.js'

// 스크롤바가 자리를 차지하는 환경에서는 그 너비만큼 넓혀 화면 밖으로 밀어낸다.
const bar = () => { const d = document.createElement('iframe'); d.style.cssText = 'position:absolute;width:100px;height:100px;visibility:hidden'; document.body.append(d); d.contentDocument.body.innerHTML = '<div style="height:999px"></div>'; const w = d.contentWindow.innerWidth - d.contentDocument.documentElement.clientWidth; d.remove(); return w }
let sb = null

// 휴대폰에서 장을 작게 이어 볼 때는 앱을 켜지 않고 캡처와 영상만 보인다.
export const StillCtx = createContext(false)
export default function LivePhone(p) {
  return useContext(StillCtx) ? <div className="v-live" style={{ aspectRatio: `${p.i.w} / ${p.i.h}` }}>{p.children}</div> : <Live {...p} />
}

function Live({ i, url, children }) {
  const ref = useRef(null)
  const wide = i.w > i.h
  const vw = wide ? 1440 : 390
  const [vh, setVh] = useState(wide ? 900 : 844)
  const [near, setNear] = useState(false)
  const [on, setOn] = useState(false)
  const [ready, setReady] = useState(false)
  const [scale, setScale] = useState(1)
  const [touch] = useState(() => window.matchMedia('(hover: none)').matches)
  useEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(() => { const k = el.clientWidth / vw; setScale(k); if (k) setVh(Math.ceil(el.clientHeight / k)) })
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (!e.isIntersecting) { setReady(false); setOn(false) } }, { rootMargin: '30% 0px' })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [vw])
  if (sb === null) sb = bar()
  const run = near && (!touch || on)
  return (
    <div className={`v-live${on ? ' use' : ''}`} ref={ref} style={{ aspectRatio: wide ? '1440 / 900' : '390 / 844' }} onMouseLeave={() => setOn(false)}>
      {children}
      {run && <iframe className={ready ? 'on' : ''} src={url || i.live} title={i.alt || '실제 앱'} style={{ width: vw + (noBar(url || i.live) ? 0 : sb), height: vh, transform: `scale(${scale})` }} allow="fullscreen" onLoad={() => setTimeout(() => setReady(true), 1200)} />}
      {!on && <button type="button" onClick={() => setOn(true)}><span>눌러서 써 보기</span></button>}
      {on && wide && <button type="button" className="off" onClick={() => setOn(false)}><span>그만 쓰기</span></button>}
    </div>
  )
}
