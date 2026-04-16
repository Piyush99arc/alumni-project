#!/bin/bash

# Alumni Portal Startup Script for Mac/Linux

echo ""
echo "╔═══════════════════════════════════════════╗"
echo "║     Alumni Portal - Quick Start          ║"
echo "╚═══════════════════════════════════════════╝"
echo ""

# Check if server node_modules exists
if [ ! -d "server/node_modules" ]; then
    echo "[1/4] Installing server dependencies..."
    cd server
    npm install
    cd ..
    echo "[✓] Server dependencies installed"
else
    echo "[✓] Server dependencies already installed"
fi

# Check if client node_modules exists
if [ ! -d "client/node_modules" ]; then
    echo "[2/4] Installing client dependencies..."
    cd client
    npm install
    cd ..
    echo "[✓] Client dependencies installed"
else
    echo "[✓] Client dependencies already installed"
fi

echo "[3/4] Checking environment files..."

if [ ! -f "server/.env" ]; then
    echo "WARNING: server/.env not found!"
    echo "Please create it with your MongoDB URI and other config"
else
    echo "[✓] Server .env exists"
fi

if [ ! -f "client/.env" ]; then
    echo "WARNING: client/.env not found!"
    echo "Please create it with API URLs"
else
    echo "[✓] Client .env exists"
fi

echo ""
echo "[4/4] Starting application..."
echo ""
echo "╔═══════════════════════════════════════════╗"
echo "║  Starting Server (Port 5000)              ║"
echo "║  Starting Client (Port 3000)              ║"
echo "║                                           ║"
echo "║  Press Ctrl+C to stop servers             ║
echo "╚═══════════════════════════════════════════╝"
echo ""

# Start server in background
cd server
npm run dev &
SERVER_PID=$!

# Wait for server to start
sleep 3

# Start client
cd ../client
npm start

# Kill server on exit
trap "kill $SERVER_PID" EXIT
