#!/bin/bash

echo "Starting Student Management System..."
echo ""

# Function to cleanup background processes on exit
cleanup() {
    echo ""
    echo "Shutting down..."
    kill $API_PID $UI_PID 2>/dev/null
    exit
}

trap cleanup EXIT INT TERM

# Start the API
echo "🚀 Starting ASP.NET Core API on port 8080..."
cd StudentWebApi
dotnet run &
API_PID=$!
cd ..

# Wait for API to start
echo "⏳ Waiting for API to start..."
sleep 5

# Start the Angular UI
echo "🚀 Starting Angular UI on port 8081..."
cd student-ui
npm start &
UI_PID=$!
cd ..

echo ""
echo "✅ Both services are starting..."
echo ""
echo "=================================="
echo "Access the application at:"
echo "=================================="
echo "Frontend: http://localhost:8081"
echo "API: http://localhost:8080"
echo "Swagger: http://localhost:8080/swagger"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for both processes
wait $API_PID $UI_PID
