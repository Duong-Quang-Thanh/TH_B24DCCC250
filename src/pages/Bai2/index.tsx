import React, { useState, useEffect } from "react";
import {
  Card,
  Input,
  Button,
  Select,
  Typography,
  List,
  message,
  Space,
} from "antd";

const { Title } = Typography;

const mucDoKho = ["Dễ", "Trung bình", "Khó", "Rất khó"];

const QuanLyDeThi: React.FC = () => {
  const [tenMon, setTenMon] = useState("");
  const [danhSachMon, setDanhSachMon] = useState<string[]>([]);

  const [noiDungCauHoi, setNoiDungCauHoi] = useState("");
  const [mucDo, setMucDo] = useState("Dễ");

  const [danhSachCauHoi, setDanhSachCauHoi] = useState<any[]>([]);
  const [deThi, setDeThi] = useState<any[]>([]);

  useEffect(() => {
    const duLieu = localStorage.getItem("cauHoi");
    if (duLieu) setDanhSachCauHoi(JSON.parse(duLieu));
  }, []);

  const LuuCauHoi = (duLieu: any[]) => {
    setDanhSachCauHoi(duLieu);
    localStorage.setItem("cauHoi", JSON.stringify(duLieu));
  };

  const ThemMonHoc = () => {
    if (!tenMon) return;

    setDanhSachMon([...danhSachMon, tenMon]);
    setTenMon("");
  };

  const ThemCauHoi = () => {
    if (!noiDungCauHoi) return;

    const cauHoiMoi = {
      id: Date.now(),
      noiDung: noiDungCauHoi,
      mucDo,
    };

    const danhSachMoi = [...danhSachCauHoi, cauHoiMoi];

    LuuCauHoi(danhSachMoi);

    setNoiDungCauHoi("");
    message.success("Đã thêm câu hỏi");
  };

  const TaoDeThi = () => {
    if (danhSachCauHoi.length === 0) {
      message.error("Không có câu hỏi");
      return;
    }

    const tronNgauNhien = [...danhSachCauHoi].sort(() => 0.5 - Math.random());

    const deThiMoi = tronNgauNhien.slice(0, 5);

    setDeThi(deThiMoi);
  };

  return (
    <Card style={{ maxWidth: 700, margin: "40px auto" }}>
      <Title level={3}> Quản lý ngân hàng câu hỏi</Title>

      <Space direction="vertical" style={{ width: "100%" }}>
        <Title level={4}>Thêm môn học</Title>

        <Space>
          <Input
            placeholder="Tên môn"
            value={tenMon}
            onChange={(e) => setTenMon(e.target.value)}
          />

          <Button type="primary" onClick={ThemMonHoc}>
            Thêm
          </Button>
        </Space>

        <Title level={4}>Thêm câu hỏi</Title>

        <Input
          placeholder="Nội dung câu hỏi"
          value={noiDungCauHoi}
          onChange={(e) => setNoiDungCauHoi(e.target.value)}
        />

        <Select
          value={mucDo}
          onChange={(value) => setMucDo(value)}
          options={mucDoKho.map((m) => ({ value: m, label: m }))}
        />

        <Button type="primary" onClick={ThemCauHoi}>
          Thêm câu hỏi
        </Button>

        <Title level={4}>Danh sách câu hỏi</Title>

        <List
          bordered
          dataSource={danhSachCauHoi}
          renderItem={(item) => (
            <List.Item>
              {item.noiDung} - {item.mucDo}
            </List.Item>
          )}
        />

        <Title level={4}>Tạo đề thi</Title>

        <Button type="primary" onClick={TaoDeThi}>
          Tạo đề ngẫu nhiên
        </Button>

        <List
          bordered
          dataSource={deThi}
          renderItem={(item) => <List.Item>{item.noiDung}</List.Item>}
        />
      </Space>
    </Card>
  );
};

export default QuanLyDeThi;