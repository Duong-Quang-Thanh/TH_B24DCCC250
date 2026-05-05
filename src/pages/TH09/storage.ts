import { Task } from "./types";

const KEY = "tasks_th09";

export const getTasks = (): Task[] => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(KEY, JSON.stringify(tasks));
};