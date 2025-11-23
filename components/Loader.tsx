export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="w-12 h-12 rounded-full border-4 border-violet-100 dark:border-violet-900/30 border-t-violet-600 dark:border-t-violet-400 animate-spin mb-4"></div>
      <p className="text-slate-700 dark:text-slate-200 font-bold">Analyzing article...</p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">This may take a few seconds</p>
    </div>
  )
}

