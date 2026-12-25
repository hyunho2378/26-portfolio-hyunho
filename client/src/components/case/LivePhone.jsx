// 녹화 영상 대신 배포된 앱을 휴대폰 틀 안에서 실제로 돌린다. 앱이 뜨기 전에는 녹화 영상(children)이 보인다.
// 마우스 환경은 화면 근처에 오면 바로 켜고, 터치 환경은 페이지 스크롤이 막히지 않게 누른 뒤에 켠다.
import { useEffect, useRef, useState } from 'react'

export default function LivePhone({ i, children }) {
  const ref = useRef(null)
  const [near, setNear] = useState(false)
  const [tapped, setTapped] = useState(false)
  const [ready, setReady] = useState(false)
  const [scale, setScale] = useState(1)
  const [touch] = useState(() => window.matchMedia('(hover: none)').matches)
  useEffect(() => {
    const el = ref.current
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 390))
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (!e.isIntersecting) { setReady(false); setTapped(false) } }, { rootMargin: '40% 0px' })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])
  const on = near && (!touch || tapped)
  return (
    <div className="v-live" ref={ref}>
      {children}
      {on && <iframe className={ready ? 'on' : ''} src={i.live} title={i.alt} style={{ transform: `scale(${scale})` }} onLoad={() => setTimeout(() => setReady(true), 900)} />}
      {touch && !tapped && <button type="button" onClick={() => setTapped(true)}><span>직접 눌러 보기</span></button>}
    </div>
  )
}
