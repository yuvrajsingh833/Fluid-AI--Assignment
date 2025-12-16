function ProgressBar({ progress }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-800">Progress</h3>
        <span className="text-2xl font-bold text-indigo-600">{progress}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-2">
        {progress === 100 
          ? "🎉 All tasks completed! Great job!" 
          : "Keep going! You're making progress."}
      </p>
    </div>
  )
}

export default ProgressBar

