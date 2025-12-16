import { useState, useEffect } from 'react'
import axios from 'axios'
import TaskList from './components/TaskList'
import TaskInput from './components/TaskInput'
import ProgressBar from './components/ProgressBar'
import CategoryFilter from './components/CategoryFilter'
import StatsCard from './components/StatsCard'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0, progress: 0 })
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
    fetchStats()
    // Poll for updates every 2 seconds (for multi-user scenarios)
    const interval = setInterval(() => {
      fetchTasks()
      fetchStats()
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/tasks`)
      setTasks(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching tasks:', error)
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/stats`)
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const addTask = async (title, category) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/tasks`, {
        title,
        category,
        completed: false
      })
      setTasks([...tasks, response.data])
      fetchStats()
    } catch (error) {
      console.error('Error adding task:', error)
      alert('Failed to add task. Please try again.')
    }
  }

  const toggleTask = async (taskId) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/api/tasks/${taskId}/toggle`)
      setTasks(tasks.map(task => 
        task.id === taskId ? response.data : task
      ))
      fetchStats()
    } catch (error) {
      console.error('Error toggling task:', error)
    }
  }

  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/tasks/${taskId}`)
      setTasks(tasks.filter(task => task.id !== taskId))
      fetchStats()
    } catch (error) {
      console.error('Error deleting task:', error)
      alert('Failed to delete task. Please try again.')
    }
  }

  const filteredTasks = selectedCategory === 'all' 
    ? tasks 
    : tasks.filter(task => task.category === selectedCategory)

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
            ✨ Task Board
          </h1>
          <p className="text-white/90 text-lg">Organize your life, one task at a time</p>
        </div>

        {/* Stats Card */}
        <StatsCard stats={stats} />

        {/* Progress Bar */}
        <ProgressBar progress={stats.progress} />

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
          {/* Category Filter */}
          <CategoryFilter 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* Task Input */}
          <TaskInput onAddTask={addTask} />

          {/* Task List */}
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-gray-500 text-lg">
                {selectedCategory === 'all' 
                  ? "No tasks yet. Add one to get started!" 
                  : `No ${selectedCategory} tasks. Try another category!`}
              </p>
            </div>
          ) : (
            <TaskList 
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-white/80 text-sm">
          <p>Built with React + FastAPI • Stay organized, stay productive</p>
        </div>
      </div>
    </div>
  )
}

export default App

