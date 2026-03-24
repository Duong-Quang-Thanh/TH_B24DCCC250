import { useState } from "react";
import { Card, Input, Button, List } from "antd";

const VanBang = () => {
  const [ds, setDs] = useState<any[]>([]);
  const [ten, setTen] = useState("");
  const [msv, setMsv] = useState("");

  const them = () => {
    const stt = ds.length + 1; // auto tăng

    const vb = {
      id: Date.now(),
      stt,
      soHieu: "VB" + stt,
      ten,
      msv,
    };

    setDs([...ds, vb]);
  };

  return (
    <Card>
      <h3>Thêm văn bằng</h3>

      <Input placeholder="Tên" onChange={(e) => setTen(e.target.value)} />
      <Input placeholder="MSV" onChange={(e) => setMsv(e.target.value)} />

      <Button onClick={them}>Thêm</Button>

      <List
        dataSource={ds}
        renderItem={(item) => (
          <List.Item>
            {item.stt} - {item.soHieu} - {item.ten}
          </List.Item>
        )}
      />
    </Card>
  );
};

export default VanBang;