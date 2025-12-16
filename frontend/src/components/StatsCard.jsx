function StatsCard({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 text-center">
        <div className="text-3xl font-bold text-indigo-600">{stats.total}</div>
        <div className="text-sm text-gray-600 mt-1">Total Tasks</div>
      </div>
      <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 text-center">
        <div className="text-3xl font-bold text-emerald-600">{stats.completed}</div>
        <div className="text-sm text-gray-600 mt-1">Completed</div>
      </div>
      <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 text-center">
        <div className="text-3xl font-bold text-amber-600">{stats.pending}</div>
        <div className="text-sm text-gray-600 mt-1">Pending</div>
      </div>
    </div>
  )
}

export default StatsCard

