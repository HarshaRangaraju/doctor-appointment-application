#!/bin/bash

echo "================================================"
echo "Starting Clinic Appointment System"
echo "================================================"
echo ""

# Start Backend (ASP.NET Core Web API)
echo "Starting Backend API on port 8080..."
cd backend
dotnet run &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 5

# Start Frontend (Angular)
echo ""
echo "Starting Frontend on port 8081..."
cd frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing npm packages (first time setup)..."
    npm install
fi

npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "================================================"
echo "Applications Started Successfully!"
echo "================================================"
echo "Backend API: http://localhost:8080"
echo "Swagger UI: http://localhost:8080/swagger"
echo "Frontend: http://localhost:8081"
echo ""
echo "Press Ctrl+C to stop both applications"
echo "================================================"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
