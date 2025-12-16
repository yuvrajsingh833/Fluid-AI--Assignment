#!/bin/bash

# Install Python dependencies
cd backend
pip install -r requirements.txt || pip3 install -r requirements.txt

# Install Node dependencies
cd ../frontend
npm install

# Start backend in background
cd ../backend
python main.py &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 2

# Start frontend
cd ../frontend
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT

