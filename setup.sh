#!/bin/bash

echo "=================================="
echo "Student Management System Setup"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed."
    echo "Please install Node.js from https://nodejs.org/"
    echo "Recommended version: 16.x or higher"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if Angular CLI is installed
if ! command -v ng &> /dev/null
then
    echo "📦 Installing Angular CLI..."
    npm install -g @angular/cli@16
else
    echo "✅ Angular CLI is already installed: $(ng version | head -n 1)"
fi

echo ""
echo "📦 Installing Angular dependencies..."
cd student-ui
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Setup completed successfully!"
    echo ""
    echo "=================================="
    echo "To run the application:"
    echo "=================================="
    echo ""
    echo "1. Start the Backend API (Terminal 1):"
    echo "   cd StudentWebApi"
    echo "   dotnet run"
    echo ""
    echo "2. Start the Angular UI (Terminal 2):"
    echo "   cd student-ui"
    echo "   npm start"
    echo ""
    echo "3. Open your browser:"
    echo "   Frontend: http://localhost:8081"
    echo "   API: http://localhost:8080"
    echo "   Swagger: http://localhost:8080/swagger"
    echo ""
else
    echo "❌ Setup failed. Please check the error messages above."
    exit 1
fi
