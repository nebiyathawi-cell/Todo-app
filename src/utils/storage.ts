import type { Todo } from "../types/todo";

const STORAGE_KEY = "todos";


export function saveTodos(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}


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


export function clearTodos(): void {
  localStorage.removeItem(STORAGE_KEY);
}