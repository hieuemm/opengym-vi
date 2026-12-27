// opengym-vi: the link between this app, running in an iframe, and the app that hosts it (MasterEnglish).
//
// The host keeps the lasting copy of the data (its own first-party storage, and its own sync). What sits in this
// frame's localStorage is only the working copy: a browser may partition or clear a third-party frame's storage.
//
//   frame -> host  { og: 1, type: 'ready' }                      asked again until the host answers
//   host  -> frame { og: 1, type: 'init', slot, state, guide }   guide: true when the header has the button; state: a JSON string, or null for a new person
//   frame -> host  { og: 1, type: 'state', slot, state, quiet }  after every change (debounced); quiet: nothing new to sync
//   host  -> frame { og: 1, type: 'merge', slot, state }         another device's copy, merged into the running app
//   frame -> host  { og: 1, type: 'saved', slot }                a merge has been taken in
//   frame -> host  { og: 1, type: 'guide', open, slot }          there is a guide, open or not: the host's header shows its button
//   host  -> frame { og: 1, type: 'guide' }                      the button was pressed
//   host  -> frame { og: 1, type: 'inset', bottom }              px under the phone's home bar (a frame may not see it itself)
//
// Merging is the app's own: an incoming copy is written the way another tab of this browser would write it, and the
// store joins it (store/useStore.js syncFromSaved -> lib/sync-merge.ts mergeStates).
const KEY = 'gym_state_v1', WID = 'gym_state_wid', WID_OWNER = 'gym_state_owner', SLOT = 'gym_lite_slot'
// The only pages that may read or write the data here. A build for another host sets VITE_HOST_ORIGINS (comma separated).
const HOSTS = (import.meta.env.VITE_HOST_ORIGINS || 'https://personal-oedwk9b8.outsystemscloud.com').split(',').map(s => s.trim()).filter(Boolean)
const DEBOUNCE = 700

const read = k => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true } catch { return false } }
const parse = s => { try { const v = JSON.parse(s); return v && typeof v === 'object' && !Array.isArray(v) ? v : null } catch { return null } }

export const embedded = () => { try { return window.parent !== window } catch { return true } }

let host = null      // the origin that answered 'ready'
let slot = null      // whose data this is: 'local' or an account of the host
let lastSent = null

// The guide (guide.jsx): the host's header has its button. The host shows it only once this frame says it has one,
// and an older host without the button (init has no 'guide') gets no guide, since nothing there could close it.
let guideAsk = null, guideHost = null, hasButton = false
export function onHostGuide(ask, hosted) { guideAsk = ask; guideHost = hosted; if (started && hasButton) hosted(); return () => { guideAsk = guideHost = null } }
export const tellGuide = open => { if (host) post({ type: 'guide', open, slot }, host) }

const post = (msg, origin) => { try { window.parent.postMessage({ og: 1, ...msg }, origin) } catch { /* the host is gone */ } }

// The host's copy put where the store looks for it. The workout that is running belongs to this device: the working
// copy's, when there is one.
function takeIn(text) {
  const theirs = parse(text)
  if (!theirs) return false
  const mine = parse(read(KEY))
  if (mine) theirs.active = mine.active ?? null
  const wid = 'host-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  if (!write(KEY, JSON.stringify(theirs))) return false
  write(WID_OWNER, '')
  write(WID, wid)
  window.dispatchEvent(new StorageEvent('storage', { key: WID, newValue: wid }))
  return true
}

/** Before the app loads: waits for the host's copy. Resolves to true when the app has a host. */
export function connectHost(timeout = 6000) {
  if (!embedded()) return Promise.resolve(false)
  return new Promise(resolve => {
    let done = false, timer = null
    const ask = () => HOSTS.forEach(o => post({ type: 'ready' }, o))
    const finish = ok => { if (done) return; done = true; clearInterval(timer); resolve(ok) }
    window.addEventListener('message', e => {
      const m = e.data
      if (e.source !== window.parent || !HOSTS.includes(e.origin) || !m || m.og !== 1) return
      if (m.type === 'init' && !host) {
        host = e.origin
        hasButton = m.guide === true
        slot = String(m.slot || 'local')
        const mineSlot = read(SLOT), theirs = parse(m.state)
        const same = mineSlot === slot && !!parse(read(KEY))
        if (!same) {
          // Another person's working copy, or none: start from the host's copy alone.
          write(KEY, theirs ? JSON.stringify(theirs) : null)
          write(WID, null); write(WID_OWNER, null)
        }
        write(SLOT, slot)
        // The same person: the app starts on the working copy and takes the host's in once it runs (startSync).
        pendingIn = same && theirs ? m.state : null
        // Late: the app gave up waiting and already runs on what it had. Start again on the right copy.
        if (done) { window.location.reload(); return }
        finish(true)
      } else if (m.type === 'inset') {
        document.documentElement.style.setProperty('--native-sab', Math.min(60, Math.max(0, Number(m.bottom) || 0)) + 'px')
      } else if (m.type === 'guide' && host) {
        guideAsk?.()
      } else if (m.type === 'merge' && host && String(m.slot) === slot) {
        if (started) { takeIn(m.state); post({ type: 'saved', slot }, host); flush(true) } else pendingIn = m.state
      }
    })
    ask()
    timer = setInterval(ask, 400)
    setTimeout(() => finish(false), timeout)
  })
}

let pendingIn = null
let started = false
let flush = () => {}

/** Once the store exists: sends every saved change to the host. */
export function startSync(useStore) {
  if (!host) return
  let tm = null
  flush = (force = false) => {
    clearTimeout(tm); tm = null
    // Nothing saved yet (a new person): the state in memory says the app is up.
    const text = read(KEY) || JSON.stringify(useStore.getState().S)
    if (!text || (!force && text === lastSent)) return
    lastSent = text
    post({ type: 'state', slot, state: text }, host)
  }
  started = true
  if (hasButton) guideHost?.()
  if (pendingIn) { takeIn(pendingIn); pendingIn = null }
  useStore.subscribe((s, p) => {
    if (s.S === p.S) return
    clearTimeout(tm)
    tm = setTimeout(flush, DEBOUNCE)
  })
  // Leaving: the last change must not wait for the timer.
  window.addEventListener('pagehide', () => flush())
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush() })
  flush(true)
}
