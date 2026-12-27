// opengym-vi: what the lite build leaves out of the pages, and the short exercise list. The code stays, so upstream updates merge cleanly.
import { LITE } from '../lib/demo.js'
import names from '../exercise-names/vi.js'

// Cards of Home and Stats (lib/page-layout.js ids): games and recaps around the training itself.
export const LITE_OFF_CARDS = ['recap', 'challenges']
// Rows of Stats' More list.
export const LITE_OFF_LINKS = ['tools', 'month', 'year', 'journal', 'balance']
// What is left of Settings → Look & Home (the colours are MasterEnglish's).
export const LITE_LOOK_ROWS = ['Body diagram', 'Exercise drawings', 'Motion', 'Text size']

const has = id => Object.hasOwn(names, id)
export const SHORT_COUNT = Object.keys(names).length
/** Shown in the library before anything is typed: the exercises with Vietnamese names and the person's own. A search finds them all. */
export const inShortList = (e, S) => has(e.id) || (S.customEx || []).some(c => c && c.id === e.id)
/** The catalogue with the Vietnamese ones first, each half in its own order. */
export const liteFirst = list => (LITE ? [...list.filter(e => has(e.id)), ...list.filter(e => !has(e.id))] : list)
