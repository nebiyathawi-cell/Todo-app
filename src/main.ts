import "./style.css";
import type { Todo, FilterType, ThemeType } from "./types/todo";

import { getTodos, saveTodos } from "./utils/storage";

let todos: Todo[] = getTodos();

const todoList = document.querySelector<HTMLUListElement>("#todo-list");
const itemsLeft = document.querySelector<HTMLElement>("#items-left");
const todoForm = document.querySelector<HTMLFormElement>("#todo-form");
const todoInput = document.querySelector<HTMLInputElement>("#todo-input");
let currentFilter: FilterType = "all";
function renderTodos(): void {
  if (!todoList || !itemsLeft) return;
  todoList.innerHTML = "";
  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "active") {
      return !todo.completed;
    }

    if (currentFilter === "completed") {
      return todo.completed;
    }

    return true;
  });

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");

    li.className =
      "flex items-center gap-4 border-b border-gray-200 p-5 todo-item";

    li.innerHTML = `
      <button
  type="button"
  data-action="toggle"
  data-id="${todo.id}"
  aria-label="Mark ${escapeHTML(todo.text)} as ${todo.completed ? "active" : "completed"}"
  class="h-5 w-5 shrink-0 rounded-full border border-gray-700 flex items-center justify-center"
>
  ${todo.completed ? '<img src="/images/icon-check.svg" alt="" />' : ""}
</button>

      <span class="${
        todo.completed ? "text-gray-300 line-through" : "todo-text"
      }">
  ${escapeHTML(todo.text)}
</span>

      <button
  type="button"
  data-action="delete"
  data-id="${todo.id}"
  aria-label="Delete ${escapeHTML(todo.text)}"
  class="ml-auto text-gray-400 hover:text-red-500"
>
  <img src="/images/icon-cross.svg" alt="" />
</button>
    `;

    if (todo.completed) {
      const toggleButton = li.querySelector('[data-action="toggle"]');

      toggleButton?.classList.add(
        "bg-gradient-to-br",
        "from-blue-400",
        "to-purple-500",
      );
      
    }

    todoList.appendChild(li);
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;

  itemsLeft.textContent = `${activeCount} items left`;
  updateFilterButtons();
}

function escapeHTML(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function addTodo(text: string): void {
  const cleanText = text.trim();

  if (cleanText === "") {
    return;
  }

  const newTodo: Todo = {
    id: Date.now(),
    text: cleanText,
    completed: false,
  };

  todos.push(newTodo);
  saveTodos(todos);
  renderTodos();
}
todoForm?.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();

  if (!todoInput) return;

  const text = todoInput.value.trim();

  if (text === "") return;

  addTodo(text);

  todoInput.value = "";
});
todoList?.addEventListener("click", (event: MouseEvent) => {
  const target = event.target;

  if (!(target instanceof HTMLElement)) return;

  const button = target.closest<HTMLButtonElement>("button[data-action]");

  if (!button) return;

  const action = button.dataset.action;
  const id = Number(button.dataset.id);

  if (action === "toggle") {
    toggleTodo(id);
  }

  if (action === "delete") {
    deleteTodo(id);
  }
});
function toggleTodo(id: number): void {
  todos = todos.map((todo) => {
    if (todo.id === id) {
      return {
        ...todo,
        completed: !todo.completed,
      };
    }

    return todo;
  });

  saveTodos(todos);
  renderTodos();
}
function deleteTodo(id: number): void {
  todos = todos.filter((todo) => todo.id !== id);

  saveTodos(todos);
  renderTodos();
}

const filterButtons =
  document.querySelectorAll<HTMLButtonElement>("[data-filter]");

function updateFilterButtons(): void {
  filterButtons.forEach((button) => {
    const isSelected = button.dataset.filter === currentFilter;

    button.classList.toggle("text-blue-500", isSelected);
    button.classList.toggle("text-gray-400", !isSelected);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    if (filter === "all" || filter === "active" || filter === "completed") {
      currentFilter = filter;
      renderTodos();
    }
  });
});

const clearCompletedButton =
  document.querySelector<HTMLButtonElement>("#clear-completed");

clearCompletedButton?.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);

  saveTodos(todos);
  renderTodos();
});
const savedTheme = localStorage.getItem("theme");

let currentTheme: ThemeType = savedTheme === "dark" ? "dark" : "light";

const themeToggle = document.querySelector<HTMLButtonElement>("#theme-toggle");

const themeIcon = document.querySelector<HTMLImageElement>("#theme-icon");

function applyTheme(): void {
  document.documentElement.classList.toggle("dark", currentTheme === "dark");
  if (themeIcon) {
    themeIcon.src =
      currentTheme === "dark"
        ? "/images/icon-moon.svg"
        : "/images/icon-sun.svg";
  }
  localStorage.setItem("theme", currentTheme);
}
themeToggle?.addEventListener("click", () => {
  currentTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme();
});

function updatePlaceholder(): void {
  if (!todoInput) return;

  if (window.innerWidth <= 600) {
    todoInput.placeholder = "Create a todo...";
  } else {
    todoInput.placeholder = "Currently typing |";
  }
}

window.addEventListener("resize", updatePlaceholder);

updatePlaceholder();
applyTheme();
renderTodos();
