import { NextResponse } from 'next/server'

import { analyzeStylistic } from '../../../lib/stylistic'

import { analyzeKeywords } from '../../../lib/keyword'

import { analyzeEmotion } from '../../../lib/emotional'

import { runMetaModel } from '../../../lib/metaModel'

export async function POST(request: Request) {
  try {
    const { text } = await request.json()

    if (!text) return NextResponse.json({ error: 'No text provided' }, { status: 400 })

    // Each analysis now returns both label and explainability info
    const stylistic = analyzeStylistic(text)
    const keywords = analyzeKeywords(text)
    const emotion = analyzeEmotion(text)

    const pred1 = stylistic.label
    const pred2 = keywords.label
    const pred3 = emotion.label

    const finalPrediction = runMetaModel(pred1, pred2, pred3)

    // Confidence heuristic: calculate based on model agreement and scores
    const basePreds = [pred1, pred2, pred3]
    const fakeVotes = basePreds.filter(p => p === 'Fake').length
    const realVotes = basePreds.filter(p => p === 'Real').length
    const uncertainVotes = basePreds.filter(p => p === 'Uncertain').length
    
    // Calculate confidence: 
    // - If final prediction is Fake: use fraction of Fake votes (0.33, 0.67, or 1.0)
    // - If final prediction is Real: use fraction of Real votes
    // - If Misleading: use 0.5 (uncertain)
    let confidence = 0.5 // default for misleading/uncertain
    
    if (finalPrediction.includes('Fake')) {
      // Confidence increases with more Fake votes
      confidence = fakeVotes / basePreds.length
      // Boost confidence if no Uncertain votes
      if (uncertainVotes === 0) confidence = Math.min(1.0, confidence + 0.1)
    } else if (finalPrediction.includes('Real')) {
      // Confidence increases with more Real votes
      confidence = realVotes / basePreds.length
      // Boost confidence if no Uncertain votes
      if (uncertainVotes === 0) confidence = Math.min(1.0, confidence + 0.1)
    } else {
      // Misleading: moderate confidence
      confidence = 0.5
    }

    return NextResponse.json({
      text, // Include original text for highlighting
      stylistic,
      keywords,
      emotion,
      basePredictions: { pred1, pred2, pred3 },
      confidence, // 0 to 1 where >0.66 strong Fake
      finalPrediction
    })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

