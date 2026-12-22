@echo off
REM Build Script for Task Management System

echo ==========================================
echo Task Management System - Build Script
echo ==========================================

cd /d "%~dp0backend"

echo Checking for Maven...
where mvn >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Maven is not installed or not in PATH
    echo Please install Maven 3.9 or later
    pause
    exit /b 1
)

echo.
echo Cleaning previous build...
mvn clean
if %errorlevel% neq 0 (
    echo ERROR: Clean failed
    pause
    exit /b 1
)

echo.
echo Compiling the project...
mvn compile
if %errorlevel% neq 0 (
    echo ERROR: Compilation failed
    pause
    exit /b 1
)

echo.
echo Packaging the application...
mvn package -DskipTests
if %errorlevel% neq 0 (
    echo ERROR: Packaging failed
    pause
    exit /b 1
)

echo.
echo ==========================================
echo Build completed successfully!
echo ==========================================
echo.
echo Application JAR: %cd%\target\task-management-system-1.0.0.jar
echo.
echo To run the application:
echo   cd backend
echo   java -jar target\task-management-system-1.0.0.jar
echo.
echo Or run: run-backend.bat
echo.
pause