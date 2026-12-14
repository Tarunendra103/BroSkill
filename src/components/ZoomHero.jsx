import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const MAX_SCALE = 70
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/*
  The wordmark is a window cut out of a bone-coloured layer (an SVG mask).
  Behind it sits a red panel. Scrolling scales the layer up around a point on
  the left stroke of the "o", so that stroke grows until the red panel fills
  the screen, and the panel's message fades in.
*/
export default function ZoomHero({ waLink }) {
  const section = useRef(null)
  const stage = useRef(null)
  const textRef = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [origin, setOrigin] = useState({ x: 0, y: 0 })
  const [p, setP] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // Track the stage size so the SVG covers it exactly.
  useLayoutEffect(() => {
    const el = stage.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Find a point on the left stroke of the "o" once the font has loaded.
  useEffect(() => {
    let alive = true
    const measure = () => {
      const t = textRef.current
      if (!t || !size.w) return
      try {
        const box = t.getExtentOfChar(2) // b r [o] s k i l l
        if (alive) setOrigin({ x: box.x + box.width * 0.16, y: box.y + box.height * 0.62 })
      } catch {
        /* not rendered yet */
      }
    }
    document.fonts.ready.then(measure)
    measure()
    return () => { alive = false }
  }, [size])

  // Scroll progress through the pinned section.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = section.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      setP(clamp(-r.top / total))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const { w, h } = size
  const fontSize = Math.min(w * 0.235, h * 0.42)
  const zoomT = reduced ? 0 : ease(clamp(p / 0.72))
  const scale = Math.exp(Math.log(MAX_SCALE) * zoomT)
  const introOpacity = reduced ? 1 : 1 - clamp(p / 0.18)
  const panelOpacity = reduced ? 0 : clamp((p - 0.55) / 0.25)
  const maskGone = !reduced && zoomT > 0.985

  return (
    <section ref={section} className={`zoom ${reduced ? 'is-static' : ''}`} aria-labelledby="tagline">
      <div ref={stage} className="zoom-stage">
        {/* Red panel behind the wordmark */}
        <div className="zoom-panel">
          <div className="zoom-panel-in" style={{ opacity: panelOpacity }} aria-hidden={panelOpacity < 0.1}>
            <PanelContent waLink={waLink} />
          </div>
        </div>

        {/* Bone layer with the wordmark cut out */}
        {w > 0 && !maskGone && (
          <svg
            className="zoom-mask"
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            style={{ transform: `scale(${scale})`, transformOrigin: `${origin.x}px ${origin.y}px` }}
            role="img"
            aria-label="broskill"
          >
            <defs>
              <mask id="wordmark-cut">
                <rect width={w} height={h} fill="#fff" />
                <text
                  ref={textRef}
                  x={w / 2}
                  y={h * 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="Funnel Display, sans-serif"
                  fontWeight="800"
                  fontSize={fontSize}
                  letterSpacing={-fontSize * 0.035}
                  fill="#000"
                >
                  broskill
                </text>
              </mask>
            </defs>
            <rect width={w} height={h} className="zoom-bone" mask="url(#wordmark-cut)" />
          </svg>
        )}

        {/* Tagline and scroll hint, fade out as the zoom starts */}
        <div className="zoom-intro" style={{ opacity: introOpacity }} aria-hidden={introOpacity < 0.1}>
          <h1 id="tagline" className="zoom-tagline">Built by bros, made for brands.</h1>
          {!reduced && <p className="zoom-hint">Scroll to dive in</p>}
        </div>
      </div>
      {reduced && (
        <div className="zoom-static">
          <PanelContent waLink={waLink} />
        </div>
      )}
    </section>
  )
}

function PanelContent({ waLink }) {
  return (
    <>
      <p className="zoom-kicker">broskill is a four-person web studio.</p>
      <p className="zoom-big">We build websites, make them fast, fix their design, and automate the busywork behind them.</p>
      <div className="zoom-actions">
        <a href="#contact" className="btn btn-invert">Get a free audit</a>
        <a href={waLink} className="link link-invert" target="_blank" rel="noreferrer">Message us on WhatsApp</a>
      </div>
    </>
  )
}
