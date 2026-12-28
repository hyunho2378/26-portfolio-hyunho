import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { profile } from '../../data/profile.js'
import { color, type as typeToken, space, layout, font, tracking, motion, carousel } from '../../tokens.js'
import { contrastText, readableAccent } from '../../lib/contrastText.js'
import PosterCard from './PosterCard.jsx'
import { cases } from '../../data/cases/index.js'
import Lightbox from './Lightbox.jsx'
import { Zoom, zoomCss } from '../case/PhoneList.jsx'

// ── 우측 정보 stagger 래퍼 ─────────────────────────────────────
function Fade({ show, delay = 0, reduced, children, style }) {
  return (
    <div style={{
      opacity: show ? 1 : 0,
      transform: show ? 'translateY(0px)' : 'translateY(20px)',
      transition: reduced ? 'none'
        : `opacity 360ms ease ${delay}ms, transform 360ms ${motion.ease} ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  )
}

function Block({ label, children, accent }) {
  return (
    <div style={{ marginBottom: space[6] }}>
      <p style={{
        fontSize: typeToken.label.size,
        fontWeight: typeToken.label.weight,
        fontFamily: font.body,
        letterSpacing: typeToken.label.ls,
        color: accent || color.accent,
        marginBottom: space[2],
      }}>
        {label}
      </p>
      {children}
    </div>
  )
}

function AwardList({ awards, accent }) {
  if (!awards || awards.length === 0) return null
  return (
    <Block label="AWARD" accent={accent}>
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: space[2] }}>
        {awards.map((a) => (
          <li key={a.text} style={{ display: 'flex', gap: space[3] }}>
            <span style={{ flexShrink: 0, fontSize: typeToken.caption.size, paddingTop: space[1], fontFamily: font.body, color: color.muted }}>{a.year}</span>
            <span style={{ minWidth: 0, fontSize: typeToken.small.size, fontFamily: font.body, lineHeight: typeToken.small.lh, color: color.paper }}>{a.text}</span>
          </li>
        ))}
      </ul>
    </Block>
  )
}

function BodyText({ children }) {
  return (
    <p style={{
      fontSize: typeToken.body.size,
      fontFamily: font.body,
      color: color.paper,
      lineHeight: 1.65,
      wordBreak: 'keep-all', textWrap: 'pretty',
      overflowWrap: 'break-word',
    }}>
      {children}
    </p>
  )
}

function MetaRow({ label, value }) {
  if (!value) return null
  return (
    <div style={{ display: 'flex', gap: space[4], marginBottom: space[2] }}>
      <span style={{
        flexShrink: 0, width: space[20],
        fontSize: typeToken.small.size,
        fontFamily: font.body,
        letterSpacing: tracking.md,
        color: color.muted,
      }}>
        {label}
      </span>
      <span style={{
        fontSize: typeToken.small.size,
        fontFamily: font.body,
        color: color.paper,
        lineHeight: 1.5,
      }}>
        {value}
      </span>
    </div>
  )
}

function ToolChip({ children }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: `${space[1]} ${space[3]}`,
      border: `1px solid ${color.line}`,
      borderRadius: layout.radius.md,
      fontSize: typeToken.small.size,
      fontFamily: font.body,
      color: color.muted,
      marginRight: space[2],
      marginBottom: space[2],
    }}>
      {children}
    </span>
  )
}

function LinkBtn({ href, children, accent, same, main, even }) {
  const hoverText = contrastText(accent)
  return (
    <a
      href={href}
      target={same ? undefined : '_blank'}
      rel={same ? undefined : 'noopener noreferrer'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: space[1],
        minHeight: layout.touch,
        padding: `0 ${space[4]}`,
        border: `1px solid ${accent}`,
        borderRadius: layout.radius.md,
        fontSize: typeToken.label.size,
        fontWeight: typeToken.label.weight,
        fontFamily: font.body,
        letterSpacing: tracking.md,
        color: main ? hoverText : accent,
        backgroundColor: main ? accent : 'transparent',
        textDecoration: 'none',
        marginRight: space[3],
        marginBottom: space[3],
        transition: 'background-color 180ms ease, color 180ms ease',
        ...(even && { justifyContent: 'center', textAlign: 'center', margin: 0, minHeight: 48, padding: `0 ${space[2]}`, wordBreak: 'keep-all' }),
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = accent
        e.currentTarget.style.color = hoverText
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = main ? accent : 'transparent'
        e.currentTarget.style.color = main ? hoverText : accent
      }}
    >
      {children}
    </a>
  )
}

// 첫 줄은 포트폴리오와 Case Study, 다음 줄은 서비스와 프로토타입 링크. 모든 작업이 같은 배치를 쓴다.
// 휴대폰은 모든 버튼을 같은 크기로 한 묶음에 놓는다.
function Links({ id, links, accent, even }) {
  if (even) {
    const all = [cases[id] && { label: 'Case Study', url: `/work/${id}`, main: true }, ...links].filter(Boolean)
    const cols = all.length === 1 ? 1 : all.length === 3 && all.every((l) => l.label.length <= 10) ? 3 : 2
    return (
      <div style={{ display: 'grid', gridAutoRows: '1fr', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: space[2] }}>
        {all.map((l) => <LinkBtn key={l.label} href={l.url} accent={accent} main={l.main} even>{l.label}</LinkBtn>)}
      </div>
    )
  }
  return (
    <div style={{ marginBottom: space[6] }}>
      {cases[id] && (
        <div style={{ display: 'flex', alignItems: 'center', gap: space[4], marginBottom: space[3] }}>
          <span style={{ fontSize: typeToken.body.size, fontWeight: 700, fontFamily: font.body, color: color.paper }}>포트폴리오</span>
          <span style={{ display: 'inline-flex', marginBottom: `-${space[3]}` }}><LinkBtn href={`/work/${id}`} accent={accent} main>Case Study</LinkBtn></span>
        </div>
      )}
      {links.length > 0 && <div style={{ display: 'flex', flexWrap: 'wrap' }}>{links.map((l) => <LinkBtn key={l.label} href={l.url} accent={accent}>{l.label}</LinkBtn>)}</div>}
    </div>
  )
}

// ── 타입별 콘텐츠 ──────────────────────────────────────────────
// dev/ux 공통 — PDF 버튼 + 라이브 링크
function WorkContent({ project, noLinks }) {
  const { outcome, links, contribution } = project
  const accent = readableAccent(project.accent)
  const awards = profile.awards.filter((a) => a.project === project.id)
  const liveLinks = (links || []).filter((l) => l.url)
  return (
    <>
      {contribution && <Block label="CONTRIBUTION" accent={accent}><BodyText>{contribution}</BodyText></Block>}
      {outcome && <Block label="OUTCOME" accent={accent}><BodyText>{outcome}</BodyText></Block>}
      <AwardList awards={awards} accent={accent} />
      {!noLinks && (liveLinks.length > 0 || cases[project.id]) && (
        <Links id={project.id} links={liveLinks} accent={accent} />
      )}
    </>
  )
}

function VisualContent({ project, noLinks }) {
  const { objective, strategy, outcome, tools, links } = project
  const accent = readableAccent(project.accent)
  const awards = profile.awards.filter((a) => a.project === project.id)
  const liveLinks = (links || []).filter((l) => l.url)
  const hasLinks = liveLinks.length > 0 || cases[project.id]
  return (
    <>
      {objective && <Block label="OBJECTIVE" accent={accent}><BodyText>{objective}</BodyText></Block>}
      {strategy && <Block label="STRATEGY" accent={accent}><BodyText>{strategy}</BodyText></Block>}
      {outcome && <Block label="OUTCOME" accent={accent}><BodyText>{outcome}</BodyText></Block>}
      <AwardList awards={awards} accent={accent} />
      {tools?.length > 0 && (
        <Block label="TOOLS" accent={accent}>
          <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: space[1] }}>
            {tools.map((t) => <ToolChip key={t}>{t}</ToolChip>)}
          </div>
        </Block>
      )}
      {!noLinks && hasLinks && (
        <Links id={project.id} links={liveLinks} accent={accent} />
      )}
    </>
  )
}

// ── 메인 ───────────────────────────────────────────────────────
export default function ProjectDetail({ project, rect, number, onClose }) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const closingRef = useRef(false)

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const accentColor = readableAccent(project.accent)

  // 좌측 미디어: dev/ux=썸네일 / visual=갤러리. 없으면 포스터 유지.
  const hasThumb = project.type !== 'visual' && !project.flipImageMode && !project.flipInfoMode && !!project.thumbnail

  // ── flip 판정 (geometry보다 먼저: dockedCx 계산에 flipWide 필요) ──
  const flipImage = project.thumbnail || (project.gallery && project.gallery[0]?.src) || null
  const canFlip = (project.type === 'visual' || project.flipImageMode || project.flipInfoMode) && !!flipImage
  const flipWide = !!(project.flipInfoMode || project.flipLandscape) // 가로 웹 캡처 펼침
  const anyFlip = canFlip

  // ── geometry ──
  const vw = window.innerWidth
  const vh = window.innerHeight
  const isMobile = vw < 640
  const srcCx = rect.left + rect.width / 2
  const srcCy = rect.top + rect.height / 2

  // 휴대폰: 그림을 화면 폭에 맞춰 위에 놓고 글이 바로 아래에 붙는다. 그림과 글이 함께 스크롤된다.
  const [ratio, setRatio] = useState(flipWide ? 1.6 : 2 / 3)
  const pad = 20, shotTop = 80
  const shotH = Math.min((vw - pad * 2) / ratio, vh * 0.4), shotW = shotH * ratio
  const lift = useRef(null)

  let dockedScale, dockedCx, dockedCy
  if (isMobile) {
    dockedScale = Math.min((vw * 0.5) / rect.width, (vh * 0.3) / rect.height)
    dockedCx = vw / 2
    dockedCy = shotTop + shotH / 2
  } else {
    dockedScale = Math.min((vw * 0.34) / rect.width, (vh * 0.8) / rect.height)
    // 가로 펼침은 좌측 이미지 영역(좌패딩 4% ~ 47%) 중앙(≈vw*0.255)에 맞춰 카드를 약간 오른쪽으로
    dockedCx = flipWide ? vw * 0.255 : vw * 0.22
    dockedCy = vh * 0.5
  }
  const dockedTx = dockedCx - srcCx
  const dockedTy = dockedCy - srcCy

  // 가로 펼침 박스 — 폭 vw*0.43(우측 끝 47% < 정보 50%), 높이 vh*0.72. contain이라 어떤 비율도
  // 박스 안에서 자동 맞춤(잘림·박스 없음). 컨테이너가 dockedScale로 확대되므로 /dockedScale로 상쇄.
  const wideBox = isMobile ? { width: `${shotW / dockedScale}px`, height: `${shotH / dockedScale}px` } : { width: `${(vw * 0.43) / dockedScale}px`, height: `${(vh * 0.72) / dockedScale}px` }

  const transforms = {
    from: 'translate(0px, 0px) scale(1)',
    docked: `translate(${dockedTx}px, ${dockedTy}px) scale(${dockedScale})`,
  }
  const posterTransition = {
    from: 'none',
    docked: 'transform 600ms cubic-bezier(0.16,1,0.3,1)',
  }

  const [phase, setPhase] = useState(reduced ? 'docked' : 'from')
  const [dimIn, setDimIn] = useState(reduced)
  const [infoVisible, setInfoVisible] = useState(reduced)
  const [closing, setClosing] = useState(false)
  const [flipped, setFlipped] = useState(reduced && anyFlip)
  const [lightboxOpen, setLightboxOpen] = useState(false)  // 작품 이미지 탭 → 풀스크린 확대

  // phase machine — 카드 자리에서 정착 위치로 한 번에 이동(멈춤 없음). 이동 후반에 정보, 이어서 플립.
  useEffect(() => {
    if (reduced) return undefined
    const raf = requestAnimationFrame(() => { setPhase('docked'); setDimIn(true) })
    const tInfo = setTimeout(() => { setInfoVisible(true) }, 360)
    const tFlip = anyFlip ? setTimeout(() => setFlipped(true), 460) : null
    return () => { cancelAnimationFrame(raf); clearTimeout(tInfo); if (tFlip) clearTimeout(tFlip) }
  }, [reduced, anyFlip])

  // body scroll lock
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  // ESC
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  function handleClose() {
    if (closingRef.current) return
    closingRef.current = true
    // 포커스가 캐러셀 카드로 복귀하며 생기는 focus 링 방지
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur()
    if (reduced) { onCloseRef.current(); return }
    // 진입의 역방향: 정보 fade out과 플립 해제 → 포스터가 카드 자리로 한 번에 복귀 → 딤 fade
    if (lift.current) { lift.current.style.transition = `transform 200ms ${motion.ease}`; lift.current.style.transform = 'none' }
    setClosing(true)
    setFlipped(false)
    setInfoVisible(false)
    setTimeout(() => { setPhase('from'); setDimIn(false) }, 140)
    setTimeout(() => onCloseRef.current(), 140 + 560)
  }

  const typeLabel = project.label || (
    project.type === 'visual'
      ? (project.category || 'VISUAL DESIGN')
      : project.type === 'ux' ? 'UX DESIGN' : 'VIBE CODING'
  )

  const infoBox = isMobile
    ? { left: 0, top: 0, width: '100%', height: '100%' }
    : { left: '50%', top: 0, width: '50%', height: '100%' }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.titleKo || project.titleEn || project.title}
      style={{ position: 'fixed', inset: 0, zIndex: 60 }}
    >
      {/* 배경 딤 */}
      <div
        onClick={handleClose}
        style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundColor: color.ink,
          opacity: dimIn ? (isMobile ? 0.99 : 0.96) : 0,
          transition: reduced ? 'none' : 'opacity 520ms ease',
        }}
      />

      {/* warp 포스터 — visual은 뒤집혀 작품 이미지로, dev/ux는 앞면 유지. 이미지는 우측에. */}
      <div ref={lift} style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: rect.left,
          top: rect.top,
          width: rect.width,
          zIndex: 2,
          pointerEvents: 'none',
          transformOrigin: 'center center',
          transform: transforms[phase],
          transition: reduced ? 'none'
            : (closing && phase === 'from')
              ? 'transform 520ms cubic-bezier(0.16,1,0.3,1)'
              : posterTransition[phase],
          willChange: 'transform',
          perspective: carousel.flipPerspective,
        }}
      >
        {anyFlip ? (
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '2 / 3',
              transformStyle: 'preserve-3d',
              transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              transition: reduced ? 'none' : 'transform 720ms cubic-bezier(0.4,0,0.2,1)',
            }}
          >
            {/* 앞면 — 포스터 카드 (세로 유지) */}
            <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
              <PosterCard project={project} index={number} active={false} />
            </div>
            {/* 뒷면 — 작품 이미지. flipWide(가로)는 박스 없이 사진만 contain(좌패딩·정보 50% 고려) */}
            <div style={flipWide || isMobile ? {
              // 가로: 이미지 영역 중앙(카드 중심)에 박스 없이 contain. 검은 박스·그림자 제거.
              position: 'absolute',
              top: '50%', left: '50%',
              ...wideBox,
              transform: 'translate(-50%, -50%) rotateY(180deg)',
              backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            } : {
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              borderRadius: layout.radius.card,
              overflow: 'hidden',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <img
                src={flipImage}
                alt={project.title}
                onLoad={(e) => { const { naturalWidth: w, naturalHeight: h } = e.currentTarget; if (isMobile && w && h) setRatio(w / h) }}
                onClick={(e) => { e.stopPropagation(); setLightboxOpen(true) }}
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block', borderRadius: layout.radius.card, cursor: 'zoom-in', pointerEvents: 'auto' }}
              />
            </div>
          </div>
        ) : (
          <PosterCard project={project} index={number} active={false} />
        )}
      </div>
      </div>

      {/* 우측 정보 */}
      <div
        onScroll={isMobile ? (e) => { lift.current.style.transform = `translateY(${-e.currentTarget.scrollTop}px)` } : undefined}
        style={{
          position: 'absolute', ...infoBox, zIndex: 3,
          overflowY: 'auto',
          padding: isMobile
            ? `${shotTop + shotH + 24}px ${pad}px ${space[10]}`
            : `${dockedCy - (rect.height * dockedScale) / 2}px clamp(${space[8]}, 4vw, ${space[16]})`,
          boxSizing: 'border-box',
        }}
      >
        {isMobile && flipImage && (
          <button type="button" aria-label="이미지 크게 보기" onClick={() => setLightboxOpen(true)} style={{ position: 'absolute', top: shotTop, left: (vw - shotW) / 2, width: shotW, height: shotH, background: 'none', border: 0, cursor: 'zoom-in' }} />
        )}
        <div style={{ maxWidth: isMobile ? 'none' : layout.infoMax, width: '100%' }}>
          <Fade show={infoVisible} delay={0} reduced={reduced}>
            <p style={{
              fontSize: typeToken.label.size,
              fontWeight: typeToken.label.weight,
              fontFamily: font.body,
              letterSpacing: typeToken.label.ls,
              color: accentColor,
              marginBottom: space[3],
            }}>
              {typeLabel}
            </p>
          </Fade>

          <Fade show={infoVisible} delay={60} reduced={reduced}>
            <h1 style={{
              fontSize: typeToken.h1.size,
              fontWeight: typeToken.h1.weight,
              fontFamily: font.body,
              lineHeight: typeToken.h1.lh,
              letterSpacing: typeToken.h1.ls,
              color: color.paper,
              margin: 0,
            }}>
              {project.titleEn || project.title}
            </h1>
            {project.oneLiner && (
              <p style={{
                marginTop: space[3],
                fontSize: typeToken.body.size,
                fontFamily: font.body,
                color: color.muted,
                lineHeight: 1.6,
                wordBreak: 'keep-all', textWrap: 'pretty',
                overflowWrap: 'break-word',
              }}>
                {project.oneLiner}
              </p>
            )}
          </Fade>

          {isMobile && (cases[project.id] || project.links?.some((l) => l.url)) && (
            <Fade show={infoVisible} delay={90} reduced={reduced} style={{ marginTop: space[5] }}>
              <Links even id={project.id} links={(project.links || []).filter((l) => l.url)} accent={accentColor} />
            </Fade>
          )}

          {/* summary (100자 소개) */}
          {project.summary && (
            <Fade show={infoVisible} delay={110} reduced={reduced} style={{ marginTop: space[5] }}>
              <p style={{
                fontSize: typeToken.body.size,
                fontFamily: font.body,
                color: color.paper,
                lineHeight: 1.75,
                wordBreak: 'keep-all', textWrap: 'pretty',
                overflowWrap: 'break-word',
              }}>
                {project.summary}
              </p>
            </Fade>
          )}

          {/* dev/ux 사진 — 정보 위(상단)에 배치. visual은 좌측 카드가 플립되므로 여기 없음. */}
          {hasThumb && (
            <Fade show={infoVisible} delay={150} reduced={reduced} style={{ marginTop: space[8] }}>
              <img
                src={project.thumbnail}
                alt={project.title}
                onClick={(e) => { e.stopPropagation(); setLightboxOpen(true) }}
                style={{
                  width: '100%', maxWidth: '100%', height: 'auto',
                  display: 'block', borderRadius: layout.radius.md,
                  border: `1px solid ${color.line}`,
                  cursor: 'zoom-in',
                }}
              />
            </Fade>
          )}

          <Fade show={infoVisible} delay={180} reduced={reduced} style={{ marginTop: space[8] }}>
            {(project.type === 'dev' || project.type === 'ux') && <WorkContent project={project} noLinks={isMobile} />}
            {project.type === 'visual' && <VisualContent project={project} noLinks={isMobile} />}
          </Fade>

          <Fade show={infoVisible} delay={240} reduced={reduced} style={{ marginTop: space[4] }}>
            <MetaRow label="ROLE" value={project.role} />
            <MetaRow label="PERIOD" value={project.period} />
            {project.type !== 'visual' && project.tools?.length > 0 && (
              <div style={{ marginTop: space[4], display: 'flex', flexWrap: 'wrap' }}>
                {project.tools.map((t) => <ToolChip key={t}>{t}</ToolChip>)}
              </div>
            )}
          </Fade>
        </div>
      </div>

      {/* 닫기 */}
      <button
        onClick={handleClose}
        aria-label="닫기"
        style={{
          position: 'absolute', top: space[6], right: space[6], zIndex: 5,
          background: isMobile ? color.ink : 'none', border: `1px solid ${color.line}`,
          borderRadius: layout.radius.pill,
          width: layout.touch, height: layout.touch,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: color.paper,
          opacity: infoVisible ? 1 : 0,
          transition: 'opacity 200ms ease',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7' }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = infoVisible ? '1' : '0' }}
      >
        <X size={18} aria-hidden="true" />
      </button>

      {/* 작품 이미지 풀스크린 확대(모바일 가독성). zIndex 200으로 상세 위에 뜸. */}
      {lightboxOpen && flipImage && isMobile && <><style>{zoomCss}</style><Zoom pics={[{ src: flipImage, w: ratio * 1000, h: 1000, alt: project.titleEn }]} at={0} close={() => setLightboxOpen(false)} /></>}
      {lightboxOpen && flipImage && !isMobile && (
        <Lightbox
          items={[{ src: flipImage, alt: project.titleEn }]}
          index={0}
          onClose={() => setLightboxOpen(false)}
          onPrev={() => {}}
          onNext={() => {}}
        />
      )}
    </div>
  )
}