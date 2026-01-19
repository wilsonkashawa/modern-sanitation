@echo off
title Modern Sanitation Server
color 0a
cls

echo ========================================================
echo   MODERN SANITATION - PHP SERVER
echo ========================================================
echo.
echo   1. The server is starting now.
echo   2. KEEP THIS WINDOW OPEN.
echo   3. Go to your browser and type: http://localhost:8000
echo.
echo ========================================================
echo.

:: Check if PHP exists
if not exist "C:\xampp\php\php.exe" (
    color 0c
    echo ERROR: Could not find PHP at C:\xampp\php\php.exe
    echo.
    echo Please make sure XAMPP is installed correctly.
    pause
    exit
)

:: Start the server
"C:\xampp\php\php.exe" -S localhost:8000 -t php-version

pause
