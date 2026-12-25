// 피그마 최종 화면을 이어 만든 프로토타입. 버튼 자리는 피그마 노드 좌표(390 x 844)를 그대로 쓴다.
// spots: [x, y, 너비, 높이, 갈 화면, 이름]. auto: [갈 화면, 기다릴 시간(ms)]
import { useEffect, useState } from 'react'

export default function Proto({ p }) {
  const [at, setAt] = useState(p.start)
  const [hint, setHint] = useState(false)
  const s = p.screens[at]
  useEffect(() => {
    if (!s.auto) return
    const t = setTimeout(() => setAt(s.auto[0]), s.auto[1])
    return () => clearTimeout(t)
  }, [at, s])
  useEffect(() => { // 다음 화면 그림을 미리 받아 둔다
    ;[...(s.spots || []).map((x) => x[4]), s.auto?.[0]].filter(Boolean).forEach((k) => { new Image().src = p.dir + k + '.webp' })
  }, [at, s, p.dir])
  return (
    <div className="v-proto">
      <div className={`v-proto-s${hint ? ' hint' : ''}`} onClick={() => { setHint(true); setTimeout(() => setHint(false), 700) }}>
        <img key={at} src={`${p.dir}${at}.webp`} width="780" height="1688" alt={s.name} />
        {(s.spots || []).map(([x, y, w, h, to, label]) => (
          <button key={label + to} type="button" aria-label={label} onClick={(e) => { e.stopPropagation(); setAt(to) }} style={{ left: `${x / 3.9}%`, top: `${y / 8.44}%`, width: `${w / 3.9}%`, height: `${h / 8.44}%` }} />
        ))}
      </div>
    </div>
  )
}
