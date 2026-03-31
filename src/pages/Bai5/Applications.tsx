import { Table, Button, Modal, Input, Tabs } from "antd"
import { useState } from "react"
import { Key } from "react"

interface Application {
  id: number
  full_name: string
  email: string
  status: string
}

export default function Applications() {
  const [dongChon, setDongChon] = useState<Key[]>([])
  const [moTuChoi, setMoTuChoi] = useState(false)
  const [lyDo, setLyDo] = useState("")

  return (
    <>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Danh sách" key="1">
          <Button>Duyệt {dongChon.length}</Button>

          <Button danger onClick={() => setMoTuChoi(true)}>
            Từ chối {dongChon.length}
          </Button>

          <Table<Application>
            rowKey="id"
            rowSelection={{
              selectedRowKeys: dongChon,
              onChange: (keys) => setDongChon(keys)
            }}
            columns={[
              { title: "Tên", dataIndex: "full_name" },
              { title: "Email", dataIndex: "email" },
              { title: "Trạng thái", dataIndex: "status" }
            ]}
            dataSource={[]}
          />
        </Tabs.TabPane>

        <Tabs.TabPane tab="Lịch sử" key="2">
          <Table columns={[{ title: "Hành động", dataIndex: "action" }]} />
        </Tabs.TabPane>
      </Tabs>

      <Modal
        visible={moTuChoi}
        onOk={() => {
          if (!lyDo) return alert("Nhập lý do")
          setMoTuChoi(false)
        }}
        onCancel={() => setMoTuChoi(false)}
      >
        <Input.TextArea onChange={(e) => setLyDo(e.target.value)} />
      </Modal>
    </>
  )
}