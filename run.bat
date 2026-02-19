@echo off
title Cyber Defence Project
echo ============================================
echo    Cyber Defence Project - Starting...
echo ============================================
echo.

:: Install Python dependencies
echo [1/3] Installing dependencies...
pip install django django-cors-headers pymongo >nul 2>&1
echo       Done.
echo.

:: Run migrations
echo [2/3] Running database migrations...
cd /d "%~dp0backend"
python manage.py migrate --run-syncdb >nul 2>&1
echo       Done.
echo.

:: Start server
echo [3/3] Starting server on http://127.0.0.1:8000
echo.
echo ============================================
echo    Open browser: http://127.0.0.1:8000
echo    Press Ctrl+C to stop
echo ============================================
echo.
python manage.py runserver
