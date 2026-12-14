const form = document.getElementById("form");
const input = document.getElementById("input");
const notice = document.getElementById("notice");
const taskList = document.getElementById("tasks-list");
const template = document.getElementById("template").content;
const fragment = document.createDocumentFragment();

let tasks = {
  //   123456778: {
  //     id: 123456778,
  //     text: "Tarea #1",
  //     state: true,
  //   },
  //   123456779: {
  //     id: 123456779,
  //     text: "Tarea #2",
  //     state: false,
  //   },
};

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }

  printTasks();
});

taskList.addEventListener("click", (event) => {
  btnAction(event);
});

input.addEventListener("input", () => {
  notice.classList.add("d-none");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  setTasks(event);
});

const setTasks = (e) => {
  if (input.value.trim() === "") {
    notice.classList.remove("d-none");
    input.focus();
    return;
  }

  notice.classList.add("d-none");

  const task = {
    id: Date.now(),
    text: input.value.trim(),
    state: false,
  };

  tasks[task.id] = task;

  form.reset();

  input.focus();

  printTasks();
};

const printTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));

  if (Object.values(tasks).length === 0) {
    taskList.innerHTML = `
            <div class="alert"><span>No hay tareas pendientes</span></div>
        `;
    return;
  }

  taskList.innerHTML = "";

  Object.values(tasks).forEach((task) => {
    const clone = template.cloneNode(true);

    clone.querySelector("p").textContent = task.text;
    clone.querySelector(".task_undo-icon").dataset.id = task.id;
    clone.querySelector(".task_check-icon").dataset.id = task.id;
    clone.querySelector(".task_trash-icon").dataset.id = task.id;

    if (task.state) {
      clone.querySelector(".task_main").classList.replace("yellow", "green");
      clone
        .querySelector(".task_check-icon")
        .classList.replace("d-block", "d-none");
      clone
        .querySelector(".task_undo-icon")
        .classList.replace("d-none", "d-block");
      clone.querySelector("p").classList.add("line-through");
    } else {
      clone.querySelector(".task_main").classList.replace("green", "yellow");
      clone
        .querySelector(".task_check-icon")
        .classList.replace("d-none", "d-block");
      clone
        .querySelector(".task_undo-icon")
        .classList.replace("d-block", "d-none");
    }
    fragment.appendChild(clone);
  });
  taskList.appendChild(fragment);
};

const btnAction = (e) => {
  // closest() detecta el botón aunque el clic caiga sobre el icono SVG
  const button = e.target.closest(".task_action-btn");
  if (!button) return;

  const id = button.dataset.id;

  if (button.classList.contains("task_check-icon")) {
    tasks[id].state = true;
  }
  if (button.classList.contains("task_undo-icon")) {
    tasks[id].state = false;
  }
  if (button.classList.contains("task_trash-icon")) {
    delete tasks[id];
  }

  printTasks();
  e.stopPropagation();
};