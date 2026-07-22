export const tasks = [];

export let currentFilter = "all";

export const setFilter = (filter) => {
  currentFilter = filter;
};

export const addTask = (event, taskInput, saveTasks, renderTask) => {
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

  saveTasks(tasks);

  renderTask();

  taskInput.value = "";
};

export const deleteTask = (id, saveTasks, renderTask) => {
  const index = tasks.findIndex((task) => task.id === id);

  if (index !== -1) {
    tasks.splice(index, 1);

    saveTasks(tasks);

    renderTask();
  }
};