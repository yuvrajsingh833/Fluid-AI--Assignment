# Task Board - Full-Stack Application

A beautiful, modern task management application built with React and FastAPI.

## Features

✨ **Core Features:**
- Add tasks with custom titles
- Mark tasks as complete/incomplete
- Delete tasks
- Real-time progress indicator
- Clean, modern UI with Tailwind CSS

🎨 **Unique Feature - Task Categories:**
- **4 Category Types**: General, Work, Personal, Urgent
- **Color-coded categories** for visual organization
- **Category filtering** to view tasks by type
- **Category badges** on each task
- **Smart category selection** when adding tasks

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Axios

**Backend:**
- FastAPI (Python)
- Pydantic for data validation
- JSON file storage

## Project Structure

```
.
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── tasks.json          # Data storage (auto-generated)
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Local Development

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Backend runs on `http://localhost:8000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

## Deployment on Replit

### Option 1: Single Repl (Recommended)

1. Create a new Repl and select "Python" template
2. Upload all files
3. Create a `.replit` file with:

```toml
run = "python backend/main.py & cd frontend && npm install && npm run dev"
```

4. Add `replit.nix` for Node.js support:

```nix
{ pkgs }: {
  deps = [
    pkgs.nodejs-18_x
    pkgs.python310
  ];
}
```

### Option 2: Two Repls (Separate Frontend/Backend)

**Backend Repl:**
- Python template
- Run: `python backend/main.py`
- Expose port 8000

**Frontend Repl:**
- Node.js template
- Update `frontend/src/App.jsx` with backend URL
- Run: `cd frontend && npm install && npm run dev`

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a task
- `PATCH /api/tasks/{id}/toggle` - Toggle task completion
- `DELETE /api/tasks/{id}` - Delete a task
- `GET /api/stats` - Get task statistics

## Environment Variables

For frontend, set `VITE_API_URL` if backend is on different domain:
```
VITE_API_URL=http://your-backend-url.com
```

## Features Showcase

- **Beautiful Gradient Background**: Purple gradient for modern aesthetic
- **Animated Progress Bar**: Smooth transitions with shimmer effect
- **Category System**: Organize tasks by type with visual indicators
- **Responsive Design**: Works on desktop and mobile
- **Real-time Updates**: Auto-refresh every 2 seconds
- **Stats Dashboard**: Quick overview of task completion

## License

MIT

