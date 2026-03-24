import React from 'react';
import { Card, List, Button } from 'antd';
import { Link } from 'umi';

const Baitap: React.FC = () => {
  const exercises = [
    {
      title: 'Văn Bằng',
      description: 'Quản lý thông tin văn bằng',
      path: '/baitap/van-bang',
    },
    {
      title: 'Số Văn Bằng',
      description: 'Quản lý số văn bằng',
      path: '/baitap/so-van-bang',
    },
    {
      title: 'Tra Cứu',
      description: 'Tra cứu thông tin',
      path: '/baitap/tra-cuu',
    },
    {
      title: 'Cấu Hình',
      description: 'Cấu hình hệ thống',
      path: '/baitap/cau-hinh',
    },
  ];

  return (
    <Card title="Bài Tập">
      <List
        dataSource={exercises}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta
              title={item.title}
              description={item.description}
            />
            <Link to={item.path}>
              <Button type="primary">Mở</Button>
            </Link>
          </List.Item>
        )}
      />
    </Card>
  );
};

export default Baitap;
