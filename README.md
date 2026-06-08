# Personal Task Manager

I chose Exercise 1, the Personal Task Manager. The app is a simple full-stack task manager for one user. A user can add daily tasks, edit task details, mark tasks as completed, filter the list, search tasks, delete tasks, and keep the data saved in a JSON file on the backend.

## Live Demo Links

- Frontend: https://personal-task-manager-qhkmlf4nt-rishabh-jain-dev.vercel.app/
- Backend: https://personal-task-manager-u4f5.onrender.com

## Tech Stack

- React with Vite for the frontend. It keeps the app lightweight and fast during development.
- CSS modules/files for component styling and responsive layout.
- Axios for frontend API requests.
- React Icons for sidebar and action icons.
- Node.js with Express for the REST API.
- JSON file storage in `server/data/tasks.json`, so tasks remain saved after restarting the server.
- ESLint to catch frontend mistakes while developing.

## How to Run Locally

Install dependencies for both apps:

```powershell
cd client
npm install
cd ../server
npm install
```

Start the backend from the `server` folder:

```powershell
cd server
npm run dev
```

Start the frontend in a second terminal from the `client` folder:

```powershell
cd client
npm run dev
```

Open the frontend URL shown by Vite, usually:

```text
http://localhost:5173
```

The backend runs on:

```text
http://localhost:5000
```

If PowerShell blocks `npm` because of script execution policy, use `npm.cmd` instead:

```powershell
npm.cmd run dev
```

## How to Deploy

The easiest setup for this project is:

- Deploy the backend on Render.
- Deploy the frontend on Vercel.
- Connect them using a frontend environment variable.

### 1. Push the Project to GitHub

Create a GitHub repository and push this project to it. Make sure both `client` and `server` folders are included.

### 2. Deploy the Backend on Render

Create a new Web Service on Render and connect your GitHub repository.

Use these settings:

```text
Root Directory: server
Build Command: npm install
Start Command: npm start
```

After deployment, Render will give you a backend URL like:

```text
https://your-backend-name.onrender.com
```

Test the backend by opening:

```text
https://your-backend-name.onrender.com/api/tasks
```

### 3. Deploy the Frontend on Vercel

Create a new Vercel project and import the same GitHub repository.

Use these settings:

```text
Root Directory: client
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

Add this environment variable in Vercel:

```text
VITE_API_URL=https://your-backend-name.onrender.com/api
```

Then deploy the frontend. Vercel will give you a live frontend URL like:

```text
https://your-frontend-name.vercel.app
```

### 4. Update Live Demo Links

After both deployments are working, replace the placeholder links near the top of this README:

```text
Frontend: https://your-frontend-name.vercel.app
Backend: https://your-backend-name.onrender.com
```

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### GET `/tasks`

Returns all saved tasks. The backend sorts them by creation date with the newest task first.

Response:

```json
[
  {
    "id": "task-id",
    "title": "Finish README",
    "description": "Document setup steps and API routes",
    "dueDate": "2026-06-10",
    "completed": false,
    "createdAt": "2026-06-08T12:00:00.000Z"
  }
]
```

### POST `/tasks`

Creates a new task. The title is required.

Request body:

```json
{
  "title": "Finish README",
  "description": "Document setup steps and API routes",
  "dueDate": "2026-06-10"
}
```

Response: the created task object.

### PUT `/tasks/:id`

Updates an existing task's title, description, and due date.

Request body:

```json
{
  "title": "Updated README",
  "description": "Polish the documentation for GitHub",
  "dueDate": "2026-06-11"
}
```

Response: the updated task object.

### PATCH `/tasks/:id/toggle`

Toggles a task between active and completed.

Response: the updated task object.

### DELETE `/tasks/:id`

Deletes a task.

Response:

```json
{
  "message": "Task deleted successfully"
}
```

## Project Structure

```text
Personal Task Manager/
  client/
    src/
      components/       Reusable UI components
      services/         Axios API functions
      styles/           Global CSS
      App.jsx           Main task state, filters, search, and modals
      main.jsx          React app entry point
    package.json        Frontend scripts and dependencies
    vite.config.js      Vite configuration
  server/
    controllers/        Task request handlers
    data/
      tasks.json        JSON file used for task persistence
    routes/             Express route definitions
    utils/              File read/write helpers
    server.js           Express app setup
    package.json        Backend scripts and dependencies
  README.md             Project documentation
```

## What Works

- Add a task with a required title and optional description and due date.
- Show all tasks with the newest task first.
- Edit a task's title, description, and due date.
- Mark a task complete or active.
- Delete a task after a confirmation prompt.
- Filter tasks by All, Active, and Completed.
- Search tasks by title, description, or due date.
- Show active and completed task counts in the sidebar.
- Highlight overdue tasks that are not completed.
- Save tasks in `server/data/tasks.json`.

## Next Steps

- Add backend validation for invalid dates and very long task titles.
- Add automated tests for creating, updating, toggling, and deleting tasks.
- Move the API URL into an environment variable for easier deployment.
- Add deployment links after hosting the frontend and backend.

## Production Note

This project currently uses JSON file storage for demonstration purposes. In a production environment, a database such as MongoDB Atlas would be used to provide persistent, user-specific task storage.
