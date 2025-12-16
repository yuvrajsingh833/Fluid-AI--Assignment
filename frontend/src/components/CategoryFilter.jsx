const categories = [
  { value: 'all', label: 'All Tasks', icon: '📋', color: 'bg-gray-600' },
  { value: 'general', label: 'General', icon: '📝', color: 'bg-indigo-500' },
  { value: 'work', label: 'Work', icon: '💼', color: 'bg-emerald-500' },
  { value: 'personal', label: 'Personal', icon: '👤', color: 'bg-amber-500' },
  { value: 'urgent', label: 'Urgent', icon: '⚡', color: 'bg-red-500' },
]

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Filter by Category</h3>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onCategoryChange(cat.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-all transform hover:scale-105 active:scale-95 ${
              selectedCategory === cat.value
                ? `${cat.color} text-white shadow-lg scale-105`
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="mr-2">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategoryFilter

