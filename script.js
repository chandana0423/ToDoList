const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

function addTodo() {

    const task = todoInput.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    const todoItem = document.createElement("div");
    todoItem.classList.add("todo-item");

    todoItem.innerHTML = `
        <span class="todo-text">📌 ${task}</span>

        <div class="btn-group">
            <button class="status-btn">Pending</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    const statusBtn = todoItem.querySelector(".status-btn");
    const deleteBtn = todoItem.querySelector(".delete-btn");
    const todoText = todoItem.querySelector(".todo-text");

    statusBtn.addEventListener("click", () => {

        if(statusBtn.innerText === "Pending"){
            statusBtn.innerText = "Completed";
            statusBtn.classList.add("completed");
            todoText.style.textDecoration = "line-through";
        }
        else{
            statusBtn.innerText = "Pending";
            statusBtn.classList.remove("completed");
            todoText.style.textDecoration = "none";
        }

    });

    deleteBtn.addEventListener("click", () => {
        todoItem.remove();
    });

    todoList.appendChild(todoItem);

    todoInput.value = "";
    todoInput.focus();
}

todoInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTodo();
    }
});