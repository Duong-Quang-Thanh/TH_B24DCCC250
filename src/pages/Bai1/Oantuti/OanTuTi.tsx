import React, { useState } from "react";
import { Button, Card, Typography, Space, List } from "antd";

const { Title, Text } = Typography;

const luaChon = ["Kéo", "Búa", "Bao"];

const XacDinhKetQua = (nguoiChoi: string, mayTinh: string) => {
  if (nguoiChoi === mayTinh) return "Hòa";

  if (
    (nguoiChoi === "Kéo" && mayTinh === "Bao") ||
    (nguoiChoi === "Búa" && mayTinh === "Kéo") ||
    (nguoiChoi === "Bao" && mayTinh === "Búa")
  ) {
    return "Bạn thắng";
  }

  return "Máy thắng";
};

const OanTuTi: React.FC = () => {
  const [lichSuTranDau, setLichSuTranDau] = useState<any[]>([]);

  const ChoiGame = (luaChonNguoiChoi: string) => {
    const luaChonMay =
      luaChon[Math.floor(Math.random() * luaChon.length)];

    const ketQua = XacDinhKetQua(luaChonNguoiChoi, luaChonMay);

    const vanMoi = {
      nguoiChoi: luaChonNguoiChoi,
      mayTinh: luaChonMay,
      ketQua,
    };

    setLichSuTranDau([vanMoi, ...lichSuTranDau]);
  };

  return (
    <Card style={{ maxWidth: 600, margin: "40px auto" }}>
      <Title level={3}> Trò chơi Oẳn Tù Tì</Title>

      <Space>
        {luaChon.map((item) => (
          <Button
            key={item}
            type="primary"
            onClick={() => ChoiGame(item)}
          >
            {item}
          </Button>
        ))}
      </Space>

      <Title level={4} style={{ marginTop: 20 }}>
        Lịch sử trận đấu
      </Title>

      <List
        bordered
        dataSource={lichSuTranDau}
        renderItem={(item) => (
          <List.Item>
            <Text>
              Bạn: {item.nguoiChoi} | Máy: {item.mayTinh} → {item.ketQua}
            </Text>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default OanTuTi;