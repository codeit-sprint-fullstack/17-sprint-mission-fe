import { useSyncExternalStore } from 'react'

const TABLET_MIN = 744
const PC_MIN = 1200

function getDeviceType() {
  const width = window.innerWidth
  if (width >= PC_MIN) return 'pc'
  if (width >= TABLET_MIN) return 'tablet'
  return 'mobile'
}

function subscribe(callback) {
  window.addEventListener('resize', callback)
  return () => window.removeEventListener('resize', callback)
}

export function useDeviceType() {
  // 서버에는 window가 없어서 서버 값은 pc로 둠
  return useSyncExternalStore(subscribe, getDeviceType, () => 'pc')
}
