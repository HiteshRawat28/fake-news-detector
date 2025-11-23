export default function TextArea({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={12}
      className="w-full p-4 bg-slate-50 dark:bg-slate-700/50 border-2 border-slate-300 dark:border-slate-600 rounded-xl focus:border-violet-500 dark:focus:border-violet-400 focus:ring-4 focus:ring-violet-200 dark:focus:ring-violet-900/50 transition-all duration-300 resize-y text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-medium"
      placeholder="Paste the full text of the news article here for analysis..."
    />
  )
}

