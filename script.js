
const input = document.querySelector("#taskInput");
const btn = document.querySelector("#btn");
const taskList = document.querySelector("#taskList");


const allBtn = document.querySelector("#allBtn");
const activeBtn = document.querySelector("#activeBtn");
const completedBtn = document.querySelector("#completedBtn");

const clearBtn = document.querySelector("#clearBtn");

btn.addEventListener("click",addTask);

function addTask(){
    const taskText=input.value.trim();

    if(taskText == ""){
        return;
    }

    createTask(taskText,false);
    input.value="";
    updateStats();
    saveTasks();

}

input.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
        addTask();
    }
})

function createTask(taskText,isCompleted){
    const li = document.createElement("li");
    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = isCompleted;
    const taskSpan = document.createElement("span");
    taskSpan.textContent=taskText;
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    const dltBtn = document.createElement("button");
    dltBtn.textContent= "🗑️";
    li.append(checkBox);
    li.append(taskSpan);
    li.append(editBtn);
    li.append(dltBtn);
    taskList.append(li);

    dltBtn.addEventListener("click",function(){
    dltBtn.parentElement.remove();
    updateStats();
    saveTasks();
    });

    editBtn.addEventListener("click",function(){
        const newTask = prompt("Edit your task",taskSpan.textContent);
        if(newTask === null){
            return;
        }
        const trimmedTask = newTask.trim();
        if(trimmedTask === ""){
            return;
        }
        taskSpan.textContent = trimmedTask;
        saveTasks();

    })

    checkBox.addEventListener("change",function(){
        taskSpan.classList.toggle("completed");
        updateStats();
        saveTasks();
    }
    );
}

function filterTasks(type){
    const tasks = document.querySelectorAll("#taskList li");
    tasks.forEach((task) => {
        const checkBox = task.querySelector("input");
        if(type === "all"){
            task.style.display = "flex";
        }
        else if(type === "active"){
            if(!checkBox.checked){
                task.style.display = "flex";
            }
            else{
                task.style.display = "none";
            }
        }
        else if(type === "completed"){
            if(checkBox.checked){
                task.style.display = "flex";
            }
            else{
                task.style.display = "none";
            }
        }
    })
}

clearBtn.addEventListener("click",clear);

function clear(){
    const tasks = document.querySelectorAll("#taskList li");
    tasks.forEach((task) =>{
        const checkBox = task.querySelector("input");
        if(checkBox.checked){
            task.remove();
        }
    });
    updateStats();
    saveTasks();
}

allBtn.addEventListener("click",function(){
    filterTasks("all");
});

activeBtn.addEventListener("click",function(){
    filterTasks("active");
});

completedBtn.addEventListener("click",function(){
    filterTasks("completed");
});


function updateStats(){
    const tasks = document.querySelectorAll("#taskList li");
    const total = document.getElementById("total");
    total.textContent = tasks.length;
    let complete = 0;
    tasks.forEach((task)=>{
        const checkBox = task.querySelector("input");
        if(checkBox.checked){
            complete++;
        }
    }
);
const completed = document.querySelector("#completed");
completed.textContent= complete;
let pendings = tasks.length - complete;
const pending = document.querySelector("#pending");
pending.textContent = pendings;

}

function saveTasks(){
    const tasks = document.querySelectorAll("#taskList li");
    const taskArray = [];
    tasks.forEach((task)=>{
        const taskSpan = task.querySelector("span");
        const taskText = taskSpan.textContent;
        const checkBox = task.querySelector("input");
        const taskObject = {
            text : taskText,
            completed : checkBox.checked
        };
        taskArray.push(taskObject);
    });
    localStorage.setItem("tasks",JSON.stringify(taskArray));
}

function loadTasks(){
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach((task) => {
        createTask(task.text, task.completed);
    });

    updateStats();
}

loadTasks(); 

// input.addEventListener("keypress", function(event){
//     if(event.key === "Enter"){
//         addTask();
//     }
// });

// function addTask() {
//     let task = document.getElementById("taskInput").value;

//     if(task == ""){
//         return;
//     }

//     document.getElementById("taskList").innerHTML +=
//         `<li>
//             ${task}
//             <button onclick="deleteTask(this)">
//                 Delete
//             </button>
//         </li>`;

//     document.getElementById("taskInput").value = "";
// }

// function deleteTask(button) {
//     button.parentElement.remove();
// }



// let count=0;
// let input = document.getElementById("hi");
// function change(){
//     count++;
//     input.innerText=count;
// }


// function result(){
//     let marks=document.getElementById("input").value;

//     if(marks >= 35){
//        document.getElementsByTagName("p")[0].innerText="Pass";
//     }
//     else{
//       document.getElementsByTagName("p")[0].innerText="Fail";
//     }

// }