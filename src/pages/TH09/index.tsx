import { useEffect, useState } from "react";
import { Button, Tabs } from "antd";
const { TabPane } = Tabs;
import DashboardCards from "./DashboardCards";
import KanbanBoard from "./KanbanBoard";
import TaskForm from "./TaskForm";
import TaskTable from "./TaskTable";
import { Task } from "./types";
import {
  getTasks,
  saveTasks,
} from "./storage";

export default function TH09() {
  const [tasks, setTasks] = useState<Task[]>(
    []
  );
  const [open, setOpen] =
    useState<boolean>(false);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const handleDelete = (
    id: string
  ): void => {
    setTasks(
      tasks.filter(
        (task: Task) => task.id !== id
      )
    );
  };

  return (
    <div style={{ padding: 24 }}>
      <Button
        type="primary"
        onClick={() => setOpen(true)}
      >
        Add Task
      </Button>

      <TaskForm
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(task: Task) =>
          setTasks([...tasks, task])
        }
      />

      <Tabs>
        <TabPane tab="Dashboard" key="1">
          <DashboardCards
            tasks={tasks}
          />
        </TabPane>
        <TabPane tab="Kanban" key="2">
          <KanbanBoard
            tasks={tasks}
            setTasks={setTasks}
          />
        </TabPane>
        <TabPane tab="Task List" key="3">
          <TaskTable
            tasks={tasks}
            onDelete={
              handleDelete
            }
          />
        </TabPane>
      </Tabs>
    </div>
  );
}