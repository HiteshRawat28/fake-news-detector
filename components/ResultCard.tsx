import HighlightedText from './HighlightedText'

export default function ResultCard({ result }: { result: any }) {
  const { stylistic, keywords, emotion, basePredictions, confidence, finalPrediction } = result

  const matched = [...(keywords.matchedFake || []), ...(emotion.matched || [])]
  
  const isFake = finalPrediction.includes('Fake')
  const isMisleading = finalPrediction.includes('Misleading')
  const confidencePercent = Math.round(confidence * 100)

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Main Prediction Card */}
      <div className={`p-6 rounded-2xl border-2 shadow-lg ${
        isFake 
          ? 'bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/40 dark:to-red-900/30 border-rose-300 dark:border-rose-700' 
          : isMisleading 
          ? 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/40 dark:to-yellow-900/30 border-amber-300 dark:border-amber-700' 
          : 'bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/40 dark:to-green-900/30 border-emerald-300 dark:border-emerald-700'
      }`}>
        <div className="text-center">
          <div className="text-4xl mb-3">
            {isFake ? '🚨' : isMisleading ? '⚠️' : '✅'}
          </div>
          <h2 className={`text-2xl md:text-3xl font-bold mb-2 ${
            isFake ? 'text-rose-700 dark:text-rose-300' : isMisleading ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300'
          }`}>
            {finalPrediction}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="flex-1 max-w-xs">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-bold text-slate-700 dark:text-slate-200">Confidence</span>
                <span className={`font-bold ${
                  isFake ? 'text-rose-600 dark:text-rose-400' : isMisleading ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
                }`}>{confidencePercent}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 shadow-inner">
                <div 
                  className={`h-3 rounded-full transition-all duration-500 shadow-sm ${
                    isFake ? 'bg-gradient-to-r from-rose-500 to-red-600' : isMisleading ? 'bg-gradient-to-r from-amber-500 to-yellow-600' : 'bg-gradient-to-r from-emerald-500 to-green-600'
                  }`}
                  style={{ width: `${confidencePercent}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Cards */}
      <div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <span>📊</span> Detailed Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-5 rounded-xl border-2 transition-all shadow-md hover:shadow-lg ${
            stylistic.label === 'Fake' 
              ? 'bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/30 dark:to-red-900/20 border-rose-300 dark:border-rose-700' 
              : stylistic.label === 'Uncertain'
              ? 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/30 dark:to-yellow-900/20 border-amber-300 dark:border-amber-700'
              : 'bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/30 dark:to-green-900/20 border-emerald-300 dark:border-emerald-700'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">✍️</span>
              <p className="font-bold text-slate-800 dark:text-slate-100">Stylistic</p>
            </div>
            <p className={`text-2xl font-bold mb-3 ${
              stylistic.label === 'Fake' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}>
              {stylistic.label}
            </p>
            <div className="space-y-1 text-sm text-slate-600 dark:text-slate-300 font-medium">
              <p>Avg sentence: {stylistic.metrics.avgSentenceLength?.toFixed(1) || 'N/A'}</p>
              <p>Words: {stylistic.metrics.wordCount || 0}</p>
              <p>Exclamations: {stylistic.metrics.exclamationPoints || 0}</p>
            </div>
          </div>

          <div className={`p-5 rounded-xl border-2 transition-all shadow-md hover:shadow-lg ${
            keywords.label === 'Fake' 
              ? 'bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/30 dark:to-red-900/20 border-rose-300 dark:border-rose-700' 
              : 'bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/30 dark:to-green-900/20 border-emerald-300 dark:border-emerald-700'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🔑</span>
              <p className="font-bold text-slate-800 dark:text-slate-100">Keywords</p>
            </div>
            <p className={`text-2xl font-bold mb-3 ${
              keywords.label === 'Fake' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}>
              {keywords.label}
            </p>
            <div className="text-sm">
              {keywords.matchedFake.length > 0 ? (
                <div>
                  <p className="text-slate-600 dark:text-slate-300 mb-1 font-medium">Suspicious terms:</p>
                  <div className="flex flex-wrap gap-1">
                    {keywords.matchedFake.slice(0, 3).map((word: string, i: number) => (
                      <span key={i} className="bg-rose-200 dark:bg-rose-800 text-rose-900 dark:text-rose-100 px-2.5 py-1 rounded-md text-xs font-bold shadow-sm">
                        {word}
                      </span>
                    ))}
                    {keywords.matchedFake.length > 3 && (
                      <span className="text-slate-500 dark:text-slate-400 text-xs font-medium">+{keywords.matchedFake.length - 3}</span>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 dark:text-slate-400 font-medium">No suspicious keywords found</p>
              )}
            </div>
          </div>

          <div className={`p-5 rounded-xl border-2 transition-all shadow-md hover:shadow-lg ${
            emotion.label === 'Fake' 
              ? 'bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-900/30 dark:to-red-900/20 border-rose-300 dark:border-rose-700' 
              : emotion.label === 'Uncertain'
              ? 'bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/30 dark:to-yellow-900/20 border-amber-300 dark:border-amber-700'
              : 'bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/30 dark:to-green-900/20 border-emerald-300 dark:border-emerald-700'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">😊</span>
              <p className="font-bold text-slate-800 dark:text-slate-100">Emotional</p>
            </div>
            <p className={`text-2xl font-bold mb-3 ${
              emotion.label === 'Fake' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}>
              {emotion.label}
            </p>
            <div className="text-sm text-slate-600 dark:text-slate-300 font-medium">
              <p>Emotional terms: {emotion.emotionalCount || 0}</p>
              {emotion.matched.length > 0 && (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {emotion.matched.slice(0, 2).join(', ')}
                  {emotion.matched.length > 2 && '...'}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Highlighted Text Section */}
      {matched.length > 0 && (
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border-2 border-slate-200 dark:border-slate-700 shadow-md">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
            <span>🔍</span> Highlighted Suspicious Content
          </h3>
          <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border-2 border-slate-200 dark:border-slate-700 max-h-64 overflow-y-auto shadow-inner">
            <HighlightedText text={result.text} matches={matched} />
          </div>
        </div>
      )}

      {/* Explanation Section */}
      <div className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/30 dark:to-purple-900/20 rounded-xl p-5 border-2 border-violet-200 dark:border-violet-800 shadow-md">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
          <span>💡</span> Why this decision?
        </h3>
        <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200 font-medium">
          <div className="flex items-start gap-2">
            <span className="text-violet-600 dark:text-violet-400 font-bold">•</span>
            <p><strong>Stylistic flags:</strong> {stylistic.matchedCaps?.length || 0} uppercase words, {stylistic.metrics?.exclamationPoints || 0} exclamation marks</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400">•</span>
            <p><strong>Keyword indicators:</strong> {keywords.matchedFake?.length || 0} suspicious terms detected</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400">•</span>
            <p><strong>Emotional language:</strong> {emotion.emotionalCount || 0} emotional terms found</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-blue-600 dark:text-blue-400">•</span>
            <p><strong>Model consensus:</strong> {Object.values(basePredictions).filter((p: any) => p === 'Fake').length} of 3 models flagged as Fake</p>
          </div>
        </div>
      </div>
    </div>
  )
}

