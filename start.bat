@echo off
REM Alumni Portal Startup Script for Windows

echo.
echo ╔═══════════════════════════════════════════╗
echo ║     Alumni Portal - Quick Start          ║
echo ╚═══════════════════════════════════════════╝
echo.

REM Check if server node_modules exists
if not exist "server\node_modules" (
    echo [1/4] Installing server dependencies...
    cd server
    call npm install
    cd ..
    echo [✓] Server dependencies installed
) else (
    echo [✓] Server dependencies already installed
)

REM Check if client node_modules exists
if not exist "client\node_modules" (
    echo [2/4] Installing client dependencies...
    cd client
    call npm install
    cd ..
    echo [✓] Client dependencies installed
) else (
    echo [✓] Client dependencies already installed
)

echo [3/4] Checking environment files...

if not exist "server\.env" (
    echo WARNING: server\.env not found!
    echo Please create it with your MongoDB URI and other config
) else (
    echo [✓] Server .env exists
)

if not exist "client\.env" (
    echo WARNING: client\.env not found!
    echo Please create it with API URLs
) else (
    echo [✓] Client .env exists
)

echo.
echo [4/4] Starting application...
echo.
echo ╔═══════════════════════════════════════════╗
echo ║  Starting Server (Port 5000)              ║
echo ║  Starting Client (Port 3000)              ║
echo ║                                           ║
echo ║  Press Ctrl+C to stop servers             ║
echo ╚═══════════════════════════════════════════╝
echo.

REM Start server in background
start cmd /k "cd server && npm run dev"

REM Wait a bit for server to start
timeout /t 3 /nobreak

REM Start client
cd client
call npm start
