import { useState } from "react";
import { Card, Input, Button, List } from "antd";

const SoVanBang = () => {
  const [nam, setNam] = useState("");
  const [soList, setSoList] = useState<any[]>([]);

  const [soQD, setSoQD] = useState("");
  const [qdList, setQdList] = useState<any[]>([]);

  const taoSo = () => {
    const so = {
      id: Date.now(),
      nam,
      stt: 0, // dùng để auto tăng
    };
    setSoList([...soList, so]);
  };

  const themQD = () => {
    const qd = {
      id: Date.now(),
      soQD,
      ngay: new Date().toISOString().slice(0, 10),
    };
    setQdList([...qdList, qd]);
  };

  return (
    <Card>
      <h3>Sổ văn bằng</h3>
      <Input placeholder="Năm" onChange={(e) => setNam(e.target.value)} />
      <Button onClick={taoSo}>Tạo sổ</Button>

      <List
        dataSource={soList}
        renderItem={(item) => <List.Item>Năm: {item.nam}</List.Item>}
      />

      <h3>Quyết định</h3>
      <Input
        placeholder="Số quyết định"
        onChange={(e) => setSoQD(e.target.value)}
      />
      <Button onClick={themQD}>Thêm QĐ</Button>

      <List
        dataSource={qdList}
        renderItem={(item) => <List.Item>{item.soQD}</List.Item>}
      />
    </Card>
  );
};

export default SoVanBang;