#!/bin/bash
# Build script for Task Management System

echo "=========================================="
echo "Task Management System - Build Script"
echo "=========================================="

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_color() {
    echo -e "${1}${2}${NC}"
}

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    print_color $RED "Maven is not installed. Please install Maven first."
    exit 1
fi

print_color $GREEN "Maven found: $(mvn -version | head -3 | tail -1)"

# Change to backend directory
cd backend || exit 1

# Clean and build
print_color $YELLOW "Cleaning previous build..."
mvn clean

print_color $YELLOW "Building project..."
mvn compile

if [ $? -eq 0 ]; then
    print_color $GREEN "Compilation successful!"
else
    print_color $RED "Compilation failed!"
    exit 1
fi

# Package the application
print_color $YELLOW "Packaging application..."
mvn package -DskipTests

if [ $? -eq 0 ]; then
    print_color $GREEN "Packaging successful!"
    print_color $GREEN "Application JAR: target/task-management-system-1.0.0.jar"
else
    print_color $RED "Packaging failed!"
    exit 1
fi

print_color $GREEN "=========================================="
print_color $GREEN "Build completed successfully!"
print_color $GREEN "=========================================="
print_color $YELLOW ""
print_color $YELLOW "To run the application:"
print_color $YELLOW "cd backend && java -jar target/task-management-system-1.0.0.jar"
print_color $YELLOW ""
print_color $YELLOW "To access the H2 console:"
print_color $YELLOW "http://localhost:8080/h2-console"
print_color $YELLOW "JDBC URL: jdbc:h2:mem:taskdb"
print_color $YELLOW "Username: sa"
print_color $YELLOW "Password: (leave empty)"