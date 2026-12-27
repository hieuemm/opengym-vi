// opengym-vi: "Hướng dẫn", a map of the app for someone new. The button is in the host's own header (gym/host/me-gym.js) and
// asks for it with a message; without a host nothing here shows. Each room is a part of the app: a real picture of it
// with numbered marks, and a button that goes there.
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { create } from 'zustand'
import { useStore } from '../store/useStore.js'
import { onHostGuide, tellGuide } from './bridge.js'
import { ROOMS, ART } from './guide-rooms.js'

const useGuide = create(() => ({ at: null }))   // null: closed, 'map', or a room's number
const open = at => useGuide.setState({ at })
const seen = () => { if (!useStore.getState().S.liteGuideSeen) useStore.getState().update(s => { s.liteGuideSeen = true }) }

function GymMap({ sel }) {
  return <div className="lg-map">
    <div className="lg-rooms">{ART.map((svg, i) => <button key={i} type="button" className={sel === i ? 'on' : ''} onClick={() => open(i)}>
      <svg viewBox="0 0 176 99" aria-hidden="true"><path d="M0 97.5H176" stroke="#ced4da" strokeWidth="3" /><g dangerouslySetInnerHTML={{ __html: svg }} /></svg>
      <span>{i + 1}. {ROOMS[i].t}</span>
    </button>)}</div>
    <button type="button" className={'lg-door' + (sel === 6 ? ' on' : '')} onClick={() => open(6)}>7. {ROOMS[6].t}</button>
  </div>
}

function Room({ i }) {
  const r = ROOMS[i]
  const [pin, setPin] = useState(0)
  return <>
    <p className="lg-sub">{r.s}</p>
    {r.img && <div className="lg-shot" style={{ aspectRatio: r.r }}>
      <img src={r.img} alt={'Hình màn ' + r.t} />
      {r.p.map((p, n) => <button key={n} type="button" className={'lg-pin' + (n === pin ? ' on' : '')} style={{ left: p[0] + '%', top: p[1] + '%' }} onClick={() => setPin(n)} aria-label={p[2]}>{n + 1}</button>)}
    </div>}
    <div className="lg-list">{r.p.map((p, n) => <button key={n} type="button" className={n === pin ? 'on' : ''} aria-pressed={n === pin} onClick={() => setPin(n)}>
      <i>{n + 1}</i><span><b>{p[2]}</b>{p[3]}</span>
    </button>)}</div>
    <p className="lg-where">Ở đâu: {r.w}</p>
  </>
}

const wideQuery = '(min-width: 900px)'
function Guide({ at }) {
  const nav = useNavigate()
  const box = useRef(null)
  const [wide, setWide] = useState(() => window.matchMedia(wideQuery).matches)
  useEffect(() => { const q = window.matchMedia(wideQuery), f = () => setWide(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f) }, [])
  useEffect(() => { box.current?.focus() }, [])
  const i = at === 'map' ? (wide ? 0 : null) : at
  const goThere = () => { open(null); if (ROOMS[i].go) nav(ROOMS[i].go) }
  const step = d => open((i + d + 7) % 7)
  const intro = <p className="lg-intro">Mỗi phòng là một phần của app. Chạm vào phòng để xem cách dùng. Mới bắt đầu thì đi từ phòng 1 đến phòng 3 là tập được.</p>
  const foot = <div className="lg-foot">
    <button type="button" className="lg-btn" onClick={() => step(-1)}>Trước</button>
    <button type="button" className="lg-btn main" onClick={goThere}>{ROOMS[i ?? 0].go ? 'Mở phần này' : 'Xong'}</button>
    <button type="button" className="lg-btn" onClick={() => step(1)}>Tiếp</button>
  </div>
  return <div className={'lg' + (wide ? ' wide' : '')} role="dialog" aria-modal="true" aria-label="Hướng dẫn" tabIndex={-1} ref={box}
    onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); open(null) } }}>
    {wide ? <>
      <div className="lg-scroll"><h1>Tập luyện có gì</h1>{intro}<GymMap sel={i} /></div>
      <div className="lg-side"><div className="lg-scroll" key={i}><h1>{ROOMS[i].t}</h1><Room i={i} /></div>{foot}</div>
    </> : i === null ? <div className="lg-scroll"><h1>Tập luyện có gì</h1>{intro}<GymMap /></div>
      : <>
        <div className="lg-bar"><button type="button" className="lg-btn" onClick={() => open('map')}>Bản đồ</button><h1>{ROOMS[i].t}</h1><small>{i + 1} / 7</small></div>
        <div className="lg-scroll" key={i}><Room i={i} /></div>
        {foot}
      </>}
  </div>
}

export default function LiteGuide() {
  const at = useGuide(s => s.at)
  const [hosted, setHosted] = useState(false)
  const loc = useLocation()
  const ask = useStore(s => s.S.liteGuideSeen !== true)
  useEffect(() => onHostGuide(() => open(useGuide.getState().at === null ? 'map' : null), () => setHosted(true)), [])
  useEffect(() => { if (hosted) tellGuide(at !== null); if (at !== null) seen() }, [hosted, at !== null])
  if (!hosted) return null
  if (at !== null) return <Guide at={at} />
  if (!ask || loc.pathname !== '/home') return null
  return <div className="lg-tip" role="note">
    Lần đầu vào đây? Xem app có gì trong một phút.
    <div><button type="button" className="lg-btn main" onClick={() => open('map')}>Xem</button><button type="button" className="lg-btn dark" onClick={seen}>Để sau</button></div>
  </div>
}
