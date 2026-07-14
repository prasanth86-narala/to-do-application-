const input = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function render(filter="all"){

    list.innerHTML="";

    let filtered=tasks;

    if(filter==="completed"){
        filtered=tasks.filter(t=>t.completed);
    }

    if(filter==="pending"){
        filtered=tasks.filter(t=>!t.completed);
    }

    filtered.forEach((task,index)=>{

        const li=document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`

        <div class="task-info">

            <span>${task.text}</span>

            <small class="${task.priority.toLowerCase()}">
                ${task.priority} Priority
            </small>

        </div>

        <div class="actions">

            <button onclick="toggleTask(${index})">✔</button>

            <button onclick="editTask(${index})">✏</button>

            <button onclick="deleteTask(${index})">🗑</button>

        </div>

        `;

        list.appendChild(li);

    });

}

function addTask(){

    const text=input.value.trim();

    if(text===""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        text:text,
        priority:priority.value,
        completed:false
    });

    input.value="";

    saveTasks();

    render();

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    render();

}

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    render();

}

function editTask(index){

    const updated=prompt("Edit task",tasks[index].text);

    if(updated!==null && updated.trim()!==""){

        tasks[index].text=updated;

        saveTasks();

        render();

    }

}

function filterTasks(type){

    render(type);

}

addBtn.addEventListener("click",addTask);

input.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        addTask();

    }

});

render();