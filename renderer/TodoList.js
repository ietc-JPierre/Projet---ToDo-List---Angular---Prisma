const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

// ➕ ajouter
async function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;

    await window.api.addTodo(text);

    taskInput.value = '';
    renderTasks();
}

// 🔄 afficher toutes les tâches
async function renderTasks() {
    const tasks = await window.api.getTodos();

    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        const left = document.createElement('div');
        left.classList.add('task-left');

        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        const span = document.createElement('span');
        span.textContent = task;


        checkbox.addEventListener('change', () => {
            span.classList.toggle('completed');
        });

        const del = document.createElement('span');
        del.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
        del.classList.add('delete');

        del.addEventListener('click', async () => {
            const confirmDelete = confirm('voulez vous vraiment effacer cette tâche?');
            if (confirmDelete) {
                await window.api.deleteTodo(index);
                renderTasks();
            }
        });
        left.appendChild(checkbox);
        left.appendChild(span);

        li.appendChild(left);
        li.appendChild(del);
        
        taskList.appendChild(li);
    });
}

// events
addButton.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// initial
renderTasks();