import vHome from '../assets/work/virangna-home.webp'
import vMap from '../assets/work/virangna-live-map.webp'
import vSos from '../assets/work/virangna-sos-countdown.webp'

/* Shared frames */
function Browser({ url, children, className = '' }) {
  return (
    <div className={`mk-browser ${className}`}>
      <div className="mk-bar"><span className="mk-dots"><i /><i /><i /></span><span className="mk-url">{url}</span></div>
      <div className="mk-page">{children}</div>
    </div>
  )
}

function Phone({ children, className = '', style }) {
  return (
    <div className={`mk-phone ${className}`} style={style}>
      <div className="mk-phone-screen">{children}</div>
    </div>
  )
}

/* EV ChargeShare: map, charger list, booking card */
function EvMock() {
  const chargers = [
    ['Sharma Residency', '1.2 km', '7.4 kW', '₹14/kWh', true],
    ['City Mall P2', '2.8 km', '22 kW', '₹18/kWh', false],
    ['Green Villa', '3.1 km', '3.3 kW', '₹11/kWh', false],
  ]
  return (
    <div className="mk-stage mk-ev">
      <Browser url="evchargeshare.app/find">
        <div className="ev">
          <div className="ev-side">
            <p className="ev-h">Chargers near you</p>
            <div className="ev-search">Gwalior, MP</div>
            {chargers.map(([n, d, kw, price, on]) => (
              <div key={n} className={`ev-item ${on ? 'is-on' : ''}`}>
                <b>{n}</b>
                <span>{d} away, {kw}</span>
                <em>{price}</em>
              </div>
            ))}
          </div>
          <div className="ev-map">
            <i className="ev-road a" /><i className="ev-road b" /><i className="ev-road c" />
            <span className="ev-pin p1">7.4</span><span className="ev-pin p2">22</span><span className="ev-pin p3">3.3</span>
            <span className="ev-you" />
            <div className="ev-book">
              <b>Book Sharma Residency</b>
              <div className="ev-slots"><span>5:00</span><span className="is-on">6:00</span><span>7:00</span></div>
              <span className="ev-btn">Book 6:00 pm slot</span>
            </div>
          </div>
        </div>
      </Browser>
    </div>
  )
}

/* Virangna: three phones with the real app screens */
function VirangnaMock() {
  return (
    <div className="mk-stage mk-virangna">
      <Phone className="vp left"><img src={vMap} alt="Virangna live safety map with a risk warning" loading="lazy" width="360" height="800" /></Phone>
      <Phone className="vp mid"><img src={vHome} alt="Virangna home screen with the SOS button and threat detection switches" loading="lazy" width="360" height="800" /></Phone>
      <Phone className="vp right"><img src={vSos} alt="Virangna emergency countdown screen" loading="lazy" width="360" height="800" /></Phone>
    </div>
  )
}

/* Sharma Sweets: desktop site with phone overlap */
function SweetsMock() {
  return (
    <div className="mk-stage mk-sweets">
      <Browser url="sharmasweets.in" className="sw-desk">
        <div className="sw">
          <div className="sw-nav"><b>Sharma Sweets</b><span>Menu</span><span>Visit</span><span className="sw-cta">Order</span></div>
          <div className="sw-hero">
            <div><p className="sw-h">Fresh mithai, made every morning.</p><span className="sw-btn">Order for pickup</span></div>
            <div className="sw-art"><i className="a" /><i className="b" /><i className="c" /></div>
          </div>
          <div className="sw-row"><span>Kaju katli<b>₹960 / kg</b></span><span>Laddoo<b>₹480 / kg</b></span><span>Rasmalai<b>₹40 each</b></span></div>
        </div>
      </Browser>
      <Phone className="sw-phone">
        <div className="sw sw-m">
          <b className="sw-mlogo">Sharma Sweets</b>
          <p className="sw-h">Fresh mithai, made every morning.</p>
          <div className="sw-art small"><i className="a" /><i className="b" /></div>
          <span className="sw-btn">Order for pickup</span>
        </div>
      </Phone>
    </div>
  )
}

/* CarePlus Clinic: before and after booking screens */
function ClinicMock() {
  const before = ['Full name', 'Father\'s name', 'Age', 'Gender', 'Phone', 'Alternate phone', 'Email', 'Address', 'Symptoms']
  return (
    <div className="mk-stage mk-clinic">
      <figure className="cl-col">
        <Phone className="cl-phone before">
          <div className="cl">
            <b className="cl-title">Book appointment</b>
            {before.map((f) => <span key={f} className="cl-field">{f}</span>)}
            <span className="cl-submit old">SUBMIT</span>
          </div>
        </Phone>
        <figcaption>Before: 9 fields</figcaption>
      </figure>
      <figure className="cl-col">
        <Phone className="cl-phone after">
          <div className="cl new">
            <b className="cl-title">Book a visit</b>
            <span className="cl-label">Doctor</span>
            <span className="cl-doc">Dr. Mehta, General physician</span>
            <span className="cl-label">Day</span>
            <div className="cl-chips"><span>Mon</span><span className="is-on">Tue</span><span>Wed</span></div>
            <span className="cl-label">Time</span>
            <div className="cl-chips"><span>10:30</span><span>11:00</span><span className="is-on">4:30</span></div>
            <span className="cl-field">Your phone number</span>
            <span className="cl-submit">Confirm Tuesday 4:30 pm</span>
          </div>
        </Phone>
        <figcaption>After: 4 taps</figcaption>
      </figure>
    </div>
  )
}

/* Urban Threads: store page with a speed report */
function ThreadsMock() {
  return (
    <div className="mk-stage mk-threads">
      <Browser url="urbanthreads.store/new">
        <div className="ut">
          <div className="ut-nav"><b>URBAN THREADS</b><span>New</span><span>Men</span><span>Women</span></div>
          <div className="ut-grid">
            {['#C9B8A6', '#2F3A4A', '#A84B3A', '#D8D2C4'].map((c, i) => (
              <div key={c} className="ut-card"><i style={{ background: c }} /><span>Oversized tee {i + 1}</span><b>₹{[799, 999, 899, 1199][i]}</b></div>
            ))}
          </div>
        </div>
      </Browser>
      <div className="ut-report">
        <p className="ut-rh">Mobile speed score</p>
        <div className="ut-scores">
          <div><span className="ut-n bad">31</span><span>Before</span></div>
          <div className="ut-arrow" aria-hidden="true" />
          <div><span className="ut-n good">92</span><span>Target</span></div>
        </div>
        <p className="ut-line">Page weight 6.8 MB to 1.2 MB</p>
      </div>
    </div>
  )
}

const map = { ev: EvMock, virangna: VirangnaMock, sweets: SweetsMock, clinic: ClinicMock, threads: ThreadsMock }

export default function Mockup({ id }) {
  const C = map[id]
  return C ? <C /> : null
}
