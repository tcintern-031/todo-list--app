console.log("JavaScript Loaded");

const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("subBtn");
const taskList = document.getElementById("taskList");
const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");
const taskCounter = document.getElementById("taskCounter");

const tasks = [];
let currentFilter = "all";

addButton.addEventListener("click", addTask);
allBtn.addEventListener("click", () => {
  currentFilter = "all";
  renderTask();
});

completedBtn.addEventListener("click", () => {
  currentFilter = "completed";
  renderTask();
});

pendingBtn.addEventListener("click", () => {
  currentFilter = "pending";
  renderTask();
});

function addTask(event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  tasks.push(task);

  saveTasks();

  renderTask();

  taskInput.value = "";
}

function renderTask() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  }

  if (currentFilter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  }

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");

    // Checkbox
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = task.completed;

    checkBox.addEventListener("change", () => {
      task.completed = checkBox.checked;

      saveTasks();

      renderTask();
    });

    li.appendChild(checkBox);

    // Task Text
    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.style.textDecoration = "line-through";
    } else {
      span.style.textDecoration = "none";
    }

    li.appendChild(span);

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit Task", task.text);

      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();

        saveTasks();

        renderTask();
      }
    });

    li.appendChild(editBtn);

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      deleteTask(task.id);
    });

    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  updateCounter();
}

function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);

  if (index !== -1) {
    tasks.splice(index, 1);

    saveTasks();

    renderTask();
  }
}

function updateCounter() {
  const completed = tasks.filter((task) => task.completed).length;

  const pending = tasks.length - completed;

  taskCounter.textContent = `Completed: ${completed} | Pending: ${pending}`;
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const storedTasks = localStorage.getItem("tasks");

  if (storedTasks) {
    const parsedTasks = JSON.parse(storedTasks);

    tasks.push(...parsedTasks);
  }

  renderTask();
}

loadTasks();
