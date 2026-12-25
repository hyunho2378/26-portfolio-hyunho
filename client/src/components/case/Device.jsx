// 실제 아이폰 틀(900x1840). 화면 그림에 다이내믹 아일랜드가 있는 경우가 있어 틀에는 아일랜드를 두지 않는다.
export default function Device({ children }) {
  return <div className="v-phone"><div className="v-ph-s">{children}</div><img className="v-ph-f" src="/device/iphone.webp" width="900" height="1840" alt="" aria-hidden="true" /></div>
}
