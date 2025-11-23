export function runMetaModel(p1: string, p2: string, p3: string): string {
  const preds = [p1, p2, p3]
  const fakeCount = preds.filter(p => p === 'Fake').length

  if (fakeCount >= 2) return 'Likely Fake News'
  if (fakeCount === 0) return 'Likely Real News'
  return 'Potentially Misleading'
}

