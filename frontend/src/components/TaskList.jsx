function TaskList({ tasks, onToggle, onDelete }) {
  const getCategoryColor = (category) => {
    const colors = {
      general: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      work: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      personal: 'bg-amber-100 text-amber-800 border-amber-300',
      urgent: 'bg-red-100 text-red-800 border-red-300',
    }
    return colors[category] || colors.general
  }

  const getCategoryIcon = (category) => {
    const icons = {
      general: '📝',
      work: '💼',
      personal: '👤',
      urgent: '⚡',
    }
    return icons[category] || icons.general
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all hover:shadow-md ${
            task.completed 
              ? 'bg-gray-50 border-gray-200' 
              : 'bg-white border-gray-200'
          }`}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          />
          
          <div className="flex-1 flex items-center gap-3">
            <span
              className={`flex-1 ${
                task.completed 
                  ? 'line-through text-gray-500' 
                  : 'text-gray-800'
              }`}
            >
              {task.title}
            </span>
            <span
              className={`px-2 py-1 rounded-full text-xs font-semibold border ${getCategoryColor(
                task.category
              )}`}
            >
              {getCategoryIcon(task.category)} {task.category}
            </span>
          </div>
          
          <button
            onClick={() => onDelete(task.id)}
            className="px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition-all font-medium hover:scale-110 active:scale-95"
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      ))}
    </div>
  )
}

export default TaskList

