// opengym-vi: the first gym in one step. A card on Home asks which machines the gym has; the answer becomes an equipment
// profile and the equipment filter goes on, so the exercises offered are the ones that can be done there.
import { useStore } from '../store/useStore.js'
import { useUI } from '../store/useUI.js'
import { ALL_EQUIPMENT, newProfile } from '../lib/equipment.js'
import { machineFields } from '../lib/machine-kinds.js'
import { machinePickerSheet } from '../components/MachinePicker.jsx'
import CardHead from '../components/CardHead.jsx'
import { Button } from '../components/ui.jsx'

export const FIRST_GYM = 'Phòng gym của tôi'
// What nearly every gym has beside its machines. Ticked from the start: with the filter on, an empty list would hide
// every barbell and dumbbell exercise of someone who only ticked machines.
const USUAL = ['barbell', 'olympic barbell', 'ez barbell', 'dumbbell', 'cable', 'rope', 'weighted', 'weight plate', 'kettlebell', 'band', 'resistance band',
  'stability ball', 'medicine ball', 'roller', 'wheel roller', 'bench', 'adjustable bench', 'pull-up bar', 'dip bars', 'dip bar', 'squat rack', 'rack']
export const usualEquipment = () => ALL_EQUIPMENT.filter(e => USUAL.includes(e))
export const noGymYet = S => !(S.equipProfiles || []).length

const pick = nav => machinePickerSheet({ gymName: '', initial: [], onDone: kinds => {
  if (!kinds.length) return
  useStore.getState().update(s => {
    const f = machineFields(usualEquipment(), kinds), p = newProfile(FIRST_GYM)
    p.equipment = f.equipment
    if (f.machines?.length) p.machines = f.machines
    s.equipProfiles = [...(s.equipProfiles || []), p]
    s.activeEquipId = p.id
    s.equipFilterOn = true
  })
  useUI.getState().toast('Đã lưu ' + kinds.length + ' loại máy. App chỉ gợi ý bài tập được ở phòng gym của bạn.', { action: 'Xem lại', onAction: () => nav('/settings/equipment') })
} })

export function GymCard({ S, nav }) {
  if (!noGymYet(S) || S.liteGymAsk === false || S.active) return null
  return <div className="card">
    <CardHead icon="machine" tint="var(--teal)" title="Phòng gym của bạn có máy gì?" sub="Chọn máy theo ảnh. App sẽ chỉ gợi ý bài tập được ở đó." />
    <Button variant="primary" onClick={() => pick(nav)}>Chọn máy</Button>
    <div style={{ height: 8 }} />
    <Button variant="ghost" className="dim" onClick={() => useStore.getState().update(s => { s.liteGymAsk = false })}>Không cần</Button>
  </div>
}
