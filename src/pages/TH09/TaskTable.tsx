import {
  Table,
  Input,
  Select,
  Tag,
  Button,
} from "antd";
import { useState } from "react";
import { Task } from "./types";

interface Props {
  tasks: Task[];
  onDelete: (id: string) => void;
}

export default function TaskTable({
  tasks,
  onDelete,
}: Props) {
  const [search, setSearch] = useState<string>("");
  const [status, setStatus] = useState<string>("");

  const filtered = tasks.filter(
    (task: Task) =>
      task.name
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (status ? task.status === status : true)
  );

  return (
    <>
      <Input
        placeholder="Search task"
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <Select
        style={{ width: 200, margin: "12px 0" }}
        placeholder="Filter status"
        onChange={(value: string) =>
          setStatus(value)
        }
        options={[
          { value: "", label: "All" },
          { value: "todo", label: "Todo" },
          { value: "doing", label: "Doing" },
          { value: "done", label: "Done" },
        ]}
      />

      <Table
        rowKey="id"
        dataSource={filtered}
        columns={[
          {
            title: "Name",
            dataIndex: "name",
          },
          {
            title: "Priority",
            dataIndex: "priority",
            render: (priority: string) => (
              <Tag
                color={
                  priority === "High"
                    ? "red"
                    : priority === "Medium"
                    ? "orange"
                    : "green"
                }
              >
                {priority}
              </Tag>
            ),
          },
          {
            title: "Tag",
            dataIndex: "tag",
            render: (tag: string) => (
              <Tag color="blue">{tag}</Tag>
            ),
          },
          {
            title: "Deadline",
            dataIndex: "deadline",
            sorter: (
              a: Task,
              b: Task
            ): number =>
              new Date(
                a.deadline
              ).getTime() -
              new Date(
                b.deadline
              ).getTime(),
          },
          {
            title: "Status",
            dataIndex: "status",
          },
          {
            title: "Action",
            render: (
              _: unknown,
              record: Task
            ) => (
              <Button
                danger
                onClick={() =>
                  onDelete(record.id)
                }
              >
                Delete
              </Button>
            ),
          },
        ]}
      />
    </>
  );
}