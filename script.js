"use strict";

/* =====================================================
   To-Do List App
   - CRUD operations on an array of task objects
   - DOM manipulation to render the list dynamically
   - Event handling (submit, click, dblclick, keydown)
   - Persistence with window.localStorage
   ===================================================== */

const STORAGE_KEY = "todoApp.tasks";

/* ---------- State ---------- */
// Each task is a structured object: { id, title, completed, createdAt }
let tasks = loadTasks();
let currentFilter = "all"; // "all" | "active" | "completed"
let editingId = null;      // id of the task currently being edited

/* ---------- DOM references ---------- */
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const formError = document.getElementById("formError");
const list = document.getElementById("taskList");
const filters = document.getElementById("filters");
const clearBtn = document.getElementById("clearCompleted");
const summary = document.getElementById("summary");
const progressBar = document.getElementById("progressBar");

/* =====================================================
   Persistence (window.localStorage)
   ===================================================== */
function saveTasks() {
  try {
    // Objects must be converted to a string before storing
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks:", error);
  }
}

function loadTasks() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    // Keep only well-formed items in case the stored data was altered
    return Array.isArray(parsed)
      ? parsed.filter((t) => t && typeof t.id === "string" && typeof t.title === "string")
      : [];
  } catch (error) {
    console.error("Could not load tasks:", error);
    return [];
  }
}

/* =====================================================
   CRUD operations
   ===================================================== */

// CREATE
function addTask(title) {
  const task = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title: title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.unshift(task); // newest first
  saveTasks();
  render();
}

// UPDATE: change the title
function updateTask(id, newTitle) {
  const task = tasks.find((t) => t.id === id);
  if (task && newTitle) {
    task.title = newTitle;
    saveTasks();
  }
  editingId = null;
  render();
}

// UPDATE: mark complete / incomplete
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    render();
  }
}

// DELETE
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.completed);
  saveTasks();
  render();
}

/* =====================================================
   Rendering (DOM manipulation)
   ===================================================== */

// READ: build the list from the current state
function render() {
  const visible = tasks.filter((t) => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  list.innerHTML = "";

  if (visible.length === 0) {
    list.appendChild(createEmptyState());
  } else {
    visible.forEach((task) => list.appendChild(createTaskElement(task)));
  }

  updateSummary();
  updateFilterButtons();
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task" + (task.completed ? " completed" : "");
  li.dataset.id = task.id;

  // Custom checkbox
  const label = document.createElement("label");
  label.className = "check-wrap";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "check";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", "Mark task as completed");
  const box = document.createElement("span");
  box.className = "box";
  label.append(checkbox, box);

  const body = document.createElement("div");
  body.className = "task-body";
  const actions = document.createElement("div");
  actions.className = "task-actions";

  if (task.id === editingId) {
    // Edit mode: show an input in place of the title
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = task.title;
    editInput.maxLength = 200;
    editInput.setAttribute("aria-label", "Edit task");
    editInput.dataset.role = "edit";
    body.appendChild(editInput);

    actions.append(createButton("Save", "save"), createButton("Cancel", "cancel"));
    setTimeout(() => { editInput.focus(); editInput.select(); }, 0);
  } else {
    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title; // textContent keeps user input safe
    title.title = "Double-click to edit";

    const meta = document.createElement("span");
    meta.className = "task-meta";
    meta.textContent = "Added " + formatDate(task.createdAt);

    body.append(title, meta);
    actions.append(createButton("Edit", "edit"), createButton("Delete", "delete"));
  }

  li.append(label, body, actions);
  return li;
}

function createButton(text, action) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "icon-btn " + action;
  btn.dataset.action = action;
  btn.textContent = text;
  return btn;
}

function createEmptyState() {
  const li = document.createElement("li");
  li.className = "empty";
  const strong = document.createElement("strong");
  const text = document.createElement("span");

  if (tasks.length === 0) {
    strong.textContent = "No tasks yet";
    text.textContent = "Add your first task above to get started.";
  } else {
    strong.textContent = "Nothing here";
    text.textContent = "No tasks match this filter.";
  }
  li.append(strong, text);
  return li;
}

function updateSummary() {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const remaining = total - done;

  summary.textContent = total === 0
    ? "Nothing planned yet"
    : remaining + (remaining === 1 ? " task left" : " tasks left") + " · " + done + " of " + total + " done";

  progressBar.style.width = total === 0 ? "0%" : Math.round((done / total) * 100) + "%";
  clearBtn.hidden = done === 0;
}

function updateFilterButtons() {
  filters.querySelectorAll(".chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.filter === currentFilter));
  });
}

function formatDate(iso) {
  const date = new Date(iso);
  if (isNaN(date)) return "recently";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

/* =====================================================
   Event handling
   ===================================================== */

// Add a task (form submit)
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();

  if (!title) {
    formError.textContent = "Type a task before adding it.";
    input.focus();
    return;
  }
  formError.textContent = "";
  addTask(title);
  input.value = "";
  input.focus();
});

input.addEventListener("input", () => { formError.textContent = ""; });

// Event delegation: one click listener handles every task's controls
list.addEventListener("click", (event) => {
  const li = event.target.closest(".task");
  if (!li) return;
  const id = li.dataset.id;

  if (event.target.classList.contains("check")) {
    toggleTask(id);
    return;
  }

  switch (event.target.dataset.action) {
    case "delete":
      deleteTask(id);
      break;
    case "edit":
      editingId = id;
      render();
      break;
    case "cancel":
      editingId = null;
      render();
      break;
    case "save":
      commitEdit(li);
      break;
  }
});

// Double-click a title to start editing
list.addEventListener("dblclick", (event) => {
  if (event.target.classList.contains("task-title")) {
    editingId = event.target.closest(".task").dataset.id;
    render();
  }
});

// Keyboard: Enter saves an edit, Escape cancels it
list.addEventListener("keydown", (event) => {
  if (event.target.dataset.role !== "edit") return;
  if (event.key === "Enter") commitEdit(event.target.closest(".task"));
  if (event.key === "Escape") { editingId = null; render(); }
});

function commitEdit(li) {
  const value = li.querySelector("[data-role='edit']").value.trim();
  if (value) {
    updateTask(li.dataset.id, value);
  } else {
    // An empty title is not allowed, so keep the old one
    editingId = null;
    render();
  }
}

// Filter buttons
filters.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-filter]");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  render();
});

clearBtn.addEventListener("click", clearCompleted);

/* ---------- Initial render ---------- */
render();
