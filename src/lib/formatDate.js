const pad = (n) => String(n).padStart(2, '0')

export function formatDate(value) {
  const date = new Date(value)
  return `${date.getFullYear()}. ${pad(date.getMonth() + 1)}. ${pad(date.getDate())}`
}
