import { Card, Row, Col } from "antd"
import { Bar } from "react-chartjs-2"

export default function Dashboard() {
  return (
    <>
      <Row gutter={16}>
        <Col span={6}><Card title="CLB">10</Card></Col>
        <Col span={6}><Card title="Pending">5</Card></Col>
        <Col span={6}><Card title="Approved">20</Card></Col>
        <Col span={6}><Card title="Rejected">2</Card></Col>
      </Row>

      <Bar
        data={{
          labels: ["CLB A", "CLB B"],
          datasets: [
            { label: "Pending", data: [5, 2] },
            { label: "Approved", data: [10, 8] },
            { label: "Rejected", data: [1, 3] }
          ]
        }}
      />
    </>
  )
}