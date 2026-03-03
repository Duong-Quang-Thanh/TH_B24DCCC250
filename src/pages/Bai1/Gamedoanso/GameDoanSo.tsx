import React, { useState } from "react";
import { Card, InputNumber, Button, Typography, message, Progress } from "antd";

const { Title, Text } = Typography;

const GameDoanSo: React.FC = () => {
  const [soNgauNhien, setSoNgauNhien] = useState<number>(
    Math.floor(Math.random() * 100) + 1
  );

  const [soDoan, setSoDoan] = useState<number | null>(null);
  const [soLuotDaChoi, setSoLuotDaChoi] = useState<number>(0);
  const [ketThuc, setKetThuc] = useState<boolean>(false);
  const [ketQua, setKetQua] = useState<string>("");

  const maxSoLuot = 10;

  const xuLyDoan = () => {
    if (soDoan === null) {
      message.warning("Vui lòng nhập số!");
      return;
    }

    if (ketThuc) return;

    const luotMoi = soLuotDaChoi + 1;
    setSoLuotDaChoi(luotMoi);

    if (soDoan < soNgauNhien) {
      setKetQua("Bạn đoán quá thấp!");
    } else if (soDoan > soNgauNhien) {
      setKetQua("Bạn đoán quá cao!");
    } else {
      setKetQua(" Chúc mừng! Bạn đã đoán đúng!");
      setKetThuc(true);
      return;
    }

    if (luotMoi >= maxSoLuot) {
      setKetQua(` Bạn đã hết lượt! Số đúng là ${soNgauNhien}`);
      setKetThuc(true);
    }
  };

  const choiLai = () => {
    setSoNgauNhien(Math.floor(Math.random() * 100) + 1);
    setSoDoan(null);
    setSoLuotDaChoi(0);
    setKetThuc(false);
    setKetQua("");
  };

  return (
    <Card
      style={{
        maxWidth: 500,
        margin: "50px auto",
        textAlign: "center",
      }}
    >
      <Title level={3}> Game Đoán Số (1 - 100)</Title>

      <Text>Nhập số bạn dự đoán:</Text>
      <br />
      <InputNumber
        min={1}
        max={100}
        value={soDoan ?? undefined}
        onChange={(value) => setSoDoan(value)}
        style={{ marginTop: 10 }}
        disabled={ketThuc}
      />

      <br />
      <Button
        type="primary"
        onClick={xuLyDoan}
        style={{ marginTop: 15 }}
        disabled={ketThuc}
      >
        Đoán
      </Button>

      <div style={{ marginTop: 20 }}>
        <Text strong>Kết quả:</Text>
        <br />
        <Text>{ketQua}</Text>
      </div>

      <div style={{ marginTop: 20 }}>
        <Text>Lượt còn lại: {maxSoLuot - soLuotDaChoi}</Text>
        <Progress
          percent={(soLuotDaChoi / maxSoLuot) * 100}
          showInfo={false}
        />
      </div>

      {ketThuc && (
        <Button
          type="default"
          onClick={choiLai}
          style={{ marginTop: 20 }}
        >
           Chơi lại
        </Button>
      )}
    </Card>
  );
};

export default GameDoanSo;