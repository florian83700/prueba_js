window.onload = function () {
    generateCalendar();
}

function generateCalendar(){
    const calendar = document.getElementById("calendar");
    const currentDate = new Date();
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDFayOfMonth = new Date(year, month+1 ,0);

    const firstDayOfWeek = firstDayOfMonth.getDay();
    const totalDays = lastDFayOfMonth.getDate();

    for(let i = 0; i < firstDayOfWeek; i++){
        let blankDay = document.createElement("div");
        calendar.appendChild(blankDay);
    }

    for (let day = 1; day <= totalDays; day++){
        let daySquare = document.createElement("div");
        daySquare.className = "calendar-day";
        daySquare.textContent = day;
        daySquare.id = `day-${day}`;
        calendar.appendChild(daySquare);
    }
}

function showAddTaskModal(){
    document.getElementById("add-task-modal").style.display="block";
}

function closeAddTaskModal(){
    document.getElementById("add-task-modal").style.display="none";
}

function deleteTask(taskElement) {
    if (confirm("Estas seguro de querer borrar esta tarea?")) {
        taskElement.parentNode.removeChild(taskElement);
    }
}

function editTask(taskElement) {
    const newTaskDes = prompt("Modifica tu tarea:", taskElement.textContent);
    if (newTaskDes !== null & newTaskDes.trim() !== ""){
        taskElement.textContent = newTaskDes;
    }
}

function addTask() {
    const taskDate = new Date(document.getElementById('task-date').value);
    const taskDesc = document.getElementById('task-desc').value.trim();

    if (taskDesc && !isNaN(taskDate.getDate())){
        const calendarDays = document.getElementById("calendar").children;
        console.log(calendarDays);
        for (let i = 1; i < calendarDays.length; i++){
            const day = calendarDays[i];
            if(parseInt(day.textContent) === taskDate.getDate()){
                const taskElement = document.createElement("div");
                taskElement.className = "task";
                taskElement.textContent = taskDesc;
                taskElement.addEventListener("contextmenu", function(event){
                    event.preventDefault();
                    deleteTask(taskElement);
                })
                taskElement.addEventListener('clic', function () {
                    editTask(taskElement);
                });

                day.appendChild(taskElement);
                break;
            }
        }
        closeAddTaskModal();
    }else{
        alert("Favor de entrar una fecha y una descripción de tarea valida");
    }
}