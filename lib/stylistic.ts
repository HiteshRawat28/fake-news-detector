export function analyzeStylistic(text: string) {
  const sentences = text.split(/[.!?]/).filter(s => s.trim().length > 5)
  const words = text.split(/\s+/).filter(w => w.trim().length > 0)

  if (words.length < 20) return { label: 'Uncertain', metrics: {}, matchedCaps: [], exclamationCount: 0 }

  let fakeScore = 0

  const avgSentenceLength = words.length / (sentences.length || 1)
  if (avgSentenceLength < 12) fakeScore++
  if (avgSentenceLength > 25) fakeScore--

  const uppercaseWords = words.filter(word => word.length > 3 && word === word.toUpperCase())
  const uppercaseRatio = uppercaseWords.length / words.length
  if (uppercaseRatio > 0.05) fakeScore += 2

  const exclamationPoints = (text.match(/!/g) || []).length
  if (exclamationPoints / (sentences.length || 1) > 0.5) fakeScore++

  const label = fakeScore > 0 ? 'Fake' : 'Real'

  return {
    label,
    metrics: {
      avgSentenceLength,
      uppercaseRatio,
      exclamationPoints,
      wordCount: words.length
    },
    matchedCaps: uppercaseWords.slice(0, 10)
  }
}

