const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// لود تسک‌ها از localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// رندر تسک‌ها
function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = `flex justify-between items-center p-2 bg-white rounded-lg shadow ${task.completed ? 'bg-green-100' : ''}`;
    li.innerHTML = `
      <span class="${task.completed ? 'line-through text-gray-500' : ''}">${task.text}</span>
      <div>
        <button onclick="toggleTask(${index})" class="text-green-500 hover:text-green-700 mx-1">${task.completed ? 'لغو تکمیل' : 'تکمیل'}</button>
        <button onclick="editTask(${index})" class="text-blue-500 hover:text-blue-700 mx-1">ویرایش</button>
        <button onclick="deleteTask(${index})" class="text-red-500 hover:text-red-700 mx-1">حذف</button>
      </div>
    `;
    taskList.appendChild(li);
  });
  saveTasks();
}

// اضافه کردن تسک
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText) {
    tasks.push({ text: taskText, completed: false });
    taskInput.value = '';
    renderTasks();
  }
}

// تغییر وضعیت تکمیل تسک
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// ویرایش تسک
function editTask(index) {
  const newText = prompt('تسک رو ویرایش کن:', tasks[index].text);
  if (newText !== null && newText.trim()) {
    tasks[index].text = newText.trim();
    renderTasks();
  }
}

// حذف تسک
function deleteTask(index) {
  if (confirm('مطمئنی می‌خوای این تسک رو حذف کنی؟')) {
    tasks.splice(index, 1);
    renderTasks();
  }
}

// ذخیره تسک‌ها در localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// اضافه کردن تسک با کلیک دکمه
addTaskBtn.addEventListener('click', addTask);

// اضافه کردن تسک با زدن Enter
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

// رندر اولیه
renderTasks();