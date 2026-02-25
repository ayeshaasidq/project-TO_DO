const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Load saved tasks when page loads
window.onload = loadTasks;

// Add task
addBtn.addEventListener('click', addTask);

// Enter key support
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') return;
    
    createTask(taskText, false);
    
    saveTasks();
    
    taskInput.value = '';
}

// Create task item
function createTask(text, completed) {
    
    const li = document.createElement('li');
    li.textContent = text;
    
    if (completed) {
        li.classList.add('completed');
    }
    
    // Toggle complete
    li.addEventListener('click', () => {
        li.classList.toggle('completed');
        saveTasks();
    });
    
    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete-btn';
    
    delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });
    
    li.appendChild(delBtn);
    taskList.appendChild(li);
}

// Save tasks to local storage
function saveTasks() {
    
    const tasks = [];
    
    document.querySelectorAll('#task-list li').forEach(li => {
        
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains('completed')
        });
        
    });
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from local storage
function loadTasks() {
    
    const saved = localStorage.getItem('tasks');
    
    if (!saved) return;
    
    const tasks = JSON.parse(saved);
    
    tasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}