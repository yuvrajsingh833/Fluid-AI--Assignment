# 🚀 Quick Start Guide

## For Replit Deployment (Recommended)

1. **Create a new Repl**
   - Go to [replit.com](https://replit.com)
   - Click "Create Repl"
   - Choose **"Python"** template
   - Name: `task-board`

2. **Upload Files**
   - Upload all files from this project
   - Ensure `.replit` and `replit.nix` are in root

3. **Run**
   - Click the green "Run" button
   - Wait for dependencies to install (first run only)
   - Your app will be live!

4. **Get Preview URL**
   - Click the "Open in new tab" icon (🔗)
   - Copy that URL - **this is your preview link!**

## For Local Testing

### Windows:
```bash
start.bat
```

### Mac/Linux:
```bash
chmod +x start.sh
./start.sh
```

### Manual:
```bash
# Terminal 1 - Backend
cd backend
pip install -r requirements.txt
python main.py

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

Then visit: http://localhost:3000

## Features to Showcase

✅ **Core Requirements:**
- Add tasks with input box
- Complete checkbox for each task
- Delete button for each task
- Progress indicator (percentage + bar)

✨ **Unique Feature:**
- **Task Categories** with color coding:
  - 📝 General (Indigo)
  - 💼 Work (Green)
  - 👤 Personal (Amber)
  - ⚡ Urgent (Red)
- Category filtering buttons
- Visual category badges on tasks
- Category selection when adding tasks

🎨 **UI Polish:**
- Beautiful gradient background
- Smooth animations
- Responsive design
- Modern card-based layout
- Stats dashboard
- Animated progress bar

## API Documentation

Once backend is running, visit:
- http://localhost:8000/docs (Swagger UI)
- http://localhost:8000/redoc (ReDoc)

## Troubleshooting

**Backend won't start:**
- Check Python 3.8+ is installed
- Run: `pip install -r backend/requirements.txt`

**Frontend won't start:**
- Check Node.js 16+ is installed
- Run: `npm install` in frontend folder

**Can't connect frontend to backend:**
- Ensure backend is running on port 8000
- Check CORS settings in `backend/main.py`
- Update `API_BASE_URL` in `frontend/src/App.jsx` if needed

## Project Structure

```
task-board/
├── backend/
│   ├── main.py           # FastAPI server
│   └── requirements.txt  # Python deps
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── App.jsx       # Main app
│   │   └── main.jsx      # Entry point
│   └── package.json      # Node deps
├── .replit               # Replit config
├── replit.nix           # Replit dependencies
└── README.md            # Full documentation
```

## Time to Deploy: ~5 minutes! ⚡

