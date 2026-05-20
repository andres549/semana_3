const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// sessionStorage
let currentFilter = sessionStorage.getItem("filter") || "all";

// AGREGAR TAREA
addBtn.addEventListener("click", () => {

  if(input.value === "") return;

  const task = {
    text: input.value,
    completed: false
  };

  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";

  showTasks();
});

// MOSTRAR TAREAS
function showTasks(){

  taskList.innerHTML = "";

  let filtered = tasks;

  if(currentFilter === "pending"){
    filtered = tasks.filter(task => !task.completed);
  }

  if(currentFilter === "completed"){
    filtered = tasks.filter(task => task.completed);
  }

  filtered.forEach((task, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? "completed" : ""}">
        ${task.text}
      </span>

      <div>
        <button onclick="completeTask(${index})">
          ✔
        </button>

        <button onclick="deleteTask(${index})">
          ❌
        </button>
      </div>
    `;

    taskList.appendChild(li);

  });

}

// COMPLETAR
function completeTask(index){

  tasks[index].completed = !tasks[index].completed;

  localStorage.setItem("tasks", JSON.stringify(tasks));

  showTasks();
}

// ELIMINAR
function deleteTask(index){

  tasks.splice(index, 1);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  showTasks();
}

// FILTROS
function filterTasks(filter){

  currentFilter = filter;

  sessionStorage.setItem("filter", filter);

  showTasks();
}

// INICIAR
showTasks();