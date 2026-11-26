import type { Todo } from "../types/todo";

const STORAGE_KEY = "todos";

// Save todos to localStorage
export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// Get todos from localStorage
export function getTodos(): Todo[] {
  const storedTodos = localStorage.getItem(STORAGE_KEY);

  if (!storedTodos) {
    return [];
  }

  try {
    const parsedData: unknown = JSON.parse(storedTodos);

    if (!Array.isArray(parsedData)) {
      return [];
    }

    return parsedData.filter(isTodo);
  } catch {
    return [];
  }
}

// Check whether stored data matches our Todo type
function isTodo(value: unknown): value is Todo {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "text" in value &&
    typeof value.text === "string" &&
    "completed" in value &&
    typeof value.completed === "boolean"
  );
}

// Remove all saved todos
export function clearTodos(): void {
  localStorage.removeItem(STORAGE_KEY);
}