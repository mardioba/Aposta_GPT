#!/bin/bash

# run_dashboard.sh - Inicia o Backend e Frontend do Corner Bet PRO

echo "🚀 Iniciando Corner Bet PRO..."

# 1. Ativa o ambiente virtual e inicia o Backend
echo "📂 Iniciando Backend (FastAPI)..."
./venv/bin/python main_api.py &
BACKEND_PID=$!

# 2. Entra na pasta do frontend e inicia o Vite
echo "💻 Iniciando Frontend (Vite)..."
cd frontend
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências do frontend (isso pode levar um minuto)..."
    npm install --no-audit --no-fund
fi
npm run dev &
FRONTEND_PID=$!

echo "✨ Sistema rodando!"
echo "📍 Backend: http://localhost:8000"
echo "📍 Dashboard: http://localhost:3000"

# Função para parar os processos ao sair
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT TERM EXIT

# Mantém o script rodando
wait
