import { useState } from "react";
import { Card, Input, Button, Select, List } from "antd";

const CauHinh = () => {
  const [ten, setTen] = useState("");
  const [kieu, setKieu] = useState("string");
  const [fields, setFields] = useState<any[]>([]);

  const themField = () => {
    const f = {
      id: Date.now(),
      ten,
      kieu,
    };
    setFields([...fields, f]);
  };

  return (
    <Card>
      <h3>Cấu hình trường</h3>

      <Input placeholder="Tên field" onChange={(e) => setTen(e.target.value)} />

      <Select
        defaultValue="string"
        onChange={(v) => setKieu(v)}
        options={[
          { value: "string", label: "String" },
          { value: "number", label: "Number" },
          { value: "date", label: "Date" },
        ]}
      />

      <Button onClick={themField}>Thêm</Button>

      <List
        dataSource={fields}
        renderItem={(item) => (
          <List.Item>
            {item.ten} - {item.kieu}
          </List.Item>
        )}
      />
    </Card>
  );
};

export default CauHinh;