// Todo App JavaScript
class TodoApp {
  constructor() {
    this.todos = JSON.parse(localStorage.getItem('todos')) || [];
    this.currentFilter = 'all';
    this.initElements();
    this.bindEvents();
    this.render();
  }

  initElements() {
    this.todoInput = document.getElementById('todoInput');
    this.addBtn = document.getElementById('addBtn');
    this.todoList = document.getElementById('todoList');
    this.itemsLeft = document.getElementById('itemsLeft');
    this.clearCompletedBtn = document.getElementById('clearCompleted');
    this.filterBtns = document.querySelectorAll('.filter-btn');
  }

  bindEvents() {
    this.addBtn.addEventListener('click', () => this.addTodo());
    this.todoInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.addTodo();
    });
    
    this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
    
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.setFilter(e.target.dataset.filter);
      });
    });
  }

  addTodo() {
    const text = this.todoInput.value.trim();
    if (text) {
      const newTodo = {
        id: Date.now(),
        text,
        completed: false,
        createdAt: new Date()
      };
      
      this.todos.unshift(newTodo);
      this.saveToLocalStorage();
      this.render();
      this.todoInput.value = '';
      this.todoInput.focus();
    }
  }

  deleteTodo(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.saveToLocalStorage();
    this.render();
  }

  toggleTodo(id) {
    this.todos = this.todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.saveToLocalStorage();
    this.render();
  }

  clearCompleted() {
    this.todos = this.todos.filter(todo => !todo.completed);
    this.saveToLocalStorage();
    this.render();
  }

  setFilter(filter) {
    this.currentFilter = filter;
    
    // Update active filter button
    this.filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    
    this.render();
  }

  getFilteredTodos() {
    switch (this.currentFilter) {
      case 'active':
        return this.todos.filter(todo => !todo.completed);
      case 'completed':
        return this.todos.filter(todo => todo.completed);
      default:
        return this.todos;
    }
  }

  saveToLocalStorage() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  render() {
    const filteredTodos = this.getFilteredTodos();
    
    // Render todos
    this.todoList.innerHTML = '';
    
    if (filteredTodos.length === 0) {
      const emptyState = document.createElement('li');
      emptyState.className = 'empty-state';
      emptyState.textContent = this.todos.length === 0 
        ? 'No todos yet. Add one above!' 
        : this.currentFilter === 'all' 
          ? 'No todos. Add one above!' 
          : this.currentFilter === 'active' 
            ? 'No active todos. Great job!' 
            : 'No completed todos yet.';
      emptyState.style.textAlign = 'center';
      emptyState.style.padding = '30px';
      emptyState.style.color = '#777';
      emptyState.style.fontStyle = 'italic';
      this.todoList.appendChild(emptyState);
    } else {
      filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        
        li.innerHTML = `
          <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
          <span class="todo-text ${todo.completed ? 'completed' : ''}">${todo.text}</span>
          <button class="delete-btn">×</button>
        `;
        
        const checkbox = li.querySelector('.todo-checkbox');
        const deleteBtn = li.querySelector('.delete-btn');
        
        checkbox.addEventListener('change', () => this.toggleTodo(todo.id));
        deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));
        
        this.todoList.appendChild(li);
      });
    }
    
    // Update stats
    const activeCount = this.todos.filter(todo => !todo.completed).length;
    this.itemsLeft.textContent = `${activeCount} ${activeCount === 1 ? 'item' : 'items'} left`;
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new TodoApp();
});