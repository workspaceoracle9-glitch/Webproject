let Task = [];

function showTask() {
    let New_Task = document.getElementById('new-task').value;
    if (New_Task ===""){
        alert('Please enter a new task')
        return
    }

    Task.push(New_Task)
    //checking if user put empty task
    document.getElementById('new-task').value;

    let list = ''
    for(let i = 0; i<Task.length; i++) {
        list += `<li onclick="alert('task done')">${Task[i]} </li>`
        document.getElementById('demo').innerHTML = list
}
}
