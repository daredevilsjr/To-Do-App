const addBtn = document.getElementById("input-btn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const toggleBtn = document.getElementById("toggleMode");

/* ---------- LOAD TASKS ---------- */
window.onload = () => {
   const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
   savedTasks.forEach(task => createTask(task));
};

/* ---------- ADD TASK ---------- */
addBtn.addEventListener("click", addTask);

function addTask() {
   const taskText = taskInput.value.trim();
   if (taskText === "") return alert("Please enter a task");

   createTask(taskText);
   saveTask(taskText);
   taskInput.value = "";
}

/* ---------- CREATE TASK ---------- */
function createTask(taskText) {
   const li = document.createElement("li");
   li.innerHTML = `${taskText} <span class="delete">X</span>`;

   li.querySelector(".delete").addEventListener("click", () => {
      li.remove();
      deleteTask(taskText);
   });

   taskList.appendChild(li);
}

/* ---------- LOCAL STORAGE ---------- */
function saveTask(task) {
   const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
   tasks.push(task);
   localStorage.setItem("tasks", JSON.stringify(tasks));
}

function deleteTask(task) {
   let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
   tasks = tasks.filter(t => t !== task);
   localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ---------- NIGHT MODE ---------- */
toggleBtn.addEventListener("click", () => {
   document.body.classList.toggle("dark");

   toggleBtn.innerText = document.body.classList.contains("dark")
   ? "☀️ Light Mode"
   : "🌙 Night Mode";
});
