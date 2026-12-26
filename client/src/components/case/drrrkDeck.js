// 드르륵칵 발표 장 목록과 장 사이 전환. 출처: public/pdf/drrrk.pdf(56쪽)와 피그마 최종발표 페이지.
// 기본은 옆으로 넘긴다. 앞 장과 다음 장의 그림이 이어지는 자리만 아래 전환을 쓴다.
//   hold  배치가 같은 장. 제자리에서 겹쳐 바꾼다(피그마 디졸브 0.4초)
//   phone 제자리에서 바뀌면서 휴대폰이 앞 장 자리에서 다음 장 자리로 옮겨 간다
//   spin  표지 의자가 기울어진다(피그마 스마트 애니메이트 1.25초)
//   up    25쪽 아래로 내려간 점선이 26쪽 위의 점선으로 이어진다
//   27쪽은 피그마 원본 영상(드르륵영상1, 13초)을 장에 들어올 때 처음부터 1번 재생한다
// 3쪽(브랜드 필름 첫 장면)은 맨 앞의 필름으로 대신한다.
import meta from '../../data/slideMeta.json'

const P = '/case/drrrk/'
const src = (n) => `${P}deck/${String(n).padStart(2, '0')}.webp`
const FX = { 2: 'spin', 6: 'hold', 8: 'hold', 20: 'hold', 21: 'hold', 22: 'hold', 23: 'hold', 26: 'up', 27: 'hold', 28: 'hold', 33: 'hold' }
for (let n = 39; n <= 47; n++) FX[n] = 'phone'
for (let n = 50; n <= 54; n++) FX[n] = 'phone'
// 휴대폰 틀의 왼쪽 자리(1920 기준 실측). 너비 425, 위 97, 높이 885는 모든 장이 같다.
const X = { 34: 1172, 38: 1396, 39: 1396, 40: 1172, 41: 1396, 42: 1172, 43: 1172, 44: 1074, 45: 1396, 46: 1172, 47: 1172, 49: 1396, 50: 1396, 51: 1396, 52: 1396, 53: 1396, 54: 1396 }
// 휴대폰 화면에서 실제 앱이나 앱 영상을 돌리는 장
const app = (at) => `https://drrrk.vercel.app/?at=${at}`
const SCREEN = {
  34: { live: app(55), alt: '클립' }, 38: { live: app(24), alt: '고민 입력' }, 41: { live: app(28), alt: '방' }, 46: { live: app(2), alt: '리포트' }, 51: { live: app(43), alt: '혼자 드르륵' },
  40: { video: 'room-enter-ssang' }, 45: { video: 'rec-sunrise' },
}
export const PH = { w: 425, h: 885, y: 97 }

export const drrrkDeck = () => {
  const out = [{ t: 'film', bg: 'page' }]
  for (let n = 1; n <= 56; n++) {
    if (n === 3) continue
    const fx = FX[n]
    out.push({ t: 'image', n, img: { src: src(n), w: 2400, h: 1350, alt: `드르륵칵 발표 ${n}쪽` }, m: meta[src(n)], fx, clip: n === 27 ? 'chair-drag' : undefined, x: X[n], screen: SCREEN[n], from: fx === 'phone' ? { src: src(n - 1), x: X[n - 1] } : undefined })
  }
  return out
}
