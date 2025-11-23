'use client'

import React, { useEffect, useState } from 'react'

type Result = {
  stylistic?: any
  keywords?: any
  emotion?: any
  basePredictions?: { pred1?: string; pred2?: string; pred3?: string }
  confidence?: number
  finalPrediction?: string
  text?: string
}

const REFERENCE_HTML = '/mnt/data/fake_news_detector.html' // reference file (uploaded)

export default function ModernUI() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [theme, setTheme] = useState<'light'|'dark'>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Initialize theme from localStorage or system preference
    const stored = localStorage.getItem('theme')
    if (stored === 'dark' || stored === 'light') {
      setTheme(stored)
      document.documentElement.classList.toggle('dark', stored === 'dark')
    } else {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      setTheme(systemTheme)
      document.documentElement.classList.toggle('dark', systemTheme === 'dark')
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme, mounted])

  function toggleTheme() {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  async function analyze() {
    if (text.trim().length < 50) {
      setError('Please enter at least 50 characters for meaningful analysis.')
      return
    }

    setError(null)
    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      })

      if (!res.ok) {
        throw new Error('Analysis failed')
      }

      const data = await res.json()
      setResult({ ...data, text })
    } catch (e) {
      console.error(e)
      setError('Error analyzing text. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const characterCount = text.length
  const minChars = 50

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <header className="max-w-5xl mx-auto px-4 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center shadow-md">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 6h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight">Stacking Fake News Detector</h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:scale-[1.01] transition-transform"
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3v1M12 20v1M4.2 4.2l.7.7M19.1 19.1l.7.7M1 12h1M22 12h1M4.2 19.8l.7-.7M19.1 4.9l.7-.7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            )}
            <span className="text-sm">{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-12">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <article className="lg:col-span-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm p-6">
            <label htmlFor="newsText" className="text-sm font-medium text-gray-700 dark:text-gray-300">Article Text</label>
            <textarea
              id="newsText"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={14}
              className="mt-2 w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 transition-colors resize-none text-gray-900 dark:text-gray-100"
              placeholder="Paste the full text of the news article here..."
            />
            
            {error && (
              <div className="mt-3 p-3 bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800 rounded-lg">
                <p className="text-rose-800 dark:text-rose-200 text-sm">{error}</p>
              </div>
            )}

            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={analyze}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                disabled={loading || characterCount < minChars}
              >
                {loading ? (
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="white" strokeWidth="4" strokeDasharray="31.4" strokeLinecap="round" fill="none"/></svg>
                ) : null}
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
              <button
                onClick={() => { setText(''); setResult(null); setError(null); }}
                className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Clear
              </button>
              <div className="ml-auto text-xs text-gray-500 dark:text-gray-400">
                {characterCount < minChars ? (
                  <span className="text-amber-600 dark:text-amber-400">{minChars - characterCount} more chars</span>
                ) : (
                  <span className="text-emerald-600 dark:text-emerald-400">{characterCount} chars ✓</span>
                )}
              </div>
            </div>
            <div className="mt-6">
              <p className="text-sm text-gray-500 dark:text-gray-400">Tip: For better results paste the full article (remove ads and navigation).</p>
            </div>
          </article>

          <aside className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">A</div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Analysis Summary</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Shows final verdict, confidence and quick stats</p>
              </div>
            </div>
            <div className="rounded-lg p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Final Verdict</p>
                  <p className={`text-lg font-bold mt-1 ${
                    result?.finalPrediction?.includes('Fake') 
                      ? 'text-rose-600 dark:text-rose-400' 
                      : result?.finalPrediction?.includes('Misleading')
                      ? 'text-amber-600 dark:text-amber-400'
                      : result?.finalPrediction?.includes('Real')
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-gray-900 dark:text-gray-100'
                  }`}>
                    {result ? result.finalPrediction : '—'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Confidence</p>
                  <p className="text-lg font-semibold mt-1 text-gray-900 dark:text-gray-100">
                    {result ? `${Math.round((result.confidence ?? 0) * 100)}%` : '—'}
                  </p>
                </div>
              </div>
              <div className="mt-3">
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      result?.finalPrediction?.includes('Fake')
                        ? 'bg-gradient-to-r from-rose-500 to-red-600'
                        : result?.finalPrediction?.includes('Misleading')
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-600'
                        : 'bg-gradient-to-r from-emerald-500 to-green-600'
                    }`} 
                    style={{ width: `${result ? Math.min(100, Math.round((result.confidence ?? 0) * 100)) : 0}%` }} 
                  />
                </div>
              </div>
              <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Base models: {result ? `${result.basePredictions?.pred1 ?? '—'} / ${result.basePredictions?.pred2 ?? '—'} / ${result.basePredictions?.pred3 ?? '—'}` : '—'}
              </div>
            </div>
            <div className="mt-2">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick Actions</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    if (result) {
                      const dataStr = JSON.stringify(result, null, 2)
                      const dataBlob = new Blob([dataStr], { type: 'application/json' })
                      const url = URL.createObjectURL(dataBlob)
                      const link = document.createElement('a')
                      link.href = url
                      link.download = 'analysis-result.json'
                      link.click()
                    }
                  }}
                  disabled={!result}
                  className="flex-1 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Export
                </button>
              </div>
            </div>
          </aside>
        </section>

        {/* Results area */}
        <section className="mt-8 bg-transparent">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">📊 Detailed Analysis</h3>
              {result ? (
                <div className="space-y-6">
                  {/* Analysis Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className={`p-5 rounded-xl border-2 shadow-sm ${
                      result.stylistic?.label === 'Fake'
                        ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800'
                        : result.stylistic?.label === 'Uncertain'
                        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
                        : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
                    }`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">✍️</span>
                        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">Writing Style Analysis</p>
                      </div>
                      <p className={`text-xl font-bold mb-3 ${
                        result.stylistic?.label === 'Fake' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {result.stylistic?.label ?? '—'}
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Average sentence length:</span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            {result.stylistic?.metrics?.avgSentenceLength?.toFixed(1) || 'N/A'} words
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Total words:</span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            {result.stylistic?.metrics?.wordCount || 0}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Exclamation marks:</span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            {result.stylistic?.metrics?.exclamationPoints || 0}
                          </span>
                        </div>
                        {result.stylistic?.matchedCaps?.length > 0 && (
                          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                            <span className="text-gray-600 dark:text-gray-400 text-xs">
                              {result.stylistic?.matchedCaps?.length} suspicious uppercase words found
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className={`p-5 rounded-xl border-2 shadow-sm ${
                      result.keywords?.label === 'Fake'
                        ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800'
                        : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
                    }`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">🔑</span>
                        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">Keyword Analysis</p>
                      </div>
                      <p className={`text-xl font-bold mb-3 ${
                        result.keywords?.label === 'Fake' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {result.keywords?.label ?? '—'}
                      </p>
                      <div className="space-y-2">
                        {result.keywords?.matchedFake?.length > 0 ? (
                          <>
                            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                              Found {result.keywords?.matchedFake?.length} suspicious keyword{result.keywords?.matchedFake?.length !== 1 ? 's' : ''}:
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {(result.keywords?.matchedFake ?? []).slice(0, 5).map((word: string, i: number) => (
                                <span key={i} className="inline-block bg-rose-200 dark:bg-rose-800 text-rose-900 dark:text-rose-100 px-2.5 py-1 rounded-md text-xs font-semibold">
                                  {word}
                                </span>
                              ))}
                              {(result.keywords?.matchedFake ?? []).length > 5 && (
                                <span className="inline-block text-gray-500 dark:text-gray-400 text-xs font-medium px-2 py-1">
                                  +{(result.keywords?.matchedFake ?? []).length - 5} more
                                </span>
                              )}
                            </div>
                          </>
                        ) : (
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            ✓ No suspicious keywords detected
                          </p>
                        )}
                      </div>
                    </div>

                    <div className={`p-5 rounded-xl border-2 shadow-sm ${
                      result.emotion?.label === 'Fake'
                        ? 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800'
                        : result.emotion?.label === 'Uncertain'
                        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
                        : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'
                    }`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">😊</span>
                        <p className="text-sm font-bold text-gray-900 dark:text-gray-100">Emotional Tone</p>
                      </div>
                      <p className={`text-xl font-bold mb-3 ${
                        result.emotion?.label === 'Fake' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {result.emotion?.label ?? '—'}
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Emotional words found:</span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            {result.emotion?.emotionalCount || 0}
                          </span>
                        </div>
                        {result.emotion?.matched?.length > 0 && (
                          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                            <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Examples:</p>
                            <p className="text-xs text-gray-700 dark:text-gray-300 font-medium">
                              {(result.emotion?.matched ?? []).slice(0, 3).join(', ')}
                              {(result.emotion?.matched ?? []).length > 3 && '...'}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Highlighted Text Section */}
                  {(result.keywords?.matchedFake?.length > 0 || result.emotion?.matched?.length > 0) && (
                    <div className="p-5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl">
                      <h4 className="font-semibold mb-3 text-gray-900 dark:text-gray-100 flex items-center gap-2">
                        <span>🔍</span> Suspicious Content Highlighted
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                        Words and phrases that may indicate fake news are highlighted below:
                      </p>
                      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 max-h-64 overflow-y-auto">
                        <div className="prose max-w-none break-words text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                          {renderHighlighted(result.text || '', [ ...(result.keywords?.matchedFake || []), ...(result.emotion?.matched || []) ])}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Explanation Section */}
                  <div className="p-5 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 border border-violet-200 dark:border-violet-800 rounded-xl">
                    <h4 className="font-semibold mb-3 text-gray-900 dark:text-gray-100 flex items-center gap-2">
                      <span>💡</span> How We Reached This Conclusion
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <span className="text-violet-600 dark:text-violet-400 font-bold text-lg">•</span>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Writing Style Indicators</p>
                          <p className="text-gray-600 dark:text-gray-400">
                            Found {result.stylistic?.matchedCaps?.length || 0} words in ALL CAPS and {result.stylistic?.metrics?.exclamationPoints || 0} exclamation mark{result.stylistic?.metrics?.exclamationPoints !== 1 ? 's' : ''}. 
                            {result.stylistic?.label === 'Fake' ? ' These are common signs of sensationalized or fake news.' : ' The writing style appears normal.'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-violet-600 dark:text-violet-400 font-bold text-lg">•</span>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Suspicious Keywords</p>
                          <p className="text-gray-600 dark:text-gray-400">
                            Detected {result.keywords?.matchedFake?.length || 0} keyword{result.keywords?.matchedFake?.length !== 1 ? 's' : ''} commonly used in fake news articles.
                            {result.keywords?.matchedFake?.length > 0 ? ' These words are often used to create emotional reactions or spread misinformation.' : ' No suspicious keywords were found.'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-violet-600 dark:text-violet-400 font-bold text-lg">•</span>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Emotional Language</p>
                          <p className="text-gray-600 dark:text-gray-400">
                            Found {result.emotion?.emotionalCount || 0} emotional term{result.emotion?.emotionalCount !== 1 ? 's' : ''} in the text.
                            {result.emotion?.label === 'Fake' ? ' Excessive emotional language can be a sign of manipulation or fake news.' : ' The emotional tone appears balanced.'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-violet-600 dark:text-violet-400 font-bold text-lg">•</span>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Model Consensus</p>
                          <p className="text-gray-600 dark:text-gray-400">
                            {Object.values(result.basePredictions || {}).filter((p: any) => p === 'Fake').length} out of 3 analysis models flagged this as potentially fake.
                            {Object.values(result.basePredictions || {}).filter((p: any) => p === 'Fake').length >= 2 
                              ? ' The majority of models agree this may be fake news.' 
                              : Object.values(result.basePredictions || {}).filter((p: any) => p === 'Fake').length === 1
                              ? ' One model detected potential issues, but others did not.'
                              : ' All models indicate this appears to be real news.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <p className="text-lg mb-2">No analysis yet</p>
                  <p className="text-sm">Submit an article above to see detailed analysis results here.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

    </div>
  )
}

// Minimal highlighter (safe, no innerHTML) — token-aware-ish splitting
function renderHighlighted(text: string, matches: string[]) {
  if (!matches || matches.length === 0) return <pre className="whitespace-pre-wrap">{text}</pre>

  // build regex of matches, escape
  const escaped = matches.map(m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).filter(Boolean)
  if (escaped.length === 0) return <pre className="whitespace-pre-wrap">{text}</pre>

  const re = new RegExp('(' + escaped.join('|') + ')', 'ig')
  const parts = text.split(re)

  return (
    <div>
      {parts.map((p, i) => (
        re.test(p) ? (
          <span key={i} className="bg-rose-200 dark:bg-rose-800 text-rose-900 dark:text-rose-100 px-1 rounded font-medium">{p}</span>
        ) : (
          <span key={i}>{p}</span>
        )
      ))}
    </div>
  )
}
