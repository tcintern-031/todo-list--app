import { tasks, currentFilter, deleteTask } from "./task.js";
import { saveTasks } from "./storage.js";

export const updateCounter = (taskCounter) => {
  const completed = tasks.filter((task) => task.completed).length;

  const pending = tasks.length - completed;

  taskCounter.textContent = `Completed: ${completed} | Pending: ${pending}`;
};

export const renderTask = (taskList, taskCounter) => {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter(({ completed }) => completed);
  }

  if (currentFilter === "pending") {
    filteredTasks = tasks.filter(({ completed }) => !completed);
  }

  filteredTasks.forEach((task) => {
    const { id, text, completed } = task;

    const li = document.createElement("li");

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = completed;

    checkBox.addEventListener("change", () => {
      task.completed = checkBox.checked;

      saveTasks(tasks);

      renderTask(taskList, taskCounter);
    });

    li.appendChild(checkBox);

    const span = document.createElement("span");
    span.textContent = text;
    span.style.textDecoration = completed ? "line-through" : "none";

    li.appendChild(span);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit Task", text);

      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();

        saveTasks(tasks);

        renderTask(taskList, taskCounter);
      }
    });

    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      deleteTask(id, saveTasks, () => renderTask(taskList, taskCounter));
    });

    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  updateCounter(taskCounter);
};