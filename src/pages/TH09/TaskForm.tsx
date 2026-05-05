import {
  Modal,
  Form,
  Input,
  DatePicker,
  Select,
} from "antd";
import { Task } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (task: Task) => void;
}

export default function TaskForm({
  open,
  onClose,
  onSubmit,
}: Props) {
  const [form] = Form.useForm();

  const handleOk = async (): Promise<void> => {
    const values = await form.validateFields();

    const task: Task = {
      id: Date.now().toString(),
      name: values.name,
      description: values.description,
      deadline: values.deadline.format("YYYY-MM-DD"),
      priority: values.priority,
      tag: values.tag,
      status: "todo",
    };

    onSubmit(task);
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      visible={open}
      title="Add Task"
      onOk={handleOk}
      onCancel={onClose}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Task Name"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
        >
          <Input.TextArea />
        </Form.Item>

        <Form.Item name="deadline" label="Deadline">
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="priority" label="Priority">
          <Select
            options={[
              { value: "High" },
              { value: "Medium" },
              { value: "Low" },
            ]}
          />
        </Form.Item>

        <Form.Item name="tag" label="Tag">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}