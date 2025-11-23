export default function HighlightedText({ text, matches }: { text: string; matches: string[] }) {
  if (!matches || matches.length === 0) {
    return <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-200 leading-relaxed">{text}</div>
  }

  // naive highlight: wrap matched substrings (case-insensitive)
  let out = text
  matches.forEach(m => {
    const re = new RegExp('(' + m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig')
    out = out.replace(re, '<<HIGHLIGHT>>$1<</HIGHLIGHT>>')
  })

  // split and render
  const parts = out.split(new RegExp('<<HIGHLIGHT>>|<</HIGHLIGHT>>', 'g'))
  const matchPattern = new RegExp(matches.join('|'), 'i')

  return (
    <div className="prose prose-sm max-w-none break-words text-slate-700 dark:text-slate-200 leading-relaxed">
      {parts.map((p, i) => (
        p && matchPattern.test(p) ? (
          <mark key={i} className="bg-rose-300 dark:bg-rose-800 text-rose-900 dark:text-rose-100 px-2 py-1 rounded-md font-bold shadow-sm">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        )
      ))}
    </div>
  )
}

