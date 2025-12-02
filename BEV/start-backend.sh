#!/bin/bash

# BEVS Admin Backend Starter Script
# This script helps you start the comprehensive admin backend

echo "🚀 Starting BEVS Admin Backend..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.11 or higher."
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "backend/main.py" ]; then
    echo "❌ Please run this script from the project root directory."
    exit 1
fi

# Navigate to backend directory
cd backend

echo "📦 Installing backend dependencies..."

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "🔧 Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔌 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing Python packages..."
pip install --upgrade pip
pip install -r requirements.txt

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚙️ Creating environment configuration..."
    cp ../.env.example .env
    echo "✏️ Please edit .env file with your configuration before starting the server."
    echo "🔧 Default admin credentials: admin@university.edu / admin123"
fi

echo ""
echo "✅ Backend setup complete!"
echo ""
echo "🚀 Starting the BEVS Admin Backend server..."
echo "📍 API will be available at: http://localhost:8000"
echo "📚 API Documentation: http://localhost:8000/docs"
echo "🔍 Alternative docs: http://localhost:8000/redoc"
echo ""
echo "🛑 Press Ctrl+C to stop the server"
echo ""

# Start the FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000

echo ""
echo "👋 Backend server stopped."
