// opengym-vi: the few sentences that exist only in the lite build, Vietnamese first. Kept out of the locale packs so those stay upstream's.
import { useStore } from '../store/useStore.js'

const VI = {
  title: 'Dữ liệu lưu trong MasterEnglish',
  sub: 'Bật Đồng bộ trong MasterEnglish để dùng trên nhiều máy. Ảnh chỉ nằm trên máy này.',
  fork: 'opengym-vi: bản rút gọn tiếng Việt, sửa đổi từ openGym',
  source: 'Mã nguồn bản này',
}
const EN = {
  title: 'Your data is kept in MasterEnglish',
  sub: 'Switch on sync in MasterEnglish to use it on several devices. Photos stay on this device.',
  fork: 'opengym-vi: a lighter Vietnamese edition, modified from openGym',
  source: 'Source code of this edition',
}
export const hostedNote = () => (useStore.getState().S.lang === 'vi' ? VI : EN)
