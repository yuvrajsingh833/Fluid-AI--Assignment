from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import json
import os
from datetime import datetime

app = FastAPI(title="Task Board API", version="1.0.0")

# CORS middleware to allow frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
class Task(BaseModel):
    id: Optional[int] = None
    title: str
    completed: bool = False
    category: str = "general"  # general, work, personal, urgent
    created_at: Optional[str] = None

class TaskResponse(BaseModel):
    id: int
    title: str
    completed: bool
    category: str
    created_at: str

# Storage file
STORAGE_FILE = "tasks.json"

def load_tasks() -> List[dict]:
    """Load tasks from JSON file"""
    if os.path.exists(STORAGE_FILE):
        try:
            with open(STORAGE_FILE, 'r') as f:
                return json.load(f)
        except:
            return []
    return []

def save_tasks(tasks: List[dict]):
    """Save tasks to JSON file"""
    with open(STORAGE_FILE, 'w') as f:
        json.dump(tasks, f, indent=2)

def get_next_id(tasks: List[dict]) -> int:
    """Get the next available task ID"""
    if not tasks:
        return 1
    return max(task.get('id', 0) for task in tasks) + 1

@app.get("/")
def root():
    return {"message": "Task Board API is running"}

@app.get("/api/tasks", response_model=List[TaskResponse])
def get_tasks():
    """Get all tasks"""
    tasks = load_tasks()
    return tasks

@app.post("/api/tasks", response_model=TaskResponse)
def create_task(task: Task):
    """Create a new task"""
    tasks = load_tasks()
    new_id = get_next_id(tasks)
    
    new_task = {
        "id": new_id,
        "title": task.title,
        "completed": task.completed,
        "category": task.category,
        "created_at": datetime.now().isoformat()
    }
    
    tasks.append(new_task)
    save_tasks(tasks)
    return new_task

@app.put("/api/tasks/{task_id}", response_model=TaskResponse)
def update_task(task_id: int, task: Task):
    """Update a task"""
    tasks = load_tasks()
    
    for i, t in enumerate(tasks):
        if t.get('id') == task_id:
            tasks[i].update({
                "title": task.title,
                "completed": task.completed,
                "category": task.category
            })
            save_tasks(tasks)
            return tasks[i]
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.patch("/api/tasks/{task_id}/toggle", response_model=TaskResponse)
def toggle_task(task_id: int):
    """Toggle task completion status"""
    tasks = load_tasks()
    
    for i, t in enumerate(tasks):
        if t.get('id') == task_id:
            tasks[i]['completed'] = not tasks[i]['completed']
            save_tasks(tasks)
            return tasks[i]
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.delete("/api/tasks/{task_id}")
def delete_task(task_id: int):
    """Delete a task"""
    tasks = load_tasks()
    
    for i, t in enumerate(tasks):
        if t.get('id') == task_id:
            deleted_task = tasks.pop(i)
            save_tasks(tasks)
            return {"message": "Task deleted", "task": deleted_task}
    
    raise HTTPException(status_code=404, detail="Task not found")

@app.get("/api/stats")
def get_stats():
    """Get task statistics"""
    tasks = load_tasks()
    total = len(tasks)
    completed = sum(1 for t in tasks if t.get('completed', False))
    progress = int((completed / total * 100)) if total > 0 else 0
    
    return {
        "total": total,
        "completed": completed,
        "pending": total - completed,
        "progress": progress
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

