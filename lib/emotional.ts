const EMOTIONAL_WORDS = ['outrage', 'disaster', 'scandal', 'miracle', 'lies', 'corruption', 'shame', 'freedom', 'attack', 'powerless']

export function analyzeEmotion(text: string) {
  const cleaned = text.toLowerCase()
  const words = cleaned.split(/\s+/).filter(w => w.trim().length > 0)

  if (words.length < 20) return { label: 'Uncertain', emotionalCount: 0, matched: [] }

  const matched: string[] = []
  EMOTIONAL_WORDS.forEach(w => { if (cleaned.includes(w)) matched.push(w) })

  const emotionalCount = matched.length
  const ratio = emotionalCount / words.length

  const label = ratio > 0.02 ? 'Fake' : 'Real'

  return { label, emotionalCount, matched, ratio }
}

