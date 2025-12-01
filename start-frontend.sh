#!/bin/bash

# Quick Start Script for Frontend Only
# This script starts the Angular 16 app on port 8081

echo "╔════════════════════════════════════════════════════════════╗"
echo "║   Starting Frontend (Angular 16) on Port 8081             ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

cd "$(dirname "$0")/frontend"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ ERROR: Node.js is not installed!"
    echo ""
    echo "Please install Node.js first:"
    echo "  Ubuntu/Debian: curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash - && sudo apt-get install -y nodejs"
    echo "  macOS: brew install node"
    echo "  Windows: Download from https://nodejs.org/"
    echo ""
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ ERROR: npm is not installed!"
    echo "Please install npm (usually comes with Node.js)"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing npm packages (this may take a few minutes)..."
    npm install
    echo ""
fi

echo "🚀 Starting Angular development server..."
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  Frontend will be available at:                           ║"
echo "║  • http://localhost:8081                                   ║"
echo "║                                                            ║"
echo "║  Make sure the backend is running on port 8080!           ║"
echo "║  Press Ctrl+C to stop                                     ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

npm start
