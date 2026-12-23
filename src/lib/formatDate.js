// 서버와 브라우저의 시간대가 달라도 같은 날짜가 나오도록 시간대를 고정
const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export function formatDate(value) {
  const { year, month, day } = Object.fromEntries(
    dateFormatter.formatToParts(new Date(value)).map((p) => [p.type, p.value]),
  )

  return `${year}. ${month}. ${day}`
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
