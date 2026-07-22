import { addTask, tasks, setFilter } from "./task.js";
import { saveTasks, loadTasks } from "./storage.js";
import { renderTask } from "./ui.js";


const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("subBtn");
const taskList = document.getElementById("taskList");
const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");
const taskCounter = document.getElementById("taskCounter");

tasks.push(...loadTasks());

renderTask(taskList, taskCounter);

addButton.addEventListener("click", (event) => {
  addTask(event, taskInput, saveTasks, () => renderTask(taskList, taskCounter));
});

allBtn.addEventListener("click", () => {
  setFilter("all");
  renderTask(taskList, taskCounter);
});

completedBtn.addEventListener("click", () => {
  setFilter("completed");
  renderTask(taskList, taskCounter);
});

pendingBtn.addEventListener("click", () => {
  setFilter("pending");
  renderTask(taskList, taskCounter);
});