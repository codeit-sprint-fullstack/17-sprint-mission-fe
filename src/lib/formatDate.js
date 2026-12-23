const pad = (n) => String(n).padStart(2, '0')

export function formatDate(value) {
  const date = new Date(value)
  return `${date.getFullYear()}. ${pad(date.getMonth() + 1)}. ${pad(date.getDate())}`
}

const UNITS = [
  ['년', 365 * 24 * 60 * 60],
  ['개월', 30 * 24 * 60 * 60],
  ['일', 24 * 60 * 60],
  ['시간', 60 * 60],
  ['분', 60],
]

export function formatTimeAgo(value) {
  const seconds = (Date.now() - new Date(value)) / 1000
  const [unit, size] = UNITS.find(([, size]) => seconds >= size) ?? []

  return unit ? `${Math.floor(seconds / size)}${unit} 전` : '방금 전'
}
