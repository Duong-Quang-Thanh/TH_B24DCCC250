import { Card, Col, Row } from "antd";
import dayjs from "dayjs";
import { Task } from "./types";

interface Props {
  tasks: Task[];
}

export default function DashboardCards({
  tasks,
}: Props) {
  const completed = tasks.filter(
    (task: Task) => task.status === "done"
  ).length;

  const overdue = tasks.filter(
    (task: Task) =>
      dayjs(task.deadline).isBefore(dayjs(), "day") &&
      task.status !== "done"
  ).length;

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Card title="Total Tasks">{tasks.length}</Card>
      </Col>

      <Col span={8}>
        <Card title="Completed">{completed}</Card>
      </Col>

      <Col span={8}>
        <Card title="Overdue">{overdue}</Card>
      </Col>
    </Row>
  );
}