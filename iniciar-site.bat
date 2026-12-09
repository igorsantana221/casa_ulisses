@echo off
cd /d "%~dp0"
title Casa Ulisses - servidor local
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao encontrado. Instale em https://nodejs.org e rode este arquivo de novo.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Instalando dependencias, so na primeira vez...
  call npm install
)
echo.
echo Abrindo http://localhost:5173  -  feche esta janela para desligar o site.
start "" http://localhost:5173
call npm run dev -- --port 5173 --strictPort
pause
