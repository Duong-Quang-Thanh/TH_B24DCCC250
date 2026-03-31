import { Table, Button, Modal, Form, Input, Switch, Drawer } from "antd"
import { useState } from "react"

export default function Clubs() {
  const [duLieu] = useState([])
  const [moModal, setMoModal] = useState(false)
  const [moDrawer, setMoDrawer] = useState(false)
  const [setClbChon] = useState<any>(null)

  const [form] = Form.useForm()

  const cot = [
    { title: "Tên CLB", dataIndex: "name" },
    { title: "Chủ nhiệm", dataIndex: "president" },
    {
      title: "Hoạt động",
      dataIndex: "is_active",
      render: (v: boolean) => (v ? "Có" : "Không")
    },
    {
      title: "Thao tác",
      render: (_: any, banGhi: any) => (
        <>
          <Button onClick={() => suaCLB(banGhi)}>Sửa</Button>
          <Button danger>Xóa</Button>
          <Button onClick={() => xemThanhVien(banGhi)}>Thành viên</Button>
        </>
      )
    }
  ]

  const suaCLB = (banGhi: any) => {
    form.setFieldsValue(banGhi)
    setMoModal(true)
  }

  const xemThanhVien = (banGhi: any) => {
    setClbChon(banGhi)
    setMoDrawer(true)
  }

  return (
    <>
      <Button onClick={() => setMoModal(true)}>+ Thêm CLB</Button>

      <Table columns={cot} dataSource={duLieu} rowKey="id" />

      <Modal
        visible={moModal}
        onCancel={() => setMoModal(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={(giaTri) => console.log(giaTri)}>
          <Form.Item name="name" label="Tên CLB">
            <Input />
          </Form.Item>

          <Form.Item name="president" label="Chủ nhiệm">
            <Input />
          </Form.Item>

          <Form.Item name="is_active" valuePropName="checked">
            <Switch /> Hoạt động
          </Form.Item>
        </Form>
      </Modal>

      <Drawer
        visible={moDrawer}
        onClose={() => setMoDrawer(false)}
        title="Danh sách thành viên"
      >
        <Table dataSource={[]} columns={[{ title: "Tên", dataIndex: "name" }]} />
      </Drawer>
    </>
  )
}