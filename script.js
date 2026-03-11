let tasks = []; 

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; 

    if (tasks.length === 0) {
        
        const emptyMessage = document.createElement('li');
        emptyMessage.textContent = 'No tasks available';
        taskList.appendChild(emptyMessage);
    } else {
        
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.textContent = task.text;
            if (task.completed) li.classList.add('completed'); 

            li.onclick = function() {
                task.completed = !task.completed; 
                renderTasks();
            };

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'X';
            deleteBtn.onclick = function() {
                tasks.splice(index, 1);
                renderTasks(); 
            };
            
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }
}

document.getElementById('addButton').addEventListener('click', function() {
    const taskInput = document.getElementById('taskInput').value;
    if (taskInput.trim()) {
        tasks.push({ text: taskInput, completed: false });
        renderTasks(); 
    }
    document.getElementById('taskInput').value = ''; // Clear input field
});

/*1. How does your application manage state?

In my application, I use an array called tasks to store all the tasks and their status. 
It updates whenever I add, complete, or delete a task.

2. Why is renderTasks() necessary after updating the array?

renderTasks() is important because it updates the screen so the changes in the tasks array will show in the UI.

3. What is event delegation and why is it efficient?

Event delegation means I only use one event listener on the parent element instead of putting one on every task. 
It is efficient because it saves memory and it still works even if new tasks are added.

4. What happens if you manipulate the DOM but not the state?

If I change the DOM but not the state, the data and the UI will not match. 
This can cause problems when using or updating the tasks.