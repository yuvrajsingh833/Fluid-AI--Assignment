# Deployment Guide

## Quick Deploy on Replit

### Step 1: Create a New Repl
1. Go to [Replit](https://replit.com)
2. Click "Create Repl"
3. Select **"Python"** template
4. Name it "task-board"

### Step 2: Upload Files
1. Upload all project files to your Repl
2. Make sure the structure matches:
   ```
   .
   ├── backend/
   ├── frontend/
   ├── .replit
   ├── replit.nix
   └── run.sh
   ```

### Step 3: Configure Replit
The `.replit` and `replit.nix` files are already configured. Replit should automatically:
- Install Python dependencies
- Install Node.js dependencies
- Start both backend and frontend

### Step 4: Run
1. Click the "Run" button in Replit
2. Wait for dependencies to install (first time only)
3. The app will be available at the Replit preview URL

### Step 5: Get Preview URL
1. Once running, click the "Open in new tab" icon
2. Copy the URL - this is your preview link!

## Alternative: Deploy on Emergent

### Backend (Python)
1. Create a new Python project
2. Upload `backend/` folder
3. Install dependencies: `pip install -r requirements.txt`
4. Run: `python main.py`
5. Note the backend URL

### Frontend (Node.js)
1. Create a new Node.js project
2. Upload `frontend/` folder
3. Update `frontend/src/App.jsx`:
   ```javascript
   const API_BASE_URL = 'YOUR_BACKEND_URL'
   ```
4. Install: `npm install`
5. Run: `npm run dev`
6. Get the preview URL

## Environment Variables (Optional)

If backend and frontend are on different domains:

**Frontend:**
Create `frontend/.env`:
```
VITE_API_URL=https://your-backend-url.replit.app
```

## Troubleshooting

### Backend not starting
- Check Python version (3.8+)
- Verify `requirements.txt` is installed
- Check port 8000 is available

### Frontend not connecting
- Verify backend is running
- Check CORS settings in `backend/main.py`
- Update `API_BASE_URL` in `frontend/src/App.jsx`

### Dependencies not installing
- Replit: Check `replit.nix` includes Node.js
- Manual: Run `npm install` in frontend folder

## Single URL Deployment (Replit)

For a single preview URL, use Replit's built-in server:
1. Backend runs on port 8000
2. Frontend runs on port 3000
3. Replit proxy handles routing
4. One URL serves everything!

