const preferredLength = 57
const unitsWithValue = /^(?:%|btc\b|vB\b|sats?\b|satoshis?\b|million\b|milhões\b|blocos?\b|blocks?\b|anos?\b|years?\b)/i

export function segmentCaption(text: string): string[] {
  const words = text.trim().split(/\s+/)
  const units: string[] = []
  let start = 0
  while (start < words.length) {
    const remaining = words.slice(start).join(' ').length
    const target = Math.min(preferredLength, Math.ceil(remaining / Math.ceil(remaining / preferredLength)) + 5)
    let end = start + 1
    let clause = 0
    while (end < words.length && words.slice(start, end + 1).join(' ').length <= target) {
      if (/[,;:!?]$|[^\d]\.$/.test(words[end - 1]) && end - start >= 4) clause = end
      end++
    }
    if (end < words.length && clause && end - clause <= 2) end = clause
    if (end < words.length && /\d$/.test(words[end - 1]) && unitsWithValue.test(words[end]) && end - start > 1) end--
    units.push(words.slice(start, end).join(' '))
    start = end
  }
  return units
}

export function captionDuration(text: string) {
  return Math.max(2000, Math.ceil(text.split(/\s+/).length * 60000 / 155))
}
