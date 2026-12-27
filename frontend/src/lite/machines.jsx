// opengym-vi: the machine cards of "Which machines does your gym have?" with a picture, both names and one line on what
// you do on it, for people who don't know a machine by its name. The picture is the app's own still of an exercise on it.
import { useStore } from '../store/useStore.js'
import { useUI } from '../store/useUI.js'
import { EXIDX } from '../lib/exercises.ts'
import Media, { Thumb } from '../components/Media.jsx'
import Icon from '../components/Icon.jsx'
import { Button } from '../components/ui.jsx'

// kind id (lib/machine-kinds.js): [exercise that shows it, English name as printed on machines, what you do]
const M = {
  'leg-press': ['0739', 'Leg press', 'Ngồi ngả lưng, hai chân đạp bàn đỡ ra xa.'],
  'hack-squat': ['5516', 'Hack squat', 'Lưng tựa tấm đệm nghiêng, vai đội đệm, ngồi xuống rồi đứng lên.'],
  'squat-machine': ['1039', 'Squat machine', 'Đứng trong máy, vai đội đệm, ngồi xuống rồi đứng lên.'],
  'belt-squat': ['2950', 'Belt squat', 'Đeo đai quanh hông có móc tạ rồi squat, lưng không phải chịu tạ.'],
  'leg-extension': ['0585', 'Leg extension', 'Ngồi, đệm đặt trước cổ chân, duỗi thẳng gối.'],
  'leg-curl': ['0586', 'Leg curl', 'Nằm sấp hoặc ngồi, đệm đặt sau cổ chân, gập gối lại.'],
  'calf-raise': ['0605', 'Calf raise', 'Vai đội đệm hoặc đệm đè trên đùi, nhón gót lên.'],
  'hip-thrust': ['2146', 'Hip thrust', 'Lưng tựa ghế, đệm chặn ngang hông, đẩy hông lên.'],
  'hip-abduction': ['0597', 'Hip abductor / adductor', 'Ngồi, hai đệm ở đầu gối, mở đùi ra hoặc khép vào.'],
  'glute-machine': ['1037', 'Glute kickback', 'Đứng hoặc quỳ, đẩy một chân ra sau.'],
  'chest-press': ['0577', 'Chest press', 'Ngồi, hai tay đẩy cần ra trước ngực.'],
  'pec-deck': ['0596', 'Pec deck / Rear delt', 'Ngồi, ép hai cần vào giữa ngực. Quay mặt vào máy để tập vai sau.'],
  'shoulder-press': ['0603', 'Shoulder press', 'Ngồi, hai tay đẩy cần lên quá đầu.'],
  'lateral-raise': ['0584', 'Lateral raise', 'Đệm tì vào cánh tay, nâng hai tay sang ngang.'],
  'triceps-machine': ['1451', 'Triceps / Dip machine', 'Ngồi, ấn hai cần xuống cho tới khi thẳng tay.'],
  'lat-pulldown': ['0579', 'Lat pulldown', 'Ngồi, kéo cần từ trên cao xuống ngang ngực.'],
  'seated-row': ['0588', 'Seated row', 'Ngồi, kéo cần từ phía trước về bụng.'],
  't-bar-row': ['4899', 'T-bar row', 'Cúi người, kéo thanh tạ có một đầu cố định lên bụng.'],
  'biceps-curl': ['0592', 'Biceps / Preacher curl', 'Ngồi, bắp tay tì lên đệm nghiêng, cuốn cần lên.'],
  'back-extension': ['0573', 'Back extension / GHD', 'Đệm giữ phần hông và chân, ưỡn thẳng lưng lên.'],
  'smith': ['0748', 'Smith machine', 'Thanh đòn gắn trên hai ray, chỉ chạy lên xuống.'],
  'assisted-pullup': ['0017', 'Assisted pull-up / dip', 'Quỳ lên đệm, máy đỡ bớt sức nặng khi hít xà hoặc dip.'],
  'ab-machine': ['1452', 'Ab crunch / Torso twist', 'Ngồi gập bụng hoặc xoay người với tạ cản.'],
  'push-sled': ['2907', 'Sled / Prowler', 'Xe sắt chất tạ, đẩy hoặc kéo trên sàn.'],
  'cardio': ['3666', 'Treadmill, bike, rower…', 'Máy chạy bộ, xe đạp, máy leo, máy chèo thuyền.'],
  'pilates': ['10854', 'Pilates reformer', 'Giường có bệ trượt và lò xo kéo.'],
  'other': ['2285', 'Other machines', 'Máy tập cổ, cầu vai, kéo qua đầu và các máy ít gặp.'],
}
const vi = () => useStore.getState().S.lang === 'vi'

function MachineView({ k, on, toggle, close }) {
  const [id, en, what] = M[k.id]
  return <>
    <h3 style={{ marginBottom: 2 }}>{k.label()}</h3>
    {vi() && en !== k.label() && <div className="small dim" style={{ marginBottom: 10 }}>{en}</div>}
    <Media ex={EXIDX[id]} />
    {vi() && <p style={{ margin: '12px 0 16px' }}>{what}</p>}
    <Button variant={on ? undefined : 'primary'} onClick={() => { toggle(k.id); close() }}>{on ? 'Bỏ chọn máy này' : 'Phòng tôi có máy này'}</Button>
  </>
}

export function LiteMachineCard({ k, on, toggle }) {
  const [id, en, what] = M[k.id]
  const show = () => useUI.getState().openSheet(close => <MachineView k={k} on={on} toggle={toggle} close={close} />)
  return <div className={'mk-pic' + (on ? ' on' : '')} data-kind={k.id}>
    <button type="button" className="mk-pic-main" aria-pressed={on} onClick={() => toggle(k.id)}>
      <span className="mk-pic-img" aria-hidden="true"><Thumb ex={EXIDX[id]} /></span>
      <span className="mk-n">{k.label()}</span>
      {vi() && en !== k.label() && <span className="mk-c">{en}</span>}
      {vi() && <span className="mk-what">{what}</span>}
      <span className="mk-ck" aria-hidden="true">{on && <Icon name="check" />}</span>
    </button>
    <button type="button" className="mk-pic-zoom" onClick={show} aria-label={'Xem ' + k.label()}><Icon name="play" />Xem</button>
  </div>
}
