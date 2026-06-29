const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const countSpan = document.getElementById('count');
const btnAll = document.getElementById('filter-all');
const btnActive = document.getElementById('filter-active');
const btnCompleted = document.getElementById('filter-completed');
const btnClear = document.getElementById('clear-completed');

function updateCounter() {
    const allTasks = document.querySelectorAll('#todo-list li');
    const activeTasks = Array.from(allTasks).filter(li => !li.classList.contains('completed'));
    countSpan.innerText = activeTasks.length;
}

addBtn.addEventListener('click', () => {
    if (input.value.trim() === "") return; // منع إضافة مهام فارغة

    const li = document.createElement('li');
    li.innerText = input.value;

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
        updateCounter();
    });

    todoList.appendChild(li);
    input.value = "";
    updateCounter();
});


btnAll.addEventListener('click', () => {
    Array.from(todoList.children).forEach(li => li.style.display = 'block');
});

btnActive.addEventListener('click', () => {
    Array.from(todoList.children).forEach(li => {
        li.style.display = !li.classList.contains('completed') ? 'block' : 'none';
    });
});

btnCompleted.addEventListener('click', () => {
    Array.from(todoList.children).forEach(li => {
        li.style.display = li.classList.contains('completed') ? 'block' : 'none';
    });
});

btnClear.addEventListener('click', () => {
    const completedTasks = document.querySelectorAll('.completed');
    completedTasks.forEach(task => task.remove());
    updateCounter(); //    
});