import { steps } from '../data.js'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ramp = (t, start, len = 0.2) => clamp((t - start) / len)

const labels = [
  'A dated sample website. It is slow, cluttered, and hard to order from. Speed score 38.',
  'Step 1, build: the new site is assembled block by block.',
  'Step 2, speed: the speed score climbs from 38 to 94 and the load time drops from 6.2 to 1.1 seconds.',
  'Step 3, redesign: the order form shrinks from 9 fields to 4.',
  'Step 4, automate: a new order goes to a Google Sheet and a WhatsApp message to the owner.',
]

function scoreFor(stage, t) {
  if (stage < 2) return 38
  if (stage === 2) return Math.round(38 + 56 * ramp(t, 0.05, 0.75))
  return 94
}

function scoreTone(score) {
  if (score < 50) return 'bad'
  if (score < 90) return 'ok'
  return 'good'
}

/* The new Sharma Sweets site, shared by stages 1-4 */
function NewSite({ reveal }) {
  const r = (i) => (reveal ? { opacity: reveal(i), transform: `translateY(${(1 - reveal(i)) * 12}px)` } : undefined)
  return (
    <div className="ss">
      <div className="ss-nav" style={r(0)}>
        <span className="ss-logo">Sharma Sweets</span>
        <span className="ss-links"><span>Menu</span><span>Visit</span><span className="ss-navcta">Order</span></span>
      </div>
      <div className="ss-hero">
        <div>
          <p className="ss-h" style={r(1)}>Fresh mithai, made every morning.</p>
          <p className="ss-p" style={r(2)}>Order by 4 pm, pick up by 6. Gwalior since 1998.</p>
          <span className="ss-btn" style={r(3)}>Order for pickup</span>
        </div>
        <div className="ss-art" style={r(2)}>
          <i className="ss-dot a" /><i className="ss-dot b" /><i className="ss-dot c" /><i className="ss-dot d" />
        </div>
      </div>
      <div className="ss-row">
        {[['Kaju katli', '₹960 / kg'], ['Motichoor laddoo', '₹480 / kg'], ['Rasmalai', '₹40 each']].map(([n, p], i) => (
          <div className="ss-item" key={n} style={r(4 + i * 0.6)}>
            <span>{n}</span><b>{p}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

function Before() {
  return (
    <div className="old">
      <div className="old-marquee">*** WELCOME *** BEST SWEETS SINCE 1998 *** CALL NOW ***</div>
      <p className="old-h">Welcome to Sharma Sweets!!!</p>
      <p className="old-links">
        <span>Home</span> | <span>About Us</span> | <span>Products</span> | <span>Gallery</span> | <span>Contact Us</span> | <span>Feedback</span>
      </p>
      <div className="old-img">Loading image… (4.8 MB)</div>
      <p className="old-text">We are the best sweet shop in the city. For orders please call or visit. Click here to download price list (PDF).</p>
      <p className="old-counter">Visitors: 004521</p>
    </div>
  )
}

function Build({ t }) {
  const reveal = (i) => ramp(t, i * 0.13, 0.2)
  return (
    <>
      <NewSite reveal={reveal} />
      <div className="guides" style={{ opacity: 1 - ramp(t, 0.7, 0.3) }} aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => <i key={i} />)}
      </div>
    </>
  )
}

function Speed({ t, score }) {
  const p = ramp(t, 0.05, 0.75)
  const load = (6.2 - 5.1 * p).toFixed(1)
  const size = (8.4 - 7.5 * p).toFixed(1)
  const tone = scoreTone(score)
  return (
    <>
      <NewSite />
      <div className="report">
        <div className={`ring ${tone}`} style={{ '--p': score }}>
          <span>{score}</span>
        </div>
        <dl>
          <div><dt>Load time</dt><dd>{load} s</dd></div>
          <div><dt>Page size</dt><dd>{size} MB</dd></div>
          <div><dt>Google can read</dt><dd>{p > 0.6 ? 'Every page' : '3 of 11 pages'}</dd></div>
        </dl>
      </div>
    </>
  )
}

const formFields = [
  { name: 'Full name', keep: true },
  { name: 'Phone', keep: true },
  { name: 'Alternate phone' },
  { name: 'Email' },
  { name: 'Address line 1' },
  { name: 'Address line 2' },
  { name: 'Pincode' },
  { name: 'How did you hear about us?' },
  { name: 'Sweet and quantity', keep: true },
  { name: 'Pickup time', added: true },
]

function Redesign({ t }) {
  let removed = 0
  const rows = formFields.map((f) => {
    let shown = 1
    if (!f.keep && !f.added) {
      shown = 1 - ramp(t, 0.08 + removed * 0.09, 0.12)
      removed += 1
    }
    if (f.added) shown = ramp(t, 0.72, 0.15)
    return { ...f, shown }
  })
  const count = rows.filter((r) => r.shown > 0.5).length
  return (
    <>
      <NewSite />
      <div className="order">
        <div className="order-head">
          <span>Place an order</span>
          <span className={count <= 4 ? 'count good' : 'count'}>{count} fields</span>
        </div>
        {rows.map((f) => (
          <div className="field" key={f.name} style={{ gridTemplateRows: `${f.shown}fr`, opacity: f.shown }}>
            <div><span>{f.name}</span></div>
          </div>
        ))}
        <span className="ss-btn wide">Order for pickup</span>
      </div>
    </>
  )
}

function Automate({ t }) {
  const on = [ramp(t, 0.05, 0.15), ramp(t, 0.38, 0.15), ramp(t, 0.7, 0.15)]
  return (
    <div className="flow">
      <div className={`node ${on[0] > 0.5 ? 'on' : ''}`} style={{ opacity: 0.35 + 0.65 * on[0] }}>
        <span className="node-k">New order on sharmasweets.in</span>
        <span>Riya, 1 kg kaju katli, pickup 6 pm</span>
      </div>
      <i className="wire" style={{ '--f': on[1] }} />
      <div className={`node ${on[1] > 0.5 ? 'on' : ''}`} style={{ opacity: 0.35 + 0.65 * on[1] }}>
        <span className="node-k">Row added to the Orders sheet</span>
        <span className="sheet"><b>Riya</b><b>Kaju katli</b><b>1 kg</b><b>6 pm</b></span>
      </div>
      <i className="wire" style={{ '--f': on[2] }} />
      <div className={`node chat ${on[2] > 0.5 ? 'on' : ''}`} style={{ opacity: 0.35 + 0.65 * on[2] }}>
        <span className="node-k">WhatsApp to the shop owner</span>
        <span className="bubble">New order from Riya: 1 kg kaju katli, pickup at 6 pm.</span>
      </div>
    </div>
  )
}

export default function BrowserWindow({ stage, t }) {
  const score = scoreFor(stage, t)
  const tone = scoreTone(score)
  const layers = [<Before key="0" />, <Build key="1" t={stage === 1 ? t : 1} />, <Speed key="2" t={stage === 2 ? t : stage > 2 ? 1 : 0} score={score} />, <Redesign key="3" t={stage === 3 ? t : stage > 3 ? 1 : 0} />, <Automate key="4" t={stage === 4 ? t : 0} />]

  return (
    <figure className="bw" role="img" aria-label={labels[stage]}>
      <div className="bw-bar">
        <span className="bw-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="bw-url">sharmasweets.in</span>
        <span className={`bw-score ${tone}`}>Speed {score}</span>
      </div>
      <div className="bw-screen">
        {layers.map((layer, i) => (
          <div key={i} className={`bw-layer ${i === stage ? 'is-on' : ''}`} aria-hidden="true">
            {layer}
          </div>
        ))}
      </div>
      <ol className="bw-steps" aria-hidden="true">
        {steps.map((s, i) => (
          <li key={s.id} className={i + 1 === stage ? 'is-on' : i + 1 < stage ? 'is-done' : ''}>{s.title}</li>
        ))}
      </ol>
      <figcaption className="bw-cap">Sample project for illustration</figcaption>
    </figure>
  )
}
