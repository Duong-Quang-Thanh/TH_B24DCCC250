import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "react-beautiful-dnd";
import { Row, Col, Card } from "antd";
import { Task } from "./types";

interface Props {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
}

const columns = ["todo", "doing", "done"];

export default function KanbanBoard({
  tasks,
  setTasks,
}: Props) {
  const onDragEnd = (
    result: DropResult
  ): void => {
    if (!result.destination) return;

    const destination = result.destination;

    const updated = tasks.map(
      (task: Task) =>
        task.id === result.draggableId
          ? {
              ...task,
              status:
                destination.droppableId as
                  | "todo"
                  | "doing"
                  | "done",
            }
          : task
    );

    setTasks(updated);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Row gutter={16}>
        {columns.map((col: string) => (
          <Col span={8} key={col}>
            <Droppable droppableId={col}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{ minHeight: 300 }}
                >
                  <h3>{col}</h3>

                  {tasks
                    .filter(
                      (task: Task) =>
                        task.status === col
                    )
                    .map(
                      (
                        task: Task,
                        index: number
                      ) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(
                            provided
                          ) => (
                            <Card
                              ref={
                                provided.innerRef
                              }
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                marginBottom: 10,
                              }}
                            >
                              {task.name}
                            </Card>
                          )}
                        </Draggable>
                      )
                    )}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </Col>
        ))}
      </Row>
    </DragDropContext>
  );
}