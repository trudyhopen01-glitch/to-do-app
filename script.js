const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

// ADD TASK
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  tasks.push({
    text: text,
    completed: false
  });

  taskInput.value = "";
  renderTasks();
}

// RENDER TASKS
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="task-text">${task.text}</span>
      <div class="actions">
        <button class="edit-btn">Update</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // completed style
    if (task.completed) {
      li.classList.add("completed");
    }

    const taskText = li.querySelector(".task-text");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    // TOGGLE COMPLETE
    taskText.addEventListener("click", function () {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
    });

    // DELETE
    deleteBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      tasks.splice(index, 1);
      renderTasks();
    });

    // UPDATE (inline edit)
    editBtn.addEventListener("click", function (e) {
      e.stopPropagation();

      const input = document.createElement("input");
      input.type = "text";
      input.value = task.text;
      input.className = "edit-input";

      li.replaceChild(input, taskText);
      input.focus();

      function saveEdit() {
        const newValue = input.value.trim();
        if (newValue !== "") {
          tasks[index].text = newValue;
        }
        renderTasks();
      }

      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          saveEdit();
        }
      });

      input.addEventListener("blur", saveEdit);
    });

    taskList.appendChild(li);
  });
}