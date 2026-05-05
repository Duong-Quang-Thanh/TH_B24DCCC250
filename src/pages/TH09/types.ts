export type Status = "todo" | "doing" | "done";

export interface Task {
  id: string;
  name: string;
  description: string;
  deadline: string;
  priority: "High" | "Medium" | "Low";
  tag: string;
  status: Status;
}