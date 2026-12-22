@echo off
REM Run Script for Task Management System Backend

echo ==========================================
echo Task Management System - Backend Starter
echo ==========================================

cd /d "%~dp0backend"

if not exist "target\task-management-system-1.0.0.jar" (
    echo Building the application...
    call mvn clean package -DskipTests
)

if exist "target\task-management-system-1.0.0.jar" (
    echo Starting the backend server...
    java -jar target/task-management-system-1.0.0.jar
) else (
    echo ERROR: Could not find the application JAR file
    echo Please run build.bat first
    pause
)