# To-Do List App

A simple and interactive To-Do List web application built using HTML, CSS, and Vanilla JavaScript. It allows users to manage their daily tasks by adding, editing, completing, deleting, and filtering tasks. Tasks are saved in the browser's localStorage, so they remain available even after refreshing or reopening the browser.

## Features

- **Add Tasks:** Add new tasks using the input field.
- **View Tasks:** Display all tasks dynamically.
- **Edit Tasks:** Edit tasks using the Edit button or by double-clicking a task.
- **Complete Tasks:** Mark tasks as completed or active using a checkbox.
- **Delete Tasks:** Remove individual tasks.
- **Filter Tasks:** Filter tasks by All, Active, and Completed.
- **Clear Completed:** Remove all completed tasks at once.
- **Progress Tracking:** Display remaining and completed task counts with a progress bar.
- **Local Storage:** Automatically save and retrieve tasks using browser localStorage.
- **Responsive Design:** Simple and responsive interface for different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- DOM Manipulation
- Event Handling
- CRUD Operations
- Browser localStorage

## Project Structure

```text
To-Do-List/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run the Project

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Open the project folder.

3. Open `index.html` in your web browser.

4. Start adding and managing your tasks!

No additional installation or dependencies are required.

## How to Use

1. Enter a task in the input field.
2. Click the **Add Task** button to add it to the list.
3. Use the checkbox to mark a task as completed.
4. Click **Edit** or double-click a task title to edit it.
5. Press **Enter** to save changes or **Escape** to cancel editing.
6. Click **Delete** to remove a task.
7. Use the All, Active, and Completed filters to organize your tasks.
8. Click **Clear Completed** to remove all completed tasks.

## Data Persistence

This application uses the browser's `window.localStorage` to store task data.

- Tasks are automatically saved when added, edited, completed, or deleted.
- Previously saved tasks are retrieved when the application is reopened.
- Task data is stored locally in the user's browser.

**Note:** Clearing browser site data or localStorage may remove saved tasks.

## Learning Objectives

This project helped me practice:

- HTML structure and CSS styling.
- JavaScript fundamentals.
- DOM manipulation and dynamic rendering.
- JavaScript arrays and objects.
- Event handling and event delegation.
- CRUD (Create, Read, Update, Delete) operations.
- Data storage and retrieval using localStorage.

---

If you find this project useful, feel free to explore the code and share your feedback.