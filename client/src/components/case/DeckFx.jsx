// 드르륵칵 장 위에 얹는 움직임. 전환이 끝나면 걷혀 원본 장만 남는다. 좌표는 1920x1080 기준.
import { useEffect, useRef, useState } from 'react'
import LivePhone from './LivePhone.jsx'
import { PH } from './drrrkDeck.js'

const P = '/case/drrrk/'
const crop = (src, x) => ({ backgroundImage: `url(${src})`, backgroundSize: '1920px 1080px', backgroundPosition: `${6 - x}px ${-PH.y}px` })

// 표지: 의자 없는 바탕 위에서 의자만 17.95도 기울어진다(피그마 원본 각도)
const Spin = () => (
  <div className="fx fx-spin" aria-hidden="true">
    <img src={`${P}deck/01-plate.webp`} alt="" />
    <img className="ch" src={`${P}3d/B-chair-blue.webp`} alt="" />
    <i />
  </div>
)
const Phone = ({ s }) => (
  <div className="fx fx-phone" aria-hidden="true">
    <i className="hole" style={{ left: s.x }} />
    <div style={{ left: s.x, '--d': `${s.from.x - s.x}px` }}><i style={crop(s.from.src, s.from.x)} /><i className="next" style={crop(s.img.src, s.x)} /></div>
  </div>
)
// 휴대폰 화면 자리에 실제 앱이나 앱 영상을 끼운다. 틀 안쪽 여백은 원본 틀 실측값이다.
function Screen({ s }) {
  const v = useRef(null)
  useEffect(() => { v.current?.play().catch(() => {}) }, [])
  const c = s.screen
  return (
    <div className="fx-app" style={{ left: s.x }}>
      {c.video ? <video ref={v} src={`${P}v/${c.video}.mp4`} muted loop playsInline preload="auto" aria-hidden="true" /> : <LivePhone i={{ w: 390, h: 844, alt: c.alt }} url={c.live}><span /></LivePhone>}
    </div>
  )
}
// 장 전체를 채우는 원본 영상. 장이 보일 때 처음부터 1번 재생하고 마지막 장면에서 멈춘다.
function Clip({ name }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.currentTime = 0; v.play().catch(() => {}) } else v.pause() }, { threshold: 0.5 })
    io.observe(v); return () => io.disconnect()
  }, [])
  return <video ref={ref} className="fx-clip" src={`${P}v/${name}.mp4`} muted playsInline preload="auto" aria-hidden="true" />
}
export default function DeckFx({ s, on, fwd }) {
  const [app, setApp] = useState(false)
  useEffect(() => { if (!on || !s.screen) { setApp(false); return undefined } const t = setTimeout(() => setApp(true), 1500); return () => clearTimeout(t) }, [on, s])
  return <>{on && s.clip && <Clip name={s.clip} />}{on && fwd && s.fx === 'spin' && <Spin />}{on && fwd && s.fx === 'phone' && <Phone s={s} />}{app && <Screen s={s} />}</>
}

// 브랜드 필름 원본(66초). 소리 없이 저절로 재생하고, 누르면 처음부터 소리와 함께 나온다.
export function Film({ on }) {
  const ref = useRef(null)
  const [snd, setSnd] = useState(false)
  useEffect(() => { const v = ref.current; if (on && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {}); else v.pause() }, [on])
  const tap = () => { const v = ref.current; if (!snd) v.currentTime = 0; v.muted = snd; v.play().catch(() => {}); setSnd(!snd) }
  return (
    <div className="fx-film">
      <video ref={ref} src={`${P}film.mp4`} width="1280" height="720" muted loop playsInline preload="metadata" aria-label="드르륵칵 브랜드 필름" />
      <button type="button" onClick={tap}>{snd ? '소리 끄기' : '소리 켜기'}</button>
    </div>
  )
}

const E = 'cubic-bezier(.16,1,.3,1)'
export const fxCss = `
.fx{position:absolute;inset:0;overflow:hidden;pointer-events:none;animation:fx-off 160ms linear 1250ms forwards}
.fx i{position:absolute;display:block}
.cv .fx-spin img{position:absolute;inset:0;width:100%;height:100%;display:block}
.cv .fx-spin .ch{inset:auto;left:553px;top:346px;width:788px;height:788px;animation:fx-tilt 1250ms ${E} 60ms both}
.fx-spin i{left:0;right:0;top:798px;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0),#000)}
.fx-phone > *{position:absolute;top:${PH.y}px;width:${PH.w + 12}px;margin-left:-6px;height:${PH.h}px}
.fx-phone .hole{background:#000}
.fx-phone > div{border-radius:66px;overflow:hidden;animation:fx-go 1000ms cubic-bezier(.6,0,.1,1) both}
.fx-phone > div i{inset:0}
.fx-phone .next{animation:fx-on 420ms ease-in-out 420ms both}
.fx-app{position:absolute;top:${PH.y + 11}px;width:${PH.w}px;height:${PH.h - 22}px;padding:0 11px;box-sizing:border-box;animation:fx-on 300ms ease-out both}
.cv .fx-app > video,.cv .fx-app > .v-live{width:100%;height:100%;object-fit:cover;border-radius:52px !important;overflow:hidden;aspect-ratio:auto !important;background:none}
.cv .fx-clip{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-film{position:absolute;inset:0;background:#000}
.cv .fx-film video{width:100%;height:100%;object-fit:contain;display:block}
.fx-film button{position:absolute;right:48px;bottom:64px;min-height:56px;padding:0 24px;border:0;border-radius:8px;background:#111;color:#fff;font:600 22px/1 var(--fb);cursor:pointer}
@keyframes fx-off{to{opacity:0;visibility:hidden}}
@keyframes fx-on{from{opacity:0}}
@keyframes fx-tilt{from{transform:none}to{transform:rotate(17.95deg)}}
@keyframes fx-go{from{transform:translateX(var(--d))}}
@media (prefers-reduced-motion:reduce){.fx{display:none}}
`
