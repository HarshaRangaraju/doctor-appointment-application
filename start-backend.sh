#!/bin/bash

# Quick Start Script for Backend Only
# This script starts the ASP.NET Core Web API on port 8080

echo "╔════════════════════════════════════════════════════════════╗"
echo "║   Starting Backend API (ASP.NET Core 6) on Port 8080      ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

cd "$(dirname "$0")/backend"

echo "🔧 Restoring packages..."
dotnet restore

echo ""
echo "🔨 Building project..."
dotnet build

echo ""
echo "🚀 Starting API..."
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  Backend API will be available at:                        ║"
echo "║  • API Base: http://localhost:8080                         ║"
echo "║  • Swagger UI: http://localhost:8080/swagger               ║"
echo "║                                                            ║"
echo "║  Press Ctrl+C to stop                                     ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

dotnet run
