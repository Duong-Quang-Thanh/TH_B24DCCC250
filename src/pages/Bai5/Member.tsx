import { Table, Button, Modal, Select } from "antd"
import { useState } from "react"

export default function Members() {
  const [chon, setChon] = useState<number[]>([])
  const [mo, setMo] = useState(false)
  const [clb, setClb] = useState<number>()

  return (
    <>
      <Button onClick={() => setMo(true)}>
        Chuyển CLB ({chon.length})
      </Button>

      <Table
        rowSelection={{
          selectedRowKeys: chon,
          onChange: (keys) => setChon(keys as number[])
        }}
        columns={[{ title: "Tên", dataIndex: "full_name" }]}
        dataSource={[]}
      />

      <Modal visible={mo} onOk={() => console.log(chon, clb)}>
        <Select onChange={setClb} style={{ width: "100%" }}>
          <Select.Option value={1}>CLB A</Select.Option>
        </Select>
      </Modal>
    </>
  )
}