let todoList = JSON.parse(localStorage.getItem("todos")) || [];

displayItems();

function addTodo() {
  let inputElement = document.querySelector("#todo-input");
  let dateElement = document.querySelector("#todo-date");

  let todoItem = inputElement.value.trim();
  let todoDate = dateElement.value;

  if (todoItem === "") {
    alert("⚠️ Please enter a todo!");
    return;
  }

  todoList.push({
    item: todoItem,
    dueDate: todoDate,
    completed: false,
  });

  inputElement.value = "";
  dateElement.value = "";

  saveTodos();
  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector(".todo-container");
  containerElement.innerHTML = "";

  todoList.forEach((todo, index) => {
    let todoDiv = document.createElement("div");
    todoDiv.className = "todo-item";
    if (todo.completed) {
      todoDiv.classList.add("completed");
    }

    todoDiv.innerHTML = `
            <span>📌 ${todo.item}</span>
            <span>📅 ${todo.dueDate || "No date"}</span>
            <button class="btn-done" onclick="toggleDone(${index})">
                ${todo.completed ? "↩ Undo" : "✔ Done"}
            </button>
            <button class="btn-delete" onclick="deleteTodo(${index})">
                🗑 Delete
            </button>
        `;

    containerElement.appendChild(todoDiv);
  });
}

function toggleDone(index) {
  todoList[index].completed = !todoList[index].completed;
  saveTodos();
  displayItems();
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  saveTodos();
  displayItems();
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todoList));
}
