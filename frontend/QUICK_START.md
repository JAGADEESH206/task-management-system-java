# Frontend Quick Start Guide

## Running the Frontend Locally

### Option 1: Open Directly (Simplest)
1. Navigate to `E:\project\task-management-system\frontend`
2. Double-click `index.html` to open in your default browser

### Option 2: Python HTTP Server
```bash
cd E:\project\task-management-system\frontend
python -m http.server 3000
```
Open http://localhost:3000 in your browser

### Option 3: Node.js http-server
```bash
cd E:\project\task-management-system\frontend
npx http-server -p 3000
```
Open http://localhost:3000 in your browser

### Option 4: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Open `index.html`
3. Click "Go Live" button in the bottom-right corner

## Important Notes

⚠️ **The backend must be running on port 8080 before opening the frontend**

The frontend makes API calls to `http://localhost:8080/api`. If you get connection errors, check that:
1. The backend is running
2. No firewall is blocking the connection
3. The correct ports are being used

## Features Available in the UI

1. **Dashboard Cards**: View total, completed, pending, and overdue tasks at a glance
2. **Add Task Button**: Opens modal to create new tasks
3. **Search**: Type to search tasks by title or description
4. **Filters**: Filter by status and priority
5. **Task Cards**: See all task details with status and priority badges
6. **Edit/Delete**: Buttons on each task card to modify or remove tasks

## Keyboard Shortcuts

- **Enter** in search box: Trigger search
- **Esc**: Close any open modals

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 14+
- Edge 80+

For best experience, use the latest browser version.