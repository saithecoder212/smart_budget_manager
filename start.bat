@echo off
REM Smart Budget Manager - Quick Start Script for Windows

echo.
echo ╔════════════════════════════════════════╗
echo ║  Smart Budget Manager - Setup ^& Run   ║
echo ╚════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Node.js is not installed. Please install from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node -v
echo ✓ npm found:
npm -v
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %ERRORLEVEL% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✓ Dependencies installed successfully!
echo.

REM Start the server
echo 🚀 Starting Smart Budget Manager...
echo.
echo ╔════════════════════════════════════════╗
echo ║  Server starting...                   ║
echo ║  Frontend: http://localhost:5000      ║
echo ║  API: http://localhost:5000/api       ║
echo ║  Press Ctrl+C to stop                 ║
echo ╚════════════════════════════════════════╝
echo.

call npm start
pause
