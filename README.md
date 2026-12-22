# Task Management System - Full Stack Java Application

[![Java 17](https://img.shields.io/badge/Java-17-%23ED8B00?logo=java)](https://java.org)
[![Spring Boot 3.x](https://img.shields.io/badge/Spring%20Boot-3.x-6DB33F?logo=spring)](https://spring.io/projects/spring-boot)
[![Maven](https://img.shields.io/badge/Maven-3.9%2B-C7A8FE?logo=apache-maven)](https://maven.apache.org)

A comprehensive task management application built with **Spring Boot 3.x (Java 17)** for the backend and a modern **HTML5/CSS3/JavaScript (ES6+)** frontend. This project demonstrates enterprise-grade full-stack development with CRUD operations, real-time updates, and persistent data storage.

## Table of Contents

- [Overview](#overview)
- [Technologies Used](#technologies-used)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Development Guide](#development-guide)
- [Database Configuration](#database-configuration)
- [Testing](#testing)
- [Building the Project](#building-the-project)

## Overview

This is a production-ready task management system that showcases best practices in Java/Spring Boot development. The application provides a complete solution for creating, tracking, and managing tasks with advanced features like priority management, overdue detection, and statistics tracking.

## Technologies Used

### Backend Technologies
| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 LTS | Primary programming language |
| Spring Boot | 3.2.x | Application framework |
| Spring Data JPA | 3.2.x | Database ORM |
| Spring Web | 3.2.x | REST API handling |
| Spring Validation | 3.2.x | Input validation |
| Lombok | 1.18.x | Boilerplate reduction |
| H2 Database | 2.2.x | In-memory database |
| Maven | 3.9+ | Build tool |

### Frontend Technologies
| Technology | Version | Purpose |
|------------|---------|---------|
| HTML5 | Latest | Markup |
| CSS3 | Latest | Styling |
| Bootstrap | 5.3 | Responsive design |
| JavaScript | ES6+ | Interactivity |
| Bootstrap Icons | 1.11 | Icons |

### Development Tools
- IntelliJ IDEA / Eclipse / VS Code
- Git (version control)
- Postman / Insomnia (API testing)
- Browser DevTools

## Features

### Core Features
- ✅ **Task Management**: Create, read, update, and delete tasks
- ✅ **Priority Levels**: Low, Medium, High, Critical prioritization
- ✅ **Status Tracking**: Pending, In Progress, Completed, Overdue states
- ✅ **Due Date Management**: Date-based task tracking with overdue detection
- ✅ **Search Functionality**: Full-text search within task titles and descriptions
- ✅ **Filter & Sort**: Filter by status/priority, sort by date
- ✅ **Real-time Statistics**: Dashboard with total, completed, pending, and overdue counts

### UI/UX Features
- ✅ **Responsive Design**: Mobile-first approach with Bootstrap
- ✅ **Dashboard**: Statistics cards with visual indicators
- ✅ **Search & Filters**: Intuitive filtering interface
- ✅ **Modal Forms**: Add and edit tasks in modals
- ✅ **Toast Notifications**: Success/error feedback
- ✅ **Loading States**: Visual feedback during API calls
- ✅ **Status Badges**: Color-coded status indicators
- ✅ **Priority Badges**: Distinct color coding for priorities

## Project Structure

```
task-management-system/
├── README.md                          # Project overview
├── build.bat                          # Windows build script
├── build.sh                           # Linux/Mac build script
├── run-backend.bat                    # Windows backend runner
├── docs/
│   ├── API_DOCUMENTATION.md           # Complete API reference
│   └── DEVELOPMENT_GUIDE.md           # Development instructions
└── backend/                           # Spring Boot backend
    ├── pom.xml                        # Maven configuration
    ├── src/
    │   ├── main/
    │   │   ├── java/com/taskmanager/
    │   │   │   ├── TaskManagerApplication.java  # Main entry point
    │   │   │   ├── config/
    │   │   │   │   └── WebConfig.java           # CORS configuration
    │   │   │   ├── controller/
    │   │   │   │   └── TaskController.java      # REST endpoints
    │   │   │   ├── model/
    │   │   │   │   └── Task.java                # Entity model
    │   │   │   ├── repository/
    │   │   │   │   └── TaskRepository.java    # Data access layer
    │   │   │   └── service/
    │   │   │       └── TaskService.java       # Business logic
    │   │   └── resources/
    │   │       ├── application.properties     # H2 config
    │   │       ├── application.yml            # Alternative YAML config
    │   │       ├── schema.sql                 # Database schema
    │   │       └── data.sql                   # Sample data
    │   └── test/                           # Test directory (for future)
    └── target/                            # Build output
└── frontend/                            # Client-side application
    ├── index.html                       # Main HTML page
    ├── css/
    │   └── styles.css                   # Styling (Bootstrap + custom)
    ├── js/
    │   └── app.js                       # Frontend JavaScript
    └── assets/                          # Static assets (images, etc.)
```

## Getting Started

### Prerequisites

1. **Java 17 JDK** - Download from [Oracle](https://www.oracle.com/java/technologies/downloads/#java17) or use [OpenJDK](https://openjdk.org/)
2. **Maven 3.9+** - Download from [Apache Maven](https://maven.apache.org/download.cgi)
3. **Git** (optional) - For version control

Verify installations:
```bash
java -version
# Expected: openjdk version "17.x.x"

mvn -version
# Expected: Apache Maven 3.9.x
```

### Quick Start (Windows)

1. **Build the project:**
   - Double-click `build.bat` or run in terminal:
   ```cmd
   cd E:\project\task-management-system
   build.bat
   ```

2. **Run the backend:**
   - Double-click `run-backend.bat` or run:
   ```cmd
   cd E:\project\task-management-system\backend
   java -jar target\task-management-system-1.0.0.jar
   ```

3. **Open the frontend:**
   - Open `E:\project\task-management-system\frontend\index.html` in your browser
   - Or use a local server for best experience:
   ```bash
   cd E:\project\task-management-system\frontend
   npx serve .
   ```

4. **Access the application:**
   - Frontend: http://localhost:3000 (or open the HTML file directly)
   - Backend API: http://localhost:8080/api
   - H2 Console: http://localhost:8080/h2-console (use sa/login)

### Quick Start (Linux/Mac)

```bash
cd /path/to/task-management-system

# Build the project
chmod +x build.sh
./build.sh

# Run the backend
cd backend
java -jar target/task-management-system-1.0.0.jar

# In another terminal, start frontend server
cd ../frontend
npx serve .
```

## API Documentation

The backend provides a complete RESTful API for task management. See [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) for detailed documentation.

### Quick API Examples

**Get all tasks:**
```bash
curl http://localhost:8080/api/tasks
```

**Create a new task:**
```bash
curl -X POST http://localhost:8080/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Complete project","dueDate":"2026-12-25","priority":"HIGH"}'
```

**Get task statistics:**
```bash
curl http://localhost:8080/api/tasks/statistics
```

## Development Guide

### Project Architecture

The application follows a **clean architecture** pattern:

1. **Model (Task.java)**: Entity class mapped to database
2. **Repository (TaskRepository.java)**: Data access layer using JPA
3. **Service (TaskService.java)**: Business logic layer
4. **Controller (TaskController.java)**: REST API endpoints

### Key Design Decisions

- **DTOs not used** (for simplicity - suitable for this scale)
- **Lombok** for reducing boilerplate code
- **H2 in-memory** for development/testing
- **CORS enabled** for frontend communication
- **Validation** on all inputs
- **Exception handling** with proper HTTP status codes

### Extending the Application

To add new features:

1. Add new fields to `Task.java` entity
2. Update `Task.java` validation
3. Add repository methods if needed
4. Add service layer logic
5. Add controller endpoints
6. Update frontend UI

## Database Configuration

### Default Configuration (H2)
The application uses an in-memory H2 database by default:
- **URL**: `jdbc:h2:mem:taskdb`
- **Username**: `sa`
- **Password**: (empty)
- **Console**: http://localhost:8080/h2-console

### Production Database (MySQL Example)
Update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/taskdb
spring.datasource.username=mysqluser
spring.datasource.password=mysqlpass
spring.jpa.hibernate.ddl-auto=update
```

### Production Database (PostgreSQL Example)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/taskdb
spring.datasource.username=postgres
spring.datasource.password=postgres
spring.jpa.hibernate.ddl-auto=update
```

## Testing

The application includes comprehensive API testing. To test manually:

1. Run the backend: `mvn spring-boot:run`
2. Open API docs in browser: http://localhost:8080/
3. Use the frontend to test CRUD operations

### Running with Tests
```bash
# Build and run tests
mvn verify

# Run specific tests
mvn test -Dtest=TaskControllerTest
```

## Building the Project

### Using Maven
```bash
# Clean and compile
mvn clean compile

# Package as JAR
mvn package

# Run the JAR
java -jar target/task-management-system-1.0.0.jar
```

### Using Build Scripts
- **Windows**: `build.bat` then `run-backend.bat`
- **Linux/Mac**: `./build.sh` then `java -jar backend/target/task-management-system-1.0.0.jar`

### Build Output
After successful build:
- **Executable**: `backend/target/task-management-system-1.0.0.jar`
- **Logs**: Console output during runtime
- **H2 Console**: Available at http://localhost:8080/h2-console

## Future Enhancements

Planned features for future versions:

- [ ] User authentication (JWT tokens)
- [ ] Role-based access control
- [ ] WebSocket real-time task updates
- [ ] File attachments to tasks
- [ ] Email/SMS notifications
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline setup
- [ ] Database migrations (Flyway/Liquibase)
- [ ] Task categories/tags
- [ ] Task templates
- [ ] Export to CSV/PDF
- [ ] Dark mode theme

## Troubleshooting

### Port in Use (8080/3000)
- Change port in `application.properties`
- Kill process using the port: `lsof -i :8080` or `netstat -ano | findstr :8080`

### Maven Dependencies Not Found
```bash
mvn clean install -U
```

### H2 Console Not Working
- Check if port 8080 is running
- Visit http://localhost:8080/h2-console
- Use JDBC URL: `jdbc:h2:mem:taskdb`

## License

This project is open source and available for educational purposes under the MIT License.

## Author

Built as a demonstration of full-stack Java development skills. Feel free to use, modify, and learn from this project!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## Quick Links

- [API Documentation](docs/API_DOCUMENTATION.md)
- [Running the Application](#getting-started)
- [Project Structure](#project-structure)