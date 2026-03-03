import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Select,
  Progress,
  message,
} from "antd";


interface MonHoc {
  id: string;
  tenMon: string;
}

interface LichHoc {
  id: string;
  monId: string;
  thoiGian: string;
  thoiLuong: number;
  noiDung: string;
  ghiChu: string;
}

const Bai2: React.FC = () => {
  const [monHoc, setMonHoc] = useState<MonHoc[]>([]);
  const [lichHoc, setLichHoc] = useState<LichHoc[]>([]);
  const [mucTieu, setMucTieu] = useState<Record<string, number>>({});

  const [modalMon, setModalMon] = useState(false);
  const [modalLich, setModalLich] = useState(false);

  const [formMon] = Form.useForm();
  const [formLich] = Form.useForm();

  
  useEffect(() => {
    const mon = localStorage.getItem("monHoc");
    const lich = localStorage.getItem("lichHoc");
    const muc = localStorage.getItem("mucTieu");

    if (mon) setMonHoc(JSON.parse(mon));
    if (lich) setLichHoc(JSON.parse(lich));
    if (muc) setMucTieu(JSON.parse(muc));
  }, []);

  useEffect(() => {
    localStorage.setItem("monHoc", JSON.stringify(monHoc));
    localStorage.setItem("lichHoc", JSON.stringify(lichHoc));
    localStorage.setItem("mucTieu", JSON.stringify(mucTieu));
  }, [monHoc, lichHoc, mucTieu]);

  
  const themMonHoc = (values: any) => {
    const newMon = {
      id: Date.now().toString(),
      tenMon: values.tenMon,
    };
    setMonHoc([...monHoc, newMon]);
    setModalMon(false);
    formMon.resetFields();
    message.success("Thêm môn học thành công");
  };

  const xoaMonHoc = (id: string) => {
    setMonHoc(monHoc.filter((m) => m.id !== id));
    setLichHoc(lichHoc.filter((l) => l.monId !== id));
    message.success("Đã xóa môn học");
  };

  
  const themLichHoc = (values: any) => {
    const newLich = {
      id: Date.now().toString(),
      monId: values.monId,
      thoiGian: values.thoiGian.format("YYYY-MM-DD HH:mm"),
      thoiLuong: values.thoiLuong,
      noiDung: values.noiDung,
      ghiChu: values.ghiChu,
    };
    setLichHoc([...lichHoc, newLich]);
    setModalLich(false);
    formLich.resetFields();
    message.success("Thêm lịch học thành công");
  };

  const xoaLichHoc = (id: string) => {
    setLichHoc(lichHoc.filter((l) => l.id !== id));
  };

  
  const tinhTienDo = (monId: string) => {
    const tong = lichHoc
      .filter((l) => l.monId === monId)
      .reduce((sum, l) => sum + l.thoiLuong, 0);

    const muc = mucTieu[monId] || 0;
    if (muc === 0) return 0;
    return Math.min((tong / muc) * 100, 100);
  };

  return (
    <Card title=" Quản Lý Tiến Độ Học Tập">
      {}
      <Button type="primary" onClick={() => setModalMon(true)}>
        Thêm Môn Học
      </Button>

      <Table
        style={{ marginTop: 20 }}
        dataSource={monHoc}
        rowKey="id"
        columns={[
          { title: "Tên môn", dataIndex: "tenMon" },
          {
            title: "Mục tiêu tháng (giờ)",
            render: (_, record) => (
              <InputNumber
                min={0}
                value={mucTieu[record.id]}
                onChange={(value) =>
                  setMucTieu({ ...mucTieu, [record.id]: value || 0 })
                }
              />
            ),
          },
          {
            title: "Tiến độ",
            render: (_, record) => (
              <Progress percent={tinhTienDo(record.id)} />
            ),
          },
          {
            title: "Xóa",
            render: (_, record) => (
              <Button danger onClick={() => xoaMonHoc(record.id)}>
                Xóa
              </Button>
            ),
          },
        ]}
      />

      {}
      <Button
        type="dashed"
        style={{ marginTop: 30 }}
        onClick={() => setModalLich(true)}
      >
        Thêm Lịch Học
      </Button>

      <Table
        style={{ marginTop: 20 }}
        dataSource={lichHoc}
        rowKey="id"
        columns={[
          {
            title: "Môn",
            render: (_, record) =>
              monHoc.find((m) => m.id === record.monId)?.tenMon,
          },
          { title: "Thời gian", dataIndex: "thoiGian" },
          { title: "Thời lượng (giờ)", dataIndex: "thoiLuong" },
          { title: "Nội dung", dataIndex: "noiDung" },
          { title: "Ghi chú", dataIndex: "ghiChu" },
          {
            title: "Xóa",
            render: (_, record) => (
              <Button danger onClick={() => xoaLichHoc(record.id)}>
                Xóa
              </Button>
            ),
          },
        ]}
      />

      {}
      <Modal
        title="Thêm Môn Học"
        visible={modalMon}
        onCancel={() => setModalMon(false)}
        onOk={() => formMon.submit()}
      >
        <Form form={formMon} onFinish={themMonHoc}>
          <Form.Item
            name="tenMon"
            label="Tên môn"
            rules={[{ required: true, message: "Nhập tên môn" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      {}
      <Modal
        title="Thêm Lịch Học"
        visible={modalLich}
        onCancel={() => setModalLich(false)}
        onOk={() => formLich.submit()}
      >
        <Form form={formLich} onFinish={themLichHoc}>
          <Form.Item
            name="monId"
            label="Môn học"
            rules={[{ required: true }]}
          >
            <Select>
              {monHoc.map((m) => (
                <Select.Option key={m.id} value={m.id}>
                  {m.tenMon}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="thoiGian"
            label="Thời gian"
            rules={[{ required: true }]}
          >
            <DatePicker showTime />
          </Form.Item>

          <Form.Item
            name="thoiLuong"
            label="Thời lượng (giờ)"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="noiDung" label="Nội dung">
            <Input />
          </Form.Item>

          <Form.Item name="ghiChu" label="Ghi chú">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default Bai2;