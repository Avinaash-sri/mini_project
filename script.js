let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        let span = document.createElement("span");
        span.innerText = task.text;

        span.onclick = function(){
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        let actions = document.createElement("div");
        actions.className = "actions";

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "edit";

        editBtn.onclick = function(){

            let newTask = prompt("Edit Task", task.text);

            if(newTask !== null && newTask.trim() !== ""){
                tasks[index].text = newTask;
                saveTasks();
                displayTasks();
            }

        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = function(){
            tasks.splice(index,1);
            saveTasks();
            displayTasks();
        };

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        list.appendChild(li);

    });

}