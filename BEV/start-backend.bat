@echo off
REM BEVS Admin Backend Starter Script for Windows
REM This script helps you start the comprehensive admin backend

echo 🚀 Starting BEVS Admin Backend...

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.11 or higher.
    pause
    exit /b 1
)

REM Check if we're in the right directory
if not exist "backend\main.py" (
    echo ❌ Please run this script from the project root directory.
    pause
    exit /b 1
)

REM Navigate to backend directory
cd backend

echo 📦 Installing backend dependencies...

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo 🔧 Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo 🔌 Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo 📥 Installing Python packages...
python -m pip install --upgrade pip
pip install -r requirements.txt

REM Check if .env file exists
if not exist ".env" (
    echo ⚙️ Creating environment configuration...
    copy "..\env.example" ".env"
    echo ✏️ Please edit .env file with your configuration before starting the server.
    echo 🔧 Default admin credentials: admin@university.edu / admin123
)

echo.
echo ✅ Backend setup complete!
echo.
echo 🚀 Starting the BEVS Admin Backend server...
echo 📍 API will be available at: http://localhost:8000
echo 📚 API Documentation: http://localhost:8000/docs
echo 🔍 Alternative docs: http://localhost:8000/redoc
echo.
echo 🛑 Press Ctrl+C to stop the server
echo.

REM Start the FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000

echo.
echo 👋 Backend server stopped.
pause
