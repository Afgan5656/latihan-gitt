

// References to DOM elements
const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Function to add a new task
function addTask() {
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    const listItem = document.createElement('li');
    listItem.className = 'todo-item';

    // Task text
    const task = document.createElement('span');
    task.className = 'task';
    task.textContent = taskText;
    listItem.appendChild(task);

    // Complete button
    listItem.addEventListener('click', () => {
        listItem.classList.toggle('completed');
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        todoList.removeChild(listItem);
    });
    listItem.appendChild(deleteBtn);

    todoList.appendChild(listItem);
    todoInput.value = '';
}

// Add event listener for the add button
addButton.addEventListener('click', addTask);

// Add event listener for Enter key
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

