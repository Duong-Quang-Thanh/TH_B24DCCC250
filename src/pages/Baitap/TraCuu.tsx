import { useState } from "react";
import { Card, Input, Button, List, message } from "antd";

const TraCuu = () => {
  const [keyword1, setK1] = useState("");
  const [keyword2, setK2] = useState("");

  const [data] = useState<any[]>([]); // lấy từ localStorage nếu muốn

  const [ketQua, setKetQua] = useState<any[]>([]);

  const tim = () => {
    if (!keyword1 || !keyword2) {
      message.error("Nhập ít nhất 2 điều kiện");
      return;
    }

    const kq = data.filter(
      (d) =>
        d.ten?.includes(keyword1) &&
        d.msv?.includes(keyword2)
    );

    setKetQua(kq);
  };

  return (
    <Card>
      <h3>Tra cứu</h3>

      <Input placeholder="Tên" onChange={(e) => setK1(e.target.value)} />
      <Input placeholder="MSV" onChange={(e) => setK2(e.target.value)} />

      <Button onClick={tim}>Tìm</Button>

      <List
        dataSource={ketQua}
        renderItem={(item) => (
          <List.Item>{item.ten} - {item.msv}</List.Item>
        )}
      />
    </Card>
  );
};

export default TraCuu;