import { useState } from 'react'

const categories = [
  { value: 'general', label: 'General', color: 'bg-indigo-500' },
  { value: 'work', label: 'Work', color: 'bg-emerald-500' },
  { value: 'personal', label: 'Personal', color: 'bg-amber-500' },
  { value: 'urgent', label: 'Urgent', color: 'bg-red-500' },
]

function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('general')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      onAddTask(title.trim(), category)
      setTitle('')
      setCategory('general')
      setIsExpanded(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
          onFocus={() => setIsExpanded(true)}
        />
        <button
          type="submit"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 font-semibold transition-all transform hover:scale-105 active:scale-95"
        >
          Add Task
        </button>
      </div>
      
      {isExpanded && (
        <div className="flex gap-2 animate-fadeIn">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 rounded-lg text-white font-medium transition-all transform hover:scale-105 ${
                category === cat.value 
                  ? `${cat.color} shadow-lg scale-105` 
                  : `${cat.color} opacity-60 hover:opacity-80`
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}
    </form>
  )
}

export default TaskInput

