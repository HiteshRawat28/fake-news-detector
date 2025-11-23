const KEYWORD_INDICATORS = {
  FAKE: ['shocking', 'unbelievable', 'secret', 'exposed', 'hoax', 'conspiracy', 'mainstream media', 'must read', 'deep state'],
  REAL: ['according to', 'reportedly', 'sources say', 'a study published', 'officials said', 'researchers found', 'confirmed', 'in a statement', 'associated press', 'reuters']
}

export function analyzeKeywords(text: string) {
  const cleaned = text.toLowerCase()
  const matchedFake: string[] = []
  const matchedReal: string[] = []

  KEYWORD_INDICATORS.FAKE.forEach(w => { if (cleaned.includes(w)) matchedFake.push(w) })
  KEYWORD_INDICATORS.REAL.forEach(w => { if (cleaned.includes(w)) matchedReal.push(w) })

  const label = matchedFake.length > matchedReal.length ? 'Fake' : 'Real'

  return { label, matchedFake, matchedReal }
}

