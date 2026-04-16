let task = "";
let completedTaskCount = 0;

function showTask(){
    if (task === null || task === ''){
        console.log('Задача отсутствует')
    } else {
        console.log(task)
    }
}

function setTask(taskDescription){
    if (task && task !== ""){
        console.log("Не могу добавить задачу, завершите или удалите предыдущую");
    } else {
        task=taskDescription;
        console.log("Задача добавлена")
    }
}

function completeTask(){
    if (task === null || task === '') {
        console.log('Нет задачи');
        return;
    }
    task = null;
    completedTaskCount++
    return true;
}

function deleteTask() {
    if (task === null || task === "") {
        console.log("Нет задачи для удаления");
    } else { 
        task = null;
        console.log("Задача удалена");
        return true;
}
}