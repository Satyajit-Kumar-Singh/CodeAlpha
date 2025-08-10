const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

const addTodo = () => {
    const inputText = inputBox.value.trim();
    if (inputText.length === 0) {
        alert("Please enter a task.");
        return;
    }

    if (addBtn.textContent === "Edit") {
        editTodo.parentElement.querySelector('p').textContent = inputText;
        addBtn.textContent = "Add";
        inputBox.value = "";
        editTodo = null;
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item btn";

    const p = document.createElement("p");
    p.textContent = inputText;
    p.style.cursor = "pointer";
    li.appendChild(p);

    const completeBtn = document.createElement("button");
    completeBtn.className = "btn completeBtn";
    completeBtn.textContent = "Complete";
    li.appendChild(completeBtn);

    const editBtn = document.createElement("button");
    editBtn.className = "btn editBtn";
    editBtn.textContent = "Edit";
    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn deleteBtn";
    deleteBtn.textContent = "Remove";
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
    inputBox.value = "";
};

const handleTodoActions = (e) => {
    const target = e.target;

    //  click task action 
    if (target.tagName === "P") {
        const li = target.parentElement;


        document.querySelectorAll(".list-group-item").forEach(item => {
            if (item !== li) {
                item.classList.remove("show-actions");
            }
        });

        // Toggle current one
        li.classList.toggle("show-actions");
    }

    // Complete
    else if (target.classList.contains('completeBtn')) {
        const li = target.parentElement;
        li.classList.toggle("completed");
    }

    // Edit
    else if (target.classList.contains('editBtn')) {
        const li = target.parentElement;
        inputBox.value = li.querySelector('p').textContent;
        addBtn.textContent = "Edit";
        editTodo = target;
    }

    //Remove
    else if (target.classList.contains('deleteBtn')) {
        const li = target.parentElement;
        todoList.removeChild(li);
    }
};

addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', handleTodoActions);