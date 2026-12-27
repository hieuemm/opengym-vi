// opengym-vi: the page's entry. Every other build goes straight on to the app (main.jsx). The lite build first gets the
// person's data from the app that hosts it (bridge.js): the store reads localStorage the moment it is imported.
import { LITE } from '../lib/demo.js'
import { setUnavailableModules } from '../lib/modules.js'
import { connectHost, startSync } from './bridge.js'
import './lite.css'

// Needs a server, a phone app or another service, or is left out to keep the app light
// (seasonal themes, form videos). The code stays, so upstream updates merge cleanly.
export const LITE_OFF_MODULES = ['coach', 'integrations', 'community', 'watch', 'health', 'checkin', 'videos', 'seasonal']

async function start() {
  if (LITE) {
    setUnavailableModules(LITE_OFF_MODULES)
    document.documentElement.dataset.lite = ''
    await connectHost()
    // The language's words before the first drawing: the app loads them after it, so it showed English for a moment.
    const S = (await import('../store/useStore.js')).useStore.getState().S
    const { setLang } = await import('../lib/i18n.js')
    await setLang(S.lang, S.enParens?.[S.lang] ?? true, S.enOnly?.[S.lang] === true).catch(() => {})
  }
  await import('../main.jsx')
  if (LITE) startSync((await import('../store/useStore.js')).useStore)
}
start()
