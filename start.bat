@echo off
echo Starting Task Board Application...
echo.

echo Installing backend dependencies...
cd backend
python -m pip install -r requirements.txt --quiet
if errorlevel 1 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo Installing frontend dependencies...
cd ..\frontend
call npm install --silent
if errorlevel 1 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

echo.
echo Dependencies installed!
echo.
echo Starting servers...
echo    Backend: http://localhost:8000
echo    Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop both servers
echo.

REM Start backend
cd ..\backend
start "Backend Server" python main.py

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Start frontend
cd ..\frontend
call npm run dev

pause

